import { Router } from "express";
import {
  createChat,
  sendMessage,
  getMessages,
} from "../controllers/chatController";

const router = Router();

router.post("/create", createChat);
router.post("/message", sendMessage);
router.get("/messages", getMessages);

export default router;
