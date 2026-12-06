import type { Lead, LeadPurpose } from "./lead";

// Sends the school a WhatsApp message for each new lead, through Meta's WhatsApp Cloud API.
//
// A business may only start a WhatsApp conversation with a template Meta has approved, so the
// message is the template named in WHATSAPP_TEMPLATE_NAME, filled with four values:
//   {{1}} the kind of request   {{2}} parent's name   {{3}} parent's number   {{4}} the children
// Setup steps are in docs/whatsapp-lead-alerts.md.
//
// Settings (server-only, never NEXT_PUBLIC_):
//   WHATSAPP_ACCESS_TOKEN      permanent token of a Meta system user
//   WHATSAPP_PHONE_NUMBER_ID   the sending number's ID from WhatsApp Manager
//   WHATSAPP_NOTIFY_TO         school number(s) to alert, with country code, comma-separated
//   WHATSAPP_TEMPLATE_NAME     optional, default "new_website_lead"
//   WHATSAPP_TEMPLATE_LANG     optional, default "en"
//   WHATSAPP_API_VERSION       optional, default "v23.0"
//
// If the settings are missing, nothing is sent and the lead is still saved.

type Env = Record<string, string | undefined>;

export function leadTemplateValues(lead: Lead, purpose: LeadPurpose): string[] {
  const kind = purpose === "exam" ? "exam guidance" : "callback";
  const children = lead.students
    .map((c) => `${c.name} (${c.age}${c.exam ? `, ${c.exam}` : ""})`)
    .join("; ");
  // Meta rejects template values with new lines, tabs or long runs of spaces
  const clean = (s: string) => s.replace(/[\n\r\t]+/g, " ").replace(/ {2,}/g, " ").slice(0, 900);
  return [kind, lead.parentName, `+91 ${lead.phoneNumber}`, children].map(clean);
}

export type NotifyResult = { sent: number; skipped?: string; failures: string[] };

export async function notifyNewLead(
  lead: Lead,
  purpose: LeadPurpose,
  env: Env = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<NotifyResult> {
  const token = env.WHATSAPP_ACCESS_TOKEN;
  const numberId = env.WHATSAPP_PHONE_NUMBER_ID;
  const to = (env.WHATSAPP_NOTIFY_TO ?? "")
    .split(",")
    .map((n) => n.replace(/[^\d]/g, ""))
    .filter(Boolean);

  if (!token || !numberId || to.length === 0) {
    return { sent: 0, skipped: "WhatsApp alert settings are not set", failures: [] };
  }

  const version = env.WHATSAPP_API_VERSION || "v23.0";
  const url = `https://graph.facebook.com/${version}/${numberId}/messages`;
  const values = leadTemplateValues(lead, purpose);

  const failures: string[] = [];
  let sent = 0;
  await Promise.all(
    to.map(async (recipient) => {
      try {
        const res = await fetchImpl(url, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: recipient,
            type: "template",
            template: {
              name: env.WHATSAPP_TEMPLATE_NAME || "new_website_lead",
              language: { code: env.WHATSAPP_TEMPLATE_LANG || "en" },
              components: [{ type: "body", parameters: values.map((text) => ({ type: "text", text })) }],
            },
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          sent++;
          return;
        }
        const body = await res.json().catch(() => ({}));
        failures.push(`${recipient}: ${res.status} ${body?.error?.message ?? ""}`.trim());
      } catch (err) {
        failures.push(`${recipient}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }),
  );
  return { sent, failures };
}
