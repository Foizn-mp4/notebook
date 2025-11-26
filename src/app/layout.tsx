// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AuthProvider from './SessionProvider';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/ui/Navbar'; // <-- 1. Import your new Navbar

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '3-Day App',
  description: 'Scalable web app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <AuthProvider>
          {/* Wrap everything in a flex-col to push content down
            and make the layout fill the screen height.
          */}
          <div className="flex flex-col min-h-screen">
            <Navbar /> {/* <-- 2. Add Navbar at the top */}
            
            {/* 3. Make the main content area grow to fill space */}
            <main className="grow">
              {children}
            </main>
            
            <Toaster />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}