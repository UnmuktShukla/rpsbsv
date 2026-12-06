import { supabase } from "@/lib/supabaseServer";
import { NextResponse, after } from "next/server";
import { validateLead, type LeadInput } from "@/lib/lead";
import { notifyNewLead } from "@/lib/notifyWhatsApp";
import { verifyTurnstile } from "@/lib/turnstile";

// Receives callback and exam guidance requests from the site's lead form and saves them to
// the admission_requests table. Exam guidance requests carry an exam on each child.

// A light limit on repeat submissions from one address: 5 every 10 minutes. It lives in this
// server instance's memory, so on a host that runs several instances it is a speed bump, not a
// wall. The honeypot field below catches most bots on its own.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.clear(); // keep memory bounded
  return times.length > MAX_PER_WINDOW;
}

const fail = (status: number, error: string, errors?: Record<string, string>) =>
  NextResponse.json({ ok: false, error, ...(errors ? { errors } : {}) }, { status });

export async function POST(request: Request) {
  let body: LeadInput & { turnstileToken?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail(400, "We couldn't read the form. Please try again.");
  }

  // Bots fill every field, including the one people never see. Pretend it worked.
  if (body?.website) return NextResponse.json({ ok: true }, { status: 201 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return fail(429, "We've already received several requests from you. Please wait a few minutes, or call the school directly.");
  }

  const bot = await verifyTurnstile(body?.turnstileToken, ip === "unknown" ? null : ip);
  if (!bot.ok) {
    console.warn("Lead form bot check failed:", bot.reason);
    return fail(403, "We couldn't confirm you're not a bot. Please try sending again, or call the school.");
  }

  const purpose = body?.purpose === "exam" ? "exam" : "callback";
  const { lead, errors } = validateLead({ ...body, purpose });
  if (!lead) return fail(422, "Please check the highlighted fields.", errors);

  // Insert only: the public key must never be allowed to read leads back. See
  // supabase/admission_requests.sql.
  const { error } = await supabase.from("admission_requests").insert({
    parent_name: lead.parentName,
    phone_number: lead.phoneNumber,
    students: lead.students,
  });

  // Limits enforced by the database itself (see supabase/admission_requests.sql)
  if (error?.code === "P0001" && error.message === "lead_duplicate") {
    // This number already sent 3 requests today. The school has it, so the parent's goal is met.
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  if (error?.code === "P0001" && error.message === "lead_busy") {
    console.warn("admission_requests hourly cap reached");
    return fail(503, "We're receiving a lot of requests right now. Please try again in a while, or call the school.");
  }
  if (error) {
    console.error("admission_requests insert failed", error.code, error.message);
    return fail(500, "Something went wrong on our side and your request wasn't saved. Please try again, or call the school.");
  }

  // Tell the school on WhatsApp once the parent has their answer, so a slow or failed
  // message never delays the form or loses the lead (it's already saved above)
  after(async () => {
    const result = await notifyNewLead(lead, purpose);
    if (result.skipped) console.warn("WhatsApp lead alert skipped:", result.skipped);
    for (const f of result.failures) console.error("WhatsApp lead alert failed:", f);
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
