
'use client';

import { useState } from 'react';
import { BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { generateFeedback } from '@/ai/flows/feedback-flow';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import Link from 'next/link';

export function FeedbackSection() {
  const [businessSituation, setBusinessSituation] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setFeedback('');

    try {
      const result = await generateFeedback({ businessSituation });
      setFeedback(result.feedback);
    } catch (err) {
      setError('An error occurred while generating feedback. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="feedback" className="py-16 sm:py-24">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <BrainCircuit className="h-8 w-8 text-primary" />
            Tell Us About Your Business Situation
          </CardTitle>
          <CardDescription>
            Give us as much detail as you can. Tell us what's happening, who's involved, and what you want to achieve.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Button asChild>
                <Link href="https://app.thinkstack.ai/bot/previews/iframeview.html?bot=aHR0cHM6Ly9hcHAudGhpbmtzdGFjay5haS9ib3QvaW5kZXguaHRtbD9jaGF0Ym90X2lkPTY4OWRjOWQ3MjhkOWRhYmY3NGJjMmE1MiZ0eXBlPWlubGluZQ==" target="_blank" rel="noopener noreferrer">
                    Get Feedback from Natalie
                </Link>
            </Button>
        </CardContent>
      </Card>
    </section>
  );
}
