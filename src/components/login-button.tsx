
'use client';

import { auth, googleProvider } from '@/lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { Button, buttonVariants } from './ui/button';
import { LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { VariantProps } from 'class-variance-authority';

interface LoginButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export function LoginButton({ className, variant, size, ...props }: LoginButtonProps) {
  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
      alert('Login failed. Please try again.');
    }
  };

  return (
    <Button onClick={handleGoogleSignIn} size="lg" className={cn(buttonVariants({variant, size, className}))} {...props}>
      <LogIn className="mr-2 h-4 w-4" /> Log In to InFlowCash
    </Button>
  );
}
