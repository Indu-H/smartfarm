'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Loader2, Wand2 } from 'lucide-react';
import type { CommunityTipsSummary } from '@/lib/types';
import { getCommunityTipsSummary, getTranslation } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';


interface CommunityTipsProps {
  crop: string;
  communityTips: string[];
}

export default function CommunityTips({ crop, communityTips }: CommunityTipsProps) {
  const [summary, setSummary] = useState<CommunityTipsSummary | null>(null);
  const [originalSummary, setOriginalSummary] = useState<CommunityTipsSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setLoading(true);
    setSummary(null);
    setOriginalSummary(null);
    try {
      const result = await getCommunityTipsSummary({
        crop,
        communityTips: communityTips.join('\n- '),
      });
      setSummary(result);
      setOriginalSummary(result);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Failed to generate summary.' });
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async (language: string) => {
    if (!originalSummary) return;

    if (language === 'English') {
      setSummary(originalSummary);
      return;
    }

    setTranslating(true);
    try {
      const translationResult = await getTranslation({
        title: 'Community Tips Summary',
        summary: originalSummary.summary,
        recommendations: '',
        targetLanguage: language,
      });

      setSummary({
        summary: translationResult.summary,
      });
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: 'Could not translate the summary.',
      });
    } finally {
      setTranslating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">
          Community-Tested Modifications
        </CardTitle>
        <CardDescription>
          Wisdom from fellow farmers for {crop}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2 list-disc pl-5 text-sm text-muted-foreground">
          {communityTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
        <Button onClick={handleSummarize} disabled={loading} className="w-full">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Summarize with AI
        </Button>
        {loading && (
            <div className="w-full text-center p-4">
                <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" />
                <p className="mt-2 text-xs text-muted-foreground">AI is distilling the tips...</p>
            </div>
        )}
        {summary && (
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle className="font-headline text-lg flex items-center gap-2">
                        <BrainCircuit className="w-5 h-5 text-primary" />
                        AI Summary
                    </CardTitle>
                </CardHeader>
                <CardContent>
                  {translating ? (
                      <div className="flex items-center justify-center h-24">
                          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                      </div>
                  ) : (
                      <p className="text-sm text-primary-foreground/90">{summary.summary}</p>
                  )}
                </CardContent>
                <CardFooter className="bg-muted/50 p-2 flex items-center justify-end gap-2">
                    <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
                </CardFooter>
            </Card>
        )}
      </CardContent>
    </Card>
  );
}
