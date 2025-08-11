
'use client';

import { useEffect, useState } from 'react';
import { getCommandSuggestions } from '@/ai/flows/get-command-suggestions';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

// This is a mock function for now, until we can get the real conversation history.
const getConversationHistory = async (): Promise<string> => {
    // In a real implementation, you would fetch this from your state management or a service.
    return Promise.resolve("User: Hi, I need some business advice.");
}

export function CommandSuggestions() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const history = await getConversationHistory();
        const result = await getCommandSuggestions({ currentConversation: history });
        setSuggestions(result.suggestions);
      } catch (err) {
        setError('Failed to load suggestions. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const handleSuggestionClick = (suggestion: string) => {
    // This is a mock function. In a real app, you would dispatch an action
    // to send this message to the chat widget.
    alert(`Sending to chat: "${suggestion}"`);
  };

  return (
    <Card className="mt-4">
      <CardHeader className='pb-2'>
        <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            Command Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating suggestions...</span>
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {!isLoading && !error && (
          <div className="flex flex-wrap gap-2">
            {suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </Button>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No suggestions available right now.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
