// src/app/page.tsx
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen -mt-20">
      <h1 className="text-5xl font-bold mb-4">Welcome to Your App</h1>
      <p className="text-xl text-muted-foreground mb-8">
        The all-in-one solution for managing your notes.
      </p>
      <div className="space-x-4">
        <Button asChild>
          <Link href="/login">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}