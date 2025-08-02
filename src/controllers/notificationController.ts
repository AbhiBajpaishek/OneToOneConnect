import { Request, Response } from "express";
import { NotificationModel } from "../models/notification";
import { logger } from "../middleware/logger";

export async function getNotifications(req: Request, res: Response) {
  try {
    const { userId } = req.query;
    const notifications = await NotificationModel.getNotifications(
      userId as string,
    );
    res.json({ notifications });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function acceptProfile(req: Request, res: Response) {
  try {
    const { userId, fromId } = req.body;
    await NotificationModel.addNotification(fromId, userId, "accepted");
    logger.info(`User ${userId} accepted profile from ${fromId}`);
    res.json({ message: "Profile accepted." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function rejectProfile(req: Request, res: Response) {
  try {
    const { userId, fromId } = req.body;
    await NotificationModel.addNotification(fromId, userId, "rejected");
    logger.info(`User ${userId} rejected profile from ${fromId}`);
    res.json({ message: "Profile rejected." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}
