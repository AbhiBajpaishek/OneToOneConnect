import { Request, Response } from 'express';
import { ChatModel } from '../models/chat';
import { logger } from '../middleware/logger';

export async function createChat(req: Request, res: Response) {
  try {
    const { userId1, userId2 } = req.body;
    const chat = await ChatModel.createChat(userId1, userId2);
    logger.info(`Chat created between ${userId1} and ${userId2}`);
    res.json({ chat });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
}

export async function sendMessage(req: Request, res: Response) {
  try {
    const { chatId, from, text } = req.body;
    await ChatModel.addMessage(chatId, from, text);
    logger.info(`Message sent in chat ${chatId} from ${from}`);
    res.json({ message: 'Message sent.' });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
}

export async function getMessages(req: Request, res: Response) {
  try {
    const { chatId } = req.query;
    const messages = await ChatModel.getMessages(chatId as string);
    res.json({ messages });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
}
