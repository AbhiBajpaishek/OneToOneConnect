import mongoose, { Schema, Document } from "mongoose";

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

const ProfileSchema = new Schema<Profile>(
  {
    name: String,
    gender: String,
    age: Number,
    location: String,
    interests: [String],
    ambitions: String,
    photos: [String],
  },
  { _id: false },
);

const UserSchema = new Schema<UserType>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  profile: ProfileSchema,
});

interface UserModel extends mongoose.Model<UserType> {
  findByEmail(email: string): Promise<UserType | null>;
  createUser(data: Partial<UserType>): Promise<UserType>;
  updateProfile(userId: string, profileData: Partial<Profile>): Promise<UserType | null>;
}

UserSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email });
};


UserSchema.statics.createUser = function (data: Partial<UserType>) {
  return this.create(data);
};

UserSchema.statics.updateProfile = async function (
  userId: string,
  profileData: Partial<Profile>
) {
  return this.findByIdAndUpdate(
    userId,
    { $set: { profile: profileData } },
    { new: true }
  );
};

export const User = mongoose.model<UserType, UserModel>("User", UserSchema);
