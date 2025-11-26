'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';

// Define the Note type (optional but good practice)
interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch notes
  const fetchNotes = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/notes');
      if (response.ok) {
        const data = await response.json();
        setNotes(data.data);
      }
    } catch (error) {
      toast.error('Failed to fetch notes');
    }
    setIsLoading(false);
  };

  // Fetch notes on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  

  // Handle Note Deletion
  const handleDelete = async (noteId: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        toast.success('Note deleted');
        fetchNotes(); // Re-fetch notes
      } else {
        toast.error('Failed to delete note');
      }
    } catch (error) {
      toast.error('Failed to delete note');
    }
  };

  

  // Handle Note Creation
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      if (response.ok) {
        toast.success('Note created');
        setTitle('');
        setContent('');
        fetchNotes(); // Re-fetch
      } else {
        toast.error('Failed to create note');
      }
    } catch (error) {
      toast.error('Failed to create note');
    }
  };

  // Client-side filtering
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome, {session?.user?.email}
          </p>
        </div>
        <Button onClick={() => signOut({ callbackUrl: '/login' })} variant="outline">
          Logout
        </Button>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Create Note Form */}
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Create New Note</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreate} className="space-y-4">
                <Input
                  placeholder="Note Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <Input
                  placeholder="Note Content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
                <Button type="submit">Create Note</Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right: Notes List */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4">Your Notes</h2>
          <Input
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-4"
          />
          <div className="space-y-4">
            {isLoading ? (
              <p>Loading...</p>
            ) : (
              filteredNotes.map((note) => (
                <Card key={note._id}>
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      {note.title}
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(note._id)}
                      >
                        Delete
                      </Button>
                    </CardTitle>
                    <CardDescription>
                      {new Date(note.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{note.content}</p>
                  </CardContent>
                </Card>
              ))
            )}
            {!isLoading && filteredNotes.length === 0 && (
              <p>No notes found. Create one!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}