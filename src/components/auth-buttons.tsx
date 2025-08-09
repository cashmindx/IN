
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from './ui/button';
import { UserAvatar } from './user-avatar';
import Link from 'next/link';
import { LogIn, UserPlus } from 'lucide-react';

export function AuthButtons() {
    const { user } = useAuth();
  
    if (user) {
      return <UserAvatar />;
    }
  
    return (
      <div className="flex flex-col md:flex-row gap-2">
        <Button variant="ghost" asChild>
            <Link href="/login">
                <LogIn className="mr-2"/>
                Log In
            </Link>
        </Button>
        <Button asChild>
            <Link href="/signup">
                <UserPlus className="mr-2" />
                Sign Up
            </Link>
        </Button>
      </div>
    );
  }
