import mongoose, { Schema, Document } from "mongoose";

export interface Message {
  from: string;
  text: string;
  timestamp: number;
}

export interface ChatType extends Document {
  userIds: [string, string];
  messages: Message[];
}

const MessageSchema = new Schema<Message>(
  {
    from: String,
    text: String,
    timestamp: Number,
  },
  { _id: false },
);

const ChatSchema = new Schema<ChatType>({
  userIds: { type: [String], required: true },
  messages: [MessageSchema],
});

export const Chat = mongoose.model<ChatType>("Chat", ChatSchema);
