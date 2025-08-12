
'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface PayPalButtonProps {
  hostedButtonId: string;
}

export function PayPalButton({ hostedButtonId }: PayPalButtonProps) {
  const router = useRouter();
  const paypalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hostedButtonId) {
      console.error("PayPal hostedButtonId is missing.");
      return;
    }
    
    // Check if paypal object is available
    if (window.paypal && window.paypal.HostedButtons) {
        window.paypal.HostedButtons({
          hostedButtonId: hostedButtonId,
           onApprove: (data: { orderID: string }) => {
            const planName = hostedButtonId === "EBFCWEZT9LS9L" ? "Starter" : hostedButtonId === "78KPB8LCKPCY8" ? "Growth" : "VIP";
            router.push(`/payment-success?orderID=${data.orderID}&plan=${encodeURIComponent(planName)}`);
          },
        }).render(`#paypal-container-${hostedButtonId}`);
    } else {
        // Poll for paypal object if it's not immediately available
        const interval = setInterval(() => {
             if (window.paypal && window.paypal.HostedButtons) {
                clearInterval(interval);
                 window.paypal.HostedButtons({
                    hostedButtonId: hostedButtonId,
                    onApprove: (data: { orderID: string }) => {
                        const planName = hostedButtonId === "EBFCWEZT9LS9L" ? "Starter" : hostedButtonId === "78KPB8LCKPCY8" ? "Growth" : "VIP";
                        router.push(`/payment-success?orderID=${data.orderID}&plan=${encodeURIComponent(planName)}`);
                    },
                }).render(`#paypal-container-${hostedButtonId}`);
             }
        }, 200);
    }

  }, [hostedButtonId, router]);

  return <div id={`paypal-container-${hostedButtonId}`} ref={paypalRef} className="w-full min-h-[44px]"></div>;
}
