import { createHmac, timingSafeEqual } from "node:crypto";
import { Router, type IRouter } from "express";

const router: IRouter = Router();
const maxWebhookAgeSeconds = 5 * 60;

function validWebhookSignature(
  payload: string,
  id: string,
  timestamp: string,
  signatureHeader: string,
  webhookSecret: string,
): boolean {
  const timestampSeconds = Number(timestamp);
  const age = Math.abs(Date.now() / 1000 - timestampSeconds);

  if (!Number.isFinite(timestampSeconds) || age > maxWebhookAgeSeconds) {
    return false;
  }

  const signingKey = Buffer.from(webhookSecret.replace(/^whsec_/, ""), "base64");
  if (signingKey.length === 0) {
    return false;
  }

  const expectedSignature = createHmac("sha256", signingKey)
    .update(`${id}.${timestamp}.${payload}`)
    .digest("base64");

  return signatureHeader.split(" ").some((signature) => {
    const [version, receivedSignature] = signature.split(",", 2);

    if (version !== "v1" || !receivedSignature) {
      return false;
    }

    const expected = Buffer.from(expectedSignature);
    const received = Buffer.from(receivedSignature);

    return (
      expected.length === received.length &&
      timingSafeEqual(expected, received)
    );
  });
}

router.post("/webhooks/resend", (req, res): void => {
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;
  const payload = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : "";
  const id = req.header("svix-id");
  const timestamp = req.header("svix-timestamp");
  const signature = req.header("svix-signature");

  if (!webhookSecret) {
    req.log.error("Resend webhook secret is not configured");
    res.status(503).json({ error: "Webhook receiver is not configured." });
    return;
  }

  if (
    !payload ||
    !id ||
    !timestamp ||
    !signature ||
    !validWebhookSignature(payload, id, timestamp, signature, webhookSecret)
  ) {
    req.log.warn({ webhookId: id }, "Rejected invalid Resend webhook");
    res.status(400).json({ error: "Invalid webhook signature." });
    return;
  }

  try {
    const event = JSON.parse(payload) as {
      type?: unknown;
      data?: { email_id?: unknown };
    };
    const emailId =
      event.data && typeof event.data.email_id === "string"
        ? event.data.email_id
        : undefined;

    if (event.type === "email.received") {
      req.log.info({ webhookId: id, emailId }, "Received inbound Resend email");
    } else {
      req.log.info(
        { webhookId: id, eventType: event.type },
        "Ignored Resend webhook event",
      );
    }

    res.status(204).end();
  } catch {
    req.log.warn({ webhookId: id }, "Rejected malformed Resend webhook");
    res.status(400).json({ error: "Malformed webhook payload." });
  }
});

export default router;