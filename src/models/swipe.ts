import mongoose, { Schema, Document } from 'mongoose';

export interface SwipeType extends Document {
  userId: string;
  targetId: string;
  direction: 'left' | 'right';
}

const SwipeSchema = new Schema<SwipeType>({
  userId: { type: String, required: true },
  targetId: { type: String, required: true },
  direction: { type: String, enum: ['left', 'right'], required: true },
});

export const Swipe = mongoose.model<SwipeType>('Swipe', SwipeSchema);
