import mongoose, { Schema, Document } from 'mongoose';

export interface INote extends Document {
  title: string;
  content: string;
  user: mongoose.Schema.Types.ObjectId; // Link to the user
}

const NoteSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // This creates the relationship
    required: true,
  },
}, { timestamps: true });

export default mongoose.models.Note || mongoose.model<INote>('Note', NoteSchema);