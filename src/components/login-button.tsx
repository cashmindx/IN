
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LogIn } from 'lucide-react';

export function GetStartedButton() {
  return (
    <Button size="lg" asChild>
      <Link href="/#pricing">
        <LogIn className="mr-2" />
        Get Started
      </Link>
    </Button>
  );
}
