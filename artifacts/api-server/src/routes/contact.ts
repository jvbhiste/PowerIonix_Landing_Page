import { ReplitConnectors } from "@replit/connectors-sdk";
import {
  SubmitContactInquiryBody,
  SubmitContactInquiryResponse,
} from "@workspace/api-zod";
import { Router, type IRouter } from "express";

const router: IRouter = Router();
const salesEmail = "sales@mail.powerionix.com";
const senderEmail = "sales@mail.powerionix.com";

function clean(value: string): string {
  return value.trim();
}

function subjectValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 120);
}

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactInquiryBody.safeParse(req.body);

  if (!parsed.success) {
    req.log.warn("Rejected invalid contact inquiry");
    res.status(400).json({ error: "Please complete every required field." });
    return;
  }

  const inquiry = {
    name: clean(parsed.data.name),
    email: clean(parsed.data.email),
    company: clean(parsed.data.company),
    interest: clean(parsed.data.interest),
    message: clean(parsed.data.message),
  };

  if (Object.values(inquiry).some((value) => value.length === 0)) {
    req.log.warn("Rejected empty contact inquiry");
    res.status(400).json({ error: "Please complete every required field." });
    return;
  }

  try {
    const connectors = new ReplitConnectors();
    const response = await connectors.proxy("resend", "/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Power Ionix Website <${senderEmail}>`,
        to: [salesEmail],
        reply_to: inquiry.email,
        subject: `New website inquiry from ${subjectValue(inquiry.name)}`,
        text: [
          "A new Power Ionix website inquiry was submitted.",
          "",
          `Name: ${inquiry.name}`,
          `Work email: ${inquiry.email}`,
          `Company: ${inquiry.company}`,
          `Interest: ${inquiry.interest}`,
          "",
          "Message:",
          inquiry.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const providerMessage = (await response.text()).slice(0, 500);
      req.log.error(
        { statusCode: response.status, providerMessage },
        "Resend rejected contact inquiry delivery",
      );
      res.status(502).json({
        error: "We could not send your inquiry. Please try again shortly.",
      });
      return;
    }

    const providerPayload = (await response.json().catch(() => null)) as {
      id?: unknown;
    } | null;
    const emailId =
      providerPayload && typeof providerPayload.id === "string"
        ? providerPayload.id
        : undefined;

    req.log.info({ emailId }, "Contact inquiry accepted for delivery");
    res.status(202).json(SubmitContactInquiryResponse.parse({ status: "accepted" }));
  } catch (err) {
    req.log.error({ err }, "Contact inquiry delivery failed");
    res.status(502).json({
      error: "We could not send your inquiry. Please try again shortly.",
    });
  }
});

export default router;