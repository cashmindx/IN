
'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from './ui/button';

declare global {
  interface Window {
    paypal?: {
      HostedButtons: (options: { hostedButtonId: string, onApprove: (data: { orderID: string }) => void }) => {
        render: (selector: string) => Promise<void>;
      };
    };
  }
}

interface PayPalHostedButtonProps {
  hostedButtonId: string;
  planName: string;
}

export function PayPalHostedButton({ hostedButtonId, planName }: PayPalHostedButtonProps) {
  const router = useRouter();
  const buttonContainerId = `paypal-button-container-${hostedButtonId}`;
  const [isSdkReady, setIsSdkReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    if (window.paypal && window.paypal.HostedButtons) {
      setIsSdkReady(true);
    } else {
      const interval = setInterval(() => {
        if (window.paypal && window.paypal.HostedButtons) {
          setIsSdkReady(true);
          clearInterval(interval);
        }
      }, 200);
      return () => clearInterval(interval);
    }

    if (isSdkReady && isMounted) {
      // Clear container in case of re-render
      const container = document.getElementById(buttonContainerId);
      if(container) {
          container.innerHTML = "";
      }

      window.paypal!.HostedButtons({
        hostedButtonId: hostedButtonId,
        onApprove: (data: { orderID: string }) => {
          if (isMounted) {
             router.push(`/payment-success?orderID=${data.orderID}&plan=${encodeURIComponent(planName)}`);
          }
        },
      }).render(`#${buttonContainerId}`).catch((err) => {
        console.error("Failed to render PayPal button:", err);
      });
    }

    return () => {
      isMounted = false;
    };
  }, [hostedButtonId, planName, router, buttonContainerId, isSdkReady]);

  if (!isSdkReady) {
    return (
        <Button className="w-full" disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Loading...
        </Button>
    )
  }

  return <div id={buttonContainerId} className="w-full min-h-[44px]" />;
}
