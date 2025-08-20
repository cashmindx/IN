'use client';

import { useEffect, useRef } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CommandSuggestions } from '@/components/command-suggestions';
import { ClientOnly } from '@/components/client-only';

export default function ChatPage() {
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isRendered = useRef(false);

  useEffect(() => {
    if (window.elevenlabs?.convai && chatContainerRef.current && !isRendered.current) {
        window.elevenlabs.convai.render(chatContainerRef.current, {
            agentId: "agent_9601k1vj4ffqf6dafbzgk46e5yqe",
        });
        isRendered.current = true;
    }
  }, []);

  return (
    <ClientOnly>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-grow container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2">
                    <Card className="h-[70vh] flex flex-col">
                        <CardHeader>
                            <CardTitle>Chat with Natalie</CardTitle>
                            <CardDescription>
                                Your AI business strategist is ready to help.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <div ref={chatContainerRef} className="w-full h-full rounded-lg" />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <CommandSuggestions />
                </div>
            </div>
        </main>
        <SiteFooter />
      </div>
    </ClientOnly>
  );
}