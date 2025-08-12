
'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface PayPalButtonProps {
  hostedButtonId: string;
}

export function PayPalButton({ hostedButtonId }: PayPalButtonProps) {
  const router = useRouter();
  const paypalContainerRef = useRef<HTMLDivElement | null>(null);
  const isRendered = useRef(false);

  useEffect(() => {
    if (!hostedButtonId) {
      console.error("PayPal hostedButtonId is missing.");
      return;
    }
    
    // Function to render the PayPal button
    const renderButton = () => {
      // Ensure it only renders once
      if (paypalContainerRef.current && !isRendered.current) {
        if (window.paypal && window.paypal.HostedButtons) {
          isRendered.current = true;
          const planNameMap: { [key: string]: string } = {
            "EBFCWEZT9LS9L": "Starter",
            "78KPB8LCKPCY8": "Growth",
            "5WC4B29XV8YYL": "VIP",
          };
          const planName = planNameMap[hostedButtonId] || "Unknown Plan";

          window.paypal.HostedButtons({
            hostedButtonId: hostedButtonId,
            onApprove: (data: { orderID: string }) => {
              router.push(`/payment-success?orderID=${data.orderID}&plan=${encodeURIComponent(planName)}`);
            },
          }).render(paypalContainerRef.current);
        }
      }
    };
    
    // Check if the PayPal script is already loaded
    if (window.paypal && window.paypal.HostedButtons) {
      renderButton();
    } else {
      // If not, wait for the script to load
      const script = document.querySelector('script[src*="paypal.com/sdk/js"]');
      if (script) {
        script.addEventListener('load', renderButton);
      }
    }

    return () => {
      const script = document.querySelector('script[src*="paypal.com/sdk/js"]');
      if (script) {
        script.removeEventListener('load', renderButton);
      }
      // Clean up the container if the component unmounts
      if (paypalContainerRef.current) {
        paypalContainerRef.current.innerHTML = "";
      }
      isRendered.current = false;
    };
    
  }, [hostedButtonId, router]);

  return <div ref={paypalContainerRef} className="w-full min-h-[44px]"></div>;
}
