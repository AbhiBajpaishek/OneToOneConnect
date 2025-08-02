import { Router } from "express";
import {
  getNotifications,
  acceptProfile,
  rejectProfile,
} from "../controllers/notificationController";

const router = Router();

router.get("/", getNotifications);
router.post("/accept", acceptProfile);
router.post("/reject", rejectProfile);

export default router;
