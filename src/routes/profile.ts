import { Router } from "express";
import {
  getProfile,
  updateProfile,
  createProfile,
} from "../controllers/profileController";

const router = Router();

router.post("/", createProfile);
router.get("/", getProfile);
router.put("/", updateProfile);

export default router;
