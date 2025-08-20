'use client';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ClientOnly } from '@/components/client-only';

export default function ChatPage() {

  return (
    <ClientOnly>
      <div className="bg-background text-foreground min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-grow container mx-auto px-4 py-8">
            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Chat with Natalie</CardTitle>
                    <CardDescription>
                        Your AI business strategist is ready to help.
                    </CardDescription>
                </CardHeader>
                <CardContent className="h-[60vh]">
                     <elevenlabs-convai agent-id="agent_3101k2b18dr1f7yrd5gq0bzm1ppq"></elevenlabs-convai>
                </CardContent>
            </Card>
        </main>
        <SiteFooter />
      </div>
    </ClientOnly>
  );
}
