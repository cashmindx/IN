
'use client';

import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CodeBlock } from '@/components/code-block';

export function ErrorDisplay() {
  return (
    <div className="my-8">
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Connection Error</AlertTitle>
            <AlertDescription>
                <div className="space-y-2">
                    <p>Could not connect to the development server tunnel.</p>
                    <p>
                        This can happen if the `ssh` command is not available on your system or if the Serveo service is temporarily down. Please ensure you have an SSH client installed and that it's accessible from your terminal's path.
                    </p>
                    <p>
                        To run the development server and expose it publicly, please run the following command in your terminal:
                    </p>
                    <CodeBlock text="npm run expose" />
                </div>
            </AlertDescription>
        </Alert>
    </div>
  );
}

// A simple component for displaying code snippets
function CodeBlock({ text }: { text: string }) {
    return (
        <div className="bg-muted text-muted-foreground rounded-md p-3 font-mono text-sm my-2">
            <code>{text}</code>
        </div>
    )
}
