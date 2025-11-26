import mongoose, { Schema, Document } from 'mongoose';

// Interface for TS
export interface IUser extends Document {
  email: string;
  password: string;
  name?: string;
}

// Mongoose Schema
const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  name: {
    type: String,
  },
}, { timestamps: true });

// Prevent model overwrite in Next.js HMR
export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);