import mongoose, { Schema, Document } from "mongoose";

export interface NotificationType extends Document {
  userId: string;
  fromId: string;
  type: "right-swipe" | "accepted" | "rejected";
}

const NotificationSchema = new Schema<NotificationType>({
  userId: { type: String, required: true },
  fromId: { type: String, required: true },
  type: {
    type: String,
    enum: ["right-swipe", "accepted", "rejected"],
    required: true,
  },
});

export const Notification = mongoose.model<NotificationType>(
  "Notification",
  NotificationSchema,
);
