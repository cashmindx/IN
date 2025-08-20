'use client';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CommandSuggestions } from '@/components/command-suggestions';
import { ClientOnly } from '@/components/client-only';
import { Loader2 } from 'lucide-react';

export default function ChatPage() {

  return (
    <ClientOnly>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-grow container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2">
                    <Card className="h-[calc(100vh-200px)] flex flex-col">
                        <CardHeader>
                            <CardTitle>Chat with Natalie</CardTitle>
                            <CardDescription>
                                Your AI business strategist is ready to help.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                             <elevenlabs-convai agent-id="agent_9601k1vj4ffqf6dafbzgk46e5yqe"></elevenlabs-convai>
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
