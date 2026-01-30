'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Loader2,
  Search,
  TrendingUp,
  TrendingDown,
  CircleHelp,
  Lightbulb,
  Languages,
} from 'lucide-react';
import { getMarketIntelligence, getTranslation } from '@/app/actions';
import type { AiMarketIntelligenceOutput } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';

const formSchema = z.object({
  crop: z.string().min(2, { message: 'Crop name must be at least 2 characters.' }),
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
});

export default function MarketIntelligenceClient() {
  const [report, setReport] = useState<AiMarketIntelligenceOutput | null>(null);
  const [originalReport, setOriginalReport] = useState<AiMarketIntelligenceOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
      location: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setReport(null);
    setOriginalReport(null);
    try {
      const result = await getMarketIntelligence(values);
      setReport(result);
      setOriginalReport(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get market intelligence data.',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleTranslate = async (language: string) => {
    if (!originalReport) return;

    if (language === 'English') {
      setReport(originalReport);
      return;
    }

    setTranslating(true);
    try {
      const translationResult = await getTranslation({
        title: originalReport.demandForecast,
        summary: originalReport.sellingAdvice,
        recommendations: '', // Not used here, but required by the type
        targetLanguage: language,
      });

      setReport({
        ...originalReport,
        demandForecast: translationResult.title,
        sellingAdvice: translationResult.summary,
      });
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: 'Could not translate the report.',
      });
    } finally {
      setTranslating(false);
    }
  };

  const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
    if (trend === 'up') return <TrendingUp className="w-5 h-5 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="w-5 h-5 text-red-500" />;
    return <CircleHelp className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Get Market Insights</CardTitle>
          <CardDescription>
            Enter a crop and your location to get the latest market data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="crop"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Crop Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Wheat'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Market Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Chicago, IL' or your state" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="md:col-span-2">
                <Button type="submit" disabled={loading} className="w-full">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Search className="mr-2 h-4 w-4" />
                  Get Market Data
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Fetching latest market data...</p>
        </div>
      )}

      {report && (
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Market Report for {form.getValues('crop')}
            </CardTitle>
            <CardDescription>
              Location: {form.getValues('location')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {translating ? (
              <div className="flex items-center justify-center h-48">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-secondary">
                    <p className="text-sm text-muted-foreground">Current Price</p>
                    <p className="font-bold text-2xl">{report.currentPrice}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <p className="text-sm text-muted-foreground">Price Trend</p>
                    <div className="flex items-center justify-center gap-2">
                      <TrendIcon trend={report.priceTrend} />
                      <p className="font-bold text-2xl capitalize">{report.priceTrend}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary">
                    <p className="text-sm text-muted-foreground">Demand Forecast</p>
                    <p className="font-bold text-2xl">{report.demandForecast}</p>
                  </div>
                </div>
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                    <Lightbulb className="w-6 h-6 text-accent" />
                    <CardTitle className="font-headline text-xl">AI Selling Advice</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{report.sellingAdvice}</p>
                  </CardContent>
                </Card>
              </>
            )}
          </CardContent>
          <CardFooter className="bg-muted/50 p-4 rounded-b-lg flex items-center justify-end gap-2">
            <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
