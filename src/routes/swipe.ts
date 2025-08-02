import { Router } from "express";
import {
  swipeLeft,
  swipeRight,
  getSwipeHistory,
} from "../controllers/swipeController";

const router = Router();

router.post("/left", swipeLeft);
router.post("/right", swipeRight);
router.get("/history", getSwipeHistory);

export default router;
