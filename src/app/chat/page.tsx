
'use client';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { NatalieChat } from '@/components/natalie-chat';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot } from 'lucide-react';
import { CommandSuggestions } from '@/components/command-suggestions';

export default function ChatPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Bot className="h-8 w-8 text-primary" />
                  Chat with Natalie
                </CardTitle>
                <CardDescription>
                  Engage in a conversation with Natalie, your AI business strategist.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NatalieChat />
              </CardContent>
            </Card>
          </div>
          <div>
            <CommandSuggestions />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
