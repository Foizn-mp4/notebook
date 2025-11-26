import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import dbConnect from '@/lib/dbConnect';
import NoteModel from '@/models/Note.model';
import { NextResponse } from 'next/server';

// Helper for params
type Params = {
  params: {
    id: string;
  };
};

// DELETE a specific note
export async function DELETE(request: Request, { params }: Params) {
  const noteId = params.id;
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, message: 'Not authenticated' },
      { status: 401 }
    );
  }

  const userId = session.user._id;
  await dbConnect();

  try {
    // Find and delete the note *only if* it belongs to the logged-in user
    const result = await NoteModel.deleteOne({ _id: noteId, user: userId });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, message: 'Note not found or user not authorized' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Note deleted' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Error deleting note' },
      { status: 500 }
    );
  }
}

// PUT (update) a specific note
// (Implementation is very similar to DELETE: findOneAndUpdate({ _id, user: userId }))