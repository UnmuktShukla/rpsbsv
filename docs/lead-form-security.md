# Keeping the lead form safe from abuse

The Reserve Call and Exam guidance forms save leads to the `admission_requests` table in
Supabase. Anyone on the internet can reach the form, so several layers stop someone from
flooding the database.

| Layer | Where | What it stops | Status |
| --- | --- | --- | --- |
| Database limits | `supabase/admission_requests.sql` | 3 requests per phone per 24 h, 100 per hour site-wide, 2 KB per request. Applies even to writes that skip the website. | **On** |
| Table permissions | same file | The public key can add a lead, but can't read, change or delete any. | **On** |
| Checks in the API | `app/api/reserve/route.ts` | Invalid data, a hidden honeypot field for bots, 5 requests per 10 minutes per address. | **On** |
| Private database key | `lib/supabaseServer.ts` | Closes the path around the website: only the site's server can write. | Needs setup, step 1 |
| Bot check (Cloudflare Turnstile) | `app/components/Turnstile.tsx`, `lib/turnstile.ts` | Scripts sending the form over and over. Most parents never see it. | Needs setup, step 2 |

## Step 1: give the server a private database key

1. In the Supabase dashboard, open the **RPSBSV** project, then *Project Settings → API Keys*.
2. Under **Secret keys**, create a key (or copy the existing `default` one). It starts with
   `sb_secret_`.
3. Add it to `.env.local` and to the hosting provider's environment variables, then redeploy:

   ```
   SUPABASE_SECRET_KEY=sb_secret_...
   ```

   Never prefix it with `NEXT_PUBLIC_`. It can read and change every table.
4. Send a test request from the live site and check it appears in the Table Editor.
5. Only then, take the insert right away from the public key. In *SQL Editor*, run:

   ```sql
   drop policy "website can add leads" on public.admission_requests;
   revoke insert on public.admission_requests from anon;
   ```

   If you run this before the secret key is live, the form stops saving leads.

## Step 2: turn on the bot check

1. In the Cloudflare dashboard (a free account is enough), open *Turnstile* and choose
   *Add widget*.
2. Name it, add the site's domain (and `localhost` for testing), and pick **Managed** mode.
3. Copy the **Site key** and **Secret key** into `.env.local` and the hosting provider, then
   redeploy:

   ```
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x...
   TURNSTILE_SECRET_KEY=0x...
   ```

   The site key is public by design. The secret key is not: never prefix it with
   `NEXT_PUBLIC_`.

Set both keys or neither. With only the secret key set, every request is refused, because
the form never sends a token.

To try it locally without a Cloudflare account, use Cloudflare's published test keys, which
always pass: site key `1x00000000000000000000AA`, secret key
`1x0000000000000000000000000000000AA`.

## If parents say the form isn't working

Look in the hosting provider's logs for:

- **"Lead form bot check failed"**: Turnstile refused the request. Check that both keys
  belong to the same widget and that the site's domain is on the widget's list.
- **"admission_requests hourly cap reached"**: more than 100 requests arrived in an hour.
  This is either an attack or a very good day. To raise the cap, change `100` in
  `admission_requests_enforce_limits` (in the SQL file and in the SQL Editor).
- **"admission_requests insert failed"**: check the Supabase project isn't paused (free
  projects pause after a week without activity).

A parent who sends a fourth request from the same number in a day sees the normal thank-you
screen. The school already has their earlier requests, so nothing is lost.
