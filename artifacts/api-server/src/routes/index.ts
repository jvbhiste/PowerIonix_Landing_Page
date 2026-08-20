import { Router, type IRouter } from "express";
import contactRouter from "./contact";
import healthRouter from "./health";
import resendWebhookRouter from "./resend-webhooks";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(resendWebhookRouter);

export default router;
