# WhatsApp for new leads

## The free way (in use)

Set the school's WhatsApp number in `.env.local` and in the hosting provider, then redeploy:

```
NEXT_PUBLIC_SCHOOL_WHATSAPP=919876543210
```

Use the country code (91) followed by the number, digits only. With this set, the form's button
reads **Send on WhatsApp**. When a parent taps it:

1. The lead is saved to Supabase as before, so nothing is lost if they don't send the message.
2. WhatsApp opens on the parent's phone (or WhatsApp Web on a computer) with a message to the
   school already typed: their name, number, children's ages and the exam. They press send.

It costs nothing, because the parent sends the message from their own WhatsApp. The number is
visible in the site's code, which is fine: it's meant to be public.

Without the setting, the form works as a plain callback request.

## The paid way (optional, not set up)

The section below sends the school an automatic alert for **every** lead, including parents who
never press send in WhatsApp. Meta charges for each message, so skip it unless you need that.


When a parent sends the **Reserve Call** or **Exam guidance** form, the lead is saved to the
`admission_requests` table in Supabase. The site then sends the school a WhatsApp message, like:

> New **exam guidance** request from the website.
> Parent: **Asha Verma**, phone **+91 98765 43210**.
> Children: **Kabir (10, RIMC)**.

The message goes through Meta's official **WhatsApp Cloud API**. Until the settings below are
filled in, no message is sent, but leads are still saved. The code is in `lib/notifyWhatsApp.ts`.

## What you need

- A **Meta Business account** (business.facebook.com).
- A phone number to **send** from. It must not already be used in the WhatsApp or WhatsApp
  Business app. A new SIM works well. Meta's free test number is fine for trying it out.
- The school number(s) that should **receive** the alerts.

Meta charges per message for templates like this one. Check current prices for India in
WhatsApp Manager before going live.

## Setup, once

1. **Create the app.** At developers.facebook.com, choose *My Apps*, then *Create app*, then
   *Other*, then *Business*. Add the **WhatsApp** product.
2. **Add the sending number.** In *WhatsApp → API Setup*, add and verify the sending number.
   Copy its **Phone number ID**.
3. **Create the message template.** In WhatsApp Manager, go to *Message templates* and choose
   *Create template*:
   - Category: **Utility**
   - Name: `new_website_lead`
   - Language: **English**
   - Body:

     ```
     New {{1}} request from the website. Parent: {{2}}, phone {{3}}. Children: {{4}}.
     ```

   - Sample values: `exam guidance`, `Asha Verma`, `+91 98765 43210`, `Kabir (10, RIMC)`

   Submit it, then wait for approval. This usually takes minutes to a day.
4. **Create a permanent token.** In Business Settings, go to *System users* and add one with the
   Admin role. Assign it your app and WhatsApp account, then choose *Generate token* with these
   permissions:
   - `whatsapp_business_messaging`
   - `whatsapp_business_management`

   Copy the token. The temporary token on the API Setup page expires in 24 hours, so don't use
   that one.
5. **Allow the recipients (test number only).** If you send from Meta's test number, add each
   receiving school number under *API Setup → To* first.
6. **Add the settings.** Add these to `.env.local` and to the hosting provider's environment
   variables, then redeploy:

   ```
   WHATSAPP_ACCESS_TOKEN=the permanent token
   WHATSAPP_PHONE_NUMBER_ID=the phone number ID
   WHATSAPP_NOTIFY_TO=919876543210,919812345678
   ```

   `WHATSAPP_NOTIFY_TO` is the receiving number(s), with country code (91), comma-separated.

   Optional settings, needed only if you named things differently:

   ```
   WHATSAPP_TEMPLATE_NAME=new_website_lead
   WHATSAPP_TEMPLATE_LANG=en
   WHATSAPP_API_VERSION=v23.0
   ```

   Never prefix these with `NEXT_PUBLIC_`. That would publish the token in the website's code.

## Check it works

Send a test request from the site's form. The school number should get the message within a few
seconds, and the lead should appear in Supabase.

If no message arrives, look in the hosting provider's logs for lines starting with
**"WhatsApp lead alert"**:

- **skipped** means a setting is missing.
- **failed** includes Meta's reason, for example a template that isn't approved yet, a wrong
  number ID, or an expired token.
