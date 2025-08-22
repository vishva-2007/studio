"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Wand2, Loader2 } from 'lucide-react';
import { getMovieRecommendations } from '@/app/actions';

export function MovieRecommender() {
  const [history, setHistory] = useState('');
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const result = await getMovieRecommendations(history);
      setRecommendations(result.recommendations);
    } catch (err) {
      setError('Could not get recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={() => {
      setHistory('');
      setRecommendations(null);
      setError(null);
    }}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          Get Recommendations
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">AI Movie Recommender</DialogTitle>
          <DialogDescription>
            Tell us what movies you've liked, and we'll suggest what to watch next. Separate titles with a comma.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="history">Movies you've watched</Label>
            <Textarea
              id="history"
              placeholder="e.g., The Matrix, Inception, Blade Runner 2049"
              value={history}
              onChange={(e) => setHistory(e.target.value)}
            />
          </div>
        </div>
        {isLoading && (
          <div className="flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="ml-2">Finding movies for you...</p>
          </div>
        )}
        {error && <p className="text-destructive text-center">{error}</p>}
        {recommendations && (
          <div>
            <h3 className="font-semibold mb-2 font-headline">Here are some recommendations:</h3>
            <p className="text-sm text-muted-foreground">{recommendations}</p>
          </div>
        )}
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isLoading || !history}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
