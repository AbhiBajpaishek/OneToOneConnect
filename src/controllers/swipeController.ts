import { Request, Response } from "express";
import { SwipeModel } from "../models/swipe";
import { NotificationModel } from "../models/notification";
import { ChatModel } from "../models/chat";
import { logger } from "../middleware/logger";

export async function swipeLeft(req: Request, res: Response) {
  try {
    const { userId, targetId } = req.body;
    await SwipeModel.addSwipe(userId, targetId, "left");
    logger.info(`User ${userId} swiped left on ${targetId}`);
    res.json({ message: "Swiped left." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function swipeRight(req: Request, res: Response) {
  try {
    const { userId, targetId } = req.body;
    await SwipeModel.addSwipe(userId, targetId, "right");
    await NotificationModel.addNotification(targetId, userId, "right-swipe");
    logger.info(`User ${userId} swiped right on ${targetId}`);
    // Check for mutual right swipe
    if (await SwipeModel.isMutualRight(userId, targetId)) {
      await ChatModel.createChat(userId, targetId);
      await NotificationModel.addNotification(userId, targetId, "accepted");
      await NotificationModel.addNotification(targetId, userId, "accepted");
    }
    res.json({ message: "Swiped right." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function getSwipeHistory(req: Request, res: Response) {
  try {
    const { userId } = req.query;
    const history = await SwipeModel.getHistory(userId as string);
    res.json({ history });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}
