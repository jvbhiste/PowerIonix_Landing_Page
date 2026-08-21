---
name: Email routing fix
description: Contact form email recipient issue — production still runs old code, publish required.
---

## Status
The contact API route at `artifacts/api-server/src/routes/contact.ts` correctly sends to `sales@powerionix.com` (GoDaddy inbox). BUT the deployed/production version was built from an older commit that sent to `sales@mail.powerionix.com` (Resend inbound, wrong).

**Fix:** Publish the current code. The correct `to` address is already in the codebase.

## DNS outstanding (user must do at GoDaddy)
Add SPF TXT record at root (@):
```
v=spf1 include:secureserver.net include:amazonses.com ~all
```

## RESEND_WEBHOOK_SECRET
Inbound webhook at POST /api/webhooks/resend returns 503 until this secret is set. User needs to get it from Resend dashboard after publishing.
