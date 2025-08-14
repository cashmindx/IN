
'use client';

import { useState } from 'react';
import { BrainCircuit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { generateFeedback } from '@/ai/flows/feedback-flow';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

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
          <form onSubmit={handleSubmit}>
            <Textarea
              placeholder="Example: We want to use technology to monitor how much our employees work by tracking their keyboard and mouse. This would help us find workers who aren't doing enough and make things run better..."
              className="min-h-[150px] text-base"
              value={businessSituation}
              onChange={(e) => setBusinessSituation(e.target.value)}
              required
            />
            <Button type="submit" className="mt-4" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Feedback
                </>
              ) : (
                'Get Feedback from Natalie'
              )}
            </Button>
          </form>

          {error && (
            <Alert variant="destructive" className="mt-6">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {feedback && (
            <Card className="mt-6 bg-muted/50">
                <CardHeader>
                    <CardTitle className='text-xl'>Natalie's Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{feedback}</p>
                </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
