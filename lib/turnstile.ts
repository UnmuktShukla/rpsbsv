// Server side of the Cloudflare Turnstile bot check (the widget is app/components/Turnstile.tsx).
// Off until TURNSTILE_SECRET_KEY is set. Setup: docs/lead-form-security.md.

export type BotCheck = { ok: true } | { ok: false; reason: string };

export async function verifyTurnstile(
  token: unknown,
  ip: string | null,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<BotCheck> {
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true };
  if (typeof token !== "string" || !token || token.length > 2048) return { ok: false, reason: "missing token" };

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    return data.success ? { ok: true } : { ok: false, reason: (data["error-codes"] ?? []).join(",") || "rejected" };
  } catch (err) {
    // Cloudflare unreachable: refuse, since letting everything through would switch the check off
    return { ok: false, reason: `verify failed: ${err instanceof Error ? err.message : String(err)}` };
  }
}
