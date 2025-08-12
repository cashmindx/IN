
'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { differenceInDays, parseISO } from 'date-fns';
import { AlertCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';
import { db } from '@/lib/firebase';

interface Subscription {
  plan: string;
  endDate?: string;
}

export function SubscriptionBanner() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Since we removed login, this banner will not show.
    // Keeping the file in case login is re-introduced later.
    const checkSubscription = async (currentUser: User | null) => {
      if (currentUser) {
        const subDocRef = doc(db, 'subscriptions', currentUser.uid);
        const subDocSnap = await getDoc(subDocRef);
        if (subDocSnap.exists()) {
          const subData = subDocSnap.data() as Subscription;
          setSubscription(subData);

          if (subData.endDate) {
            const daysUntilExpiry = differenceInDays(parseISO(subData.endDate), new Date());
            if (daysUntilExpiry <= 7 && daysUntilExpiry >= 0) {
              setShowBanner(true);
            } else {
              setShowBanner(false);
            }
          }
        }
      } else {
        setSubscription(null);
        setShowBanner(false);
      }
    };
    // The following line is commented out to prevent build errors as auth is no longer used directly here.
    // onAuthStateChanged(auth, checkSubscription);
  }, []);

  if (!showBanner || !subscription) {
    return null;
  }

  const daysLeft = differenceInDays(parseISO(subscription.endDate!), new Date());
  const friendlyMessage =
    daysLeft <= 0
      ? 'Your subscription has expired.'
      : `Your ${subscription.plan} plan will renew in ${daysLeft} day${daysLeft > 1 ? 's' : ''}.`;

  return (
    <div className="relative bg-primary/20 text-primary-foreground p-4 text-center">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <AlertCircle className="h-5 w-5 text-primary" />
        <p className="text-sm font-medium text-foreground">
          {friendlyMessage} Ensure uninterrupted access to your benefits.
          <Button variant="link" asChild className="ml-2 text-foreground font-bold">
            <Link href="/#pricing">Manage Subscription</Link>
          </Button>
        </p>
        <button
          onClick={() => setShowBanner(false)}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-foreground/70 hover:text-foreground"
          aria-label="Dismiss"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
