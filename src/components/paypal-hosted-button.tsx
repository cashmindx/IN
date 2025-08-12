
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface PayPalHostedButtonProps {
  hostedButtonId: string;
}

declare global {
  interface Window {
    paypal?: {
      HostedButtons: (options: { hostedButtonId: string }) => {
        render: (selector: string) => void;
      };
    };
  }
}

export function PayPalHostedButton({ hostedButtonId }: PayPalHostedButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
        setIsLoading(false);
        return;
    }
    
    if (!hostedButtonId) return;

    let attempts = 0;
    const interval = setInterval(() => {
      if (window.paypal?.HostedButtons) {
        clearInterval(interval);
        if (containerRef.current) {
          try {
            window.paypal.HostedButtons({ hostedButtonId }).render(`#${containerRef.current.id}`);
            setIsLoading(false);
          } catch (error) {
            console.error("PayPal render error:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not render PayPal button. Please refresh the page.'
            });
          }
        }
      } else if (attempts > 20) { // 10 seconds timeout
        clearInterval(interval);
        setIsLoading(false);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not load payment provider. Please check your connection and try again.'
        });
      }
      attempts++;
    }, 500);

    return () => clearInterval(interval);
  }, [hostedButtonId, isLoggedIn, toast]);

  const handleLoginRedirect = () => {
    toast({
        title: 'Please Log In',
        description: 'You need to be logged in to make a purchase.',
    });
    router.push('/login');
  };

  const containerId = `paypal-container-${hostedButtonId}`;

  if (!isLoggedIn) {
    return (
        <button
            onClick={handleLoginRedirect}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium"
        >
            Select Plan
        </button>
    );
  }

  return (
    <div className="relative min-h-[44px]">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-md">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      )}
      <div id={containerId} ref={containerRef} className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity'}></div>
    </div>
  );
}
