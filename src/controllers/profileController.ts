import { Request, Response } from "express";
import { User } from "../models/user";
import { logger } from "../middleware/logger";

export async function createProfile(req: Request, res: Response) {
  try {
    const {
      userId,
      name,
      gender,
      age,
      location,
      interests,
      ambitions,
      photos,
    } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found." });
    await User.updateProfile(userId, {
      name,
      gender,
      age,
      location,
      interests,
      ambitions,
      photos,
    });
    logger.info(`Profile created/updated for user: ${userId}`);
    res.json({ message: "Profile updated." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function getProfile(req: Request, res: Response) {
  try {
    const { userId } = req.query;
    const user = await User.findById(userId as string);
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json({ profile: user.profile });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function updateProfile(req: Request, res: Response) {
  try {
    const { userId, ...profileData } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found." });
    await User.updateProfile(userId, profileData);
    logger.info(`Profile updated for user: ${userId}`);
    res.json({ message: "Profile updated." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}
