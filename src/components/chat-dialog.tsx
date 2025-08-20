
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ClientOnly } from './client-only';

export function ChatDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Chat with Natalie</DialogTitle>
          <DialogDescription>
            Your AI business strategist is ready to help.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-grow">
          <ClientOnly>
            <elevenlabs-convai agent-id="agent_3101k2b18dr1f7yrd5gq0bzm1ppq"></elevenlabs-convai>
          </ClientOnly>
        </div>
      </DialogContent>
    </Dialog>
  );
}
