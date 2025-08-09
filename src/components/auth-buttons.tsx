
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from './ui/button';
import { UserAvatar } from './user-avatar';
import Link from 'next/link';
import { LogIn, UserPlus } from 'lucide-react';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { app } from '@/lib/firebase';

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export function AuthButtons() {
    const { user } = useAuth();

    const handleGoogleSignIn = async () => {
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Google Sign-In Error:", error);
        }
    };
  
    if (user) {
      return <UserAvatar />;
    }
  
    return (
      <div className="flex flex-col md:flex-row gap-2">
        <Button variant="ghost" onClick={handleGoogleSignIn}>
            <LogIn className="mr-2"/>
            Log In
        </Button>
        <Button onClick={handleGoogleSignIn}>
            <UserPlus className="mr-2" />
            Sign Up
        </Button>
      </div>
    );
  }
