import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '@/lib/dbConnect';
import NoteModel from '@/models/Note.model';
import { NextResponse } from 'next/server';

// GET all notes for the logged-in user
export async function GET(request: Request) {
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
    const notes = await NoteModel.find({ user: userId }).sort({ createdAt: -1 });
    return NextResponse.json(
      { success: true, data: notes },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Error fetching notes' },
      { status: 500 }
    );
  }
}

// POST a new note for the logged-in user
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, message: 'Not authenticated' },
      { status: 401 }
    );
  }

  const userId = session.user._id;
  const { title, content } = await request.json();
  await dbConnect();

  try {
    const newNote = new NoteModel({
      title,
      content,
      user: userId,
    });
    await newNote.save();
    return NextResponse.json(
      { success: true, message: 'Note created', data: newNote },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Error creating note' },
      { status: 500 }
    );
  }
}              