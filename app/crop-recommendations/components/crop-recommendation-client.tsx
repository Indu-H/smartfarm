'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
  MapPin,
  CheckCircle,
  BarChart,
  DollarSign,
  Percent,
  BrainCircuit,
  Languages,
} from 'lucide-react';
import { getCropRecommendations, getTranslation } from '@/app/actions';
import type { CropRecommendation } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { LanguageSelector } from '@/components/language-selector';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  pastCrops: z.string().optional(),
});

type RecommendationWithTranslation = CropRecommendation & {
  translatedReasoning?: string;
  isTranslating?: boolean;
};

export default function CropRecommendationClient() {
  const [recommendations, setRecommendations] = useState<RecommendationWithTranslation[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      pastCrops: '',
    },
  });

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          form.setValue('location', `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
          setLoading(false);
          toast({ title: 'Location captured!' });
        },
        () => {
          setLoading(false);
          toast({ variant: 'destructive', title: 'Could not get location. Please enter it manually.' });
        }
      );
    } else {
      toast({ variant: 'destructive', title: 'Geolocation is not supported by your browser.' });
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setRecommendations([]);
    try {
      const result = await getCropRecommendations(values);
      setRecommendations(result.cropRecommendations);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'An error occurred', description: 'Failed to get recommendations.' });
    } finally {
      setLoading(false);
    }
  }

  const handleTranslate = async (language: string, cropName: string) => {
    const originalRec = recommendations.find(r => r.crop === cropName);
    if (!originalRec) return;

    setRecommendations(prev => prev.map(r => r.crop === cropName ? { ...r, isTranslating: true } : r));

    if (language === 'English') {
      setRecommendations(prev => prev.map(r => r.crop === cropName ? { ...r, translatedReasoning: undefined, isTranslating: false } : r));
      return;
    }
    
    try {
      const translationResult = await getTranslation({
        title: 'Reasoning',
        summary: originalRec.reasoning,
        recommendations: '',
        targetLanguage: language,
      });

      setRecommendations(prev => prev.map(r => r.crop === cropName ? { ...r, translatedReasoning: translationResult.summary, isTranslating: false } : r));

    } catch (error) {
        console.error("Translation failed", error);
        toast({ variant: 'destructive', title: 'Translation Failed', description: 'Could not translate the reasoning.' });
        setRecommendations(prev => prev.map(r => r.crop === cropName ? { ...r, isTranslating: false } : r));
    }
  };


  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Find Your Next Crop</CardTitle>
          <CardDescription>
            Enter your farm's location and optionally, crops you've grown before.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Farm Location</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="e.g., 'Central Valley, California' or city name" {...field} />
                      </FormControl>
                      <Button type="button" variant="outline" onClick={handleGetLocation} disabled={loading}>
                        <MapPin className="mr-2 h-4 w-4" />
                        Get Current Location
                      </Button>
                    </div>
                    <FormDescription>
                      Provide a city, region, or use the button to get your current coordinates.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pastCrops"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Previously Grown Crops (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Corn, Soybeans, Wheat" {...field} />
                    </FormControl>
                    <FormDescription>
                      Separate crop names with commas. This helps refine recommendations.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get Recommendations
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">Analyzing your farm's potential...</p>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-6">
            <h2 className="font-headline text-2xl text-primary">Top Recommendations for You</h2>
            {recommendations.map((rec) => (
            <Card key={rec.crop} className="bg-card flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-primary" />
                  {rec.crop}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-secondary">
                    <BarChart className="mx-auto w-6 h-6 mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">Predicted Yield</p>
                    <p className="font-bold text-lg">{rec.predictedYield}</p>
                  </div>
                   <div className="p-4 rounded-lg bg-secondary">
                    <DollarSign className="mx-auto w-6 h-6 mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">Investment Costs</p>
                    <p className="font-bold text-lg">{rec.investmentCosts}</p>
                  </div>
                   <div className="p-4 rounded-lg bg-secondary">
                    <Percent className="mx-auto w-6 h-6 mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">Success Rate</p>
                    <p className="font-bold text-lg">{rec.successRate}</p>
                  </div>
                </div>
                 <Separator />
                <div>
                  <h4 className="font-headline text-lg flex items-center gap-2 mb-2"><BrainCircuit className="w-5 h-5 text-accent"/> AI Reasoning</h4>
                  {rec.isTranslating ? (
                    <div className="flex items-center justify-center h-20">
                        <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" />
                    </div>
                  ) : (
                    <p className="text-muted-foreground">{rec.translatedReasoning || rec.reasoning}</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="bg-muted/50 p-2 flex items-center justify-end gap-2">
                <LanguageSelector onTranslate={(lang) => handleTranslate(lang, rec.crop)} disabled={rec.isTranslating} />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
