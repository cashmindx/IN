
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
  const { toast } = useToast();

  useEffect(() => {
    if (!hostedButtonId) {
        setIsLoading(false);
        return;
    }
    
    let attempts = 0;
    const interval = setInterval(() => {
      if (window.paypal?.HostedButtons) {
        clearInterval(interval);
        if (containerRef.current) {
          try {
            // Ensure the container is empty before rendering
            containerRef.current.innerHTML = '';
            window.paypal.HostedButtons({ hostedButtonId }).render(`#${containerRef.current.id}`);
            setIsLoading(false);
          } catch (error) {
            console.error("PayPal render error:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not render PayPal button. Please refresh the page.'
            });
            setIsLoading(false);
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
  }, [hostedButtonId, toast]);


  const containerId = `paypal-container-${hostedButtonId}`;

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
