import mongoose, { Schema, Document } from 'mongoose';

export interface Profile {
  name?: string;
  gender?: string;
  age?: number;
  location?: string;
  interests?: string[];
  ambitions?: string;
  photos?: string[];
}

export interface UserType extends Document {
  email: string;
  password: string;
  name?: string;
  profile?: Profile;
}

const ProfileSchema = new Schema<Profile>({
  name: String,
  gender: String,
  age: Number,
  location: String,
  interests: [String],
  ambitions: String,
  photos: [String],
}, { _id: false });

const UserSchema = new Schema<UserType>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  profile: ProfileSchema,
});

export const User = mongoose.model<UserType>('User', UserSchema);
