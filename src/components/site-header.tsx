
'use client';

import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';

declare global {
  interface Window {
    elevenlabs_convai: {
      open: () => void;
    };
  }
}

export function SiteHeader() {

  const handleChatClick = () => {
    if (window.elevenlabs_convai) {
      window.elevenlabs_convai.open();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="font-bold">InFlowCash</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="hidden md:flex items-center">
            <Button variant="ghost" asChild>
              <Link href="#pricing">Pricing</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="#consult">Get Strategy</Link>
            </Button>
            <Button variant="ghost" onClick={handleChatClick}>
                Talk to Natalie
            </Button>
            <Button asChild>
              <Link href="#pricing">Get Started</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
