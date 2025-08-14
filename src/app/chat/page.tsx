
'use client';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot } from 'lucide-react';
import { CommandSuggestions } from '@/components/command-suggestions';
import { ChatWidget } from '@/components/chat-widget';

export default function ChatPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto px-4 py-8">
        
      </main>
      <SiteFooter />
    </div>
  );
}
