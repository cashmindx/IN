
'use client';

import { auth, googleProvider } from '@/lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { Button, buttonVariants } from './ui/button';
import { LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { VariantProps } from 'class-variance-authority';
import Link from 'next/link';

interface GetStartedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export function GetStartedButton({ className, variant, size, ...props }: GetStartedButtonProps) {
  return (
    <Button size="lg" asChild className={cn(buttonVariants({variant, size, className}))} {...props}>
      <Link href="/signup">
        <LogIn className="mr-2 h-4 w-4" /> Get Started Now
      </Link>
    </Button>
  );
}
