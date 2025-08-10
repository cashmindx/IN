
'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { aiConsultation, type AIConsultationInput } from '@/ai/flows/ai-consultation';
import { Loader2, Sparkles } from 'lucide-react';
import { ClientOnly } from './client-only';

const formSchema = z.object({
  businessDescription: z.string().min(20, 'Please provide a more detailed description (at least 20 characters).'),
  businessGoals: z.string().min(10, 'Please describe your goals (at least 10 characters).'),
  userExpertise: z.string().min(3, 'Please state your expertise level (e.g., beginner, expert).'),
});

export function ConsultationSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessDescription: '',
      businessGoals: '',
      userExpertise: '',
    },
  });

  const onSubmit: SubmitHandler<AIConsultationInput> = async (data) => {
    setIsLoading(true);
    setResult('');
    try {
      const response = await aiConsultation(data);
      setResult(response.strategies);
    } catch (error) {
      console.error('Error getting consultation:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate your business strategy. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="consult" className="py-16 sm:py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
        Get Your Personalized
        <span className="bg-gradient-to-r from-[#FFE473] to-[#FFD700] text-transparent bg-clip-text">
          {' '}
          Strategy
        </span>
      </h2>
      <p className="text-center text-muted-foreground mb-12">
        Fill out the form below to receive a custom business strategy from your personal business coach.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        <Card>
            <CardHeader>
                <CardTitle>Business Details</CardTitle>
                <CardDescription>Tell us about your business so we can tailor your strategy.</CardDescription>
            </CardHeader>
            <CardContent>
                <ClientOnly>
                  <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          <FormField
                          control={form.control}
                          name="businessDescription"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Business Description</FormLabel>
                              <FormControl>
                                  <Textarea placeholder="Describe your business, industry, target market, and current challenges." {...field} rows={5} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                          <FormField
                          control={form.control}
                          name="businessGoals"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Business Goals</FormLabel>
                              <FormControl>
                                  <Input placeholder="What are your specific goals? (e.g., increase sales by 20%)" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                          <FormField
                          control={form.control}
                          name="userExpertise"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Your Expertise</FormLabel>
                              <FormControl>
                                  <Input placeholder="e.g., Beginner in e-commerce, expert in marketing" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                          <Button type="submit" disabled={isLoading} className="w-full">
                              {isLoading ? (
                                  <>
                                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                      Generating...
                                  </>
                              ) : (
                                  <>
                                      Generate Strategy
                                      <Sparkles className="ml-2 h-4 w-4" />
                                  </>
                              )}
                          </Button>
                      </form>
                  </Form>
                </ClientOnly>
            </CardContent>
        </Card>
        
        <div className="flex flex-col">
            <Card className="flex-grow flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="text-primary"/> Your Generated Strategy
                    </CardTitle>
                    <CardDescription>Your personalized business strategies will appear here.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    {isLoading && (
                        <div className="space-y-4">
                            <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                            <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                            <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                            <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        </div>
                    )}
                    {result && !isLoading && (
                        <div className="space-y-4 text-sm">
                            {result.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    )}
                    {!result && !isLoading && (
                        <div className="text-center text-muted-foreground h-full flex items-center justify-center">
                            <p>Your results are just a click away.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
