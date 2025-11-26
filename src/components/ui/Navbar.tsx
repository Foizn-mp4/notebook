'use client'; 

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button } from './button';

export default function Navbar() {
  const { data: session, status } = useSession();

  // Don't render anything while session is loading
  if (status === 'loading') {
    return null;
  }

  return (
    <nav className="bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo/Home Link */}
        <Link href="/" className="text-2xl font-bold">
          MyNoteApp
        </Link>

        {/* Auth Buttons */}
        <div className="space-x-2">
          {session ? (
            // User is LOGGED IN
            <>
              <Button asChild variant="ghost">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button onClick={() => signOut({ callbackUrl: '/' })} variant="outline">
                Logout
              </Button>
            </>
          ) : (
            // User is LOGGED OUT
            <>
              <Button asChild variant="ghost">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}