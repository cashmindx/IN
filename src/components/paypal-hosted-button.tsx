
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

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

  useEffect(() => {
    let isMounted = true;
    
    // Check if PayPal script is loaded
    if (window.paypal && window.paypal.HostedButtons) {
      window.paypal.HostedButtons({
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
      const container = document.getElementById(buttonContainerId);
      if (container) {
          container.innerHTML = "";
      }
    };
  }, [hostedButtonId, planName, router, buttonContainerId]);

  return <div id={buttonContainerId} className="w-full min-h-[44px]" />;
}
