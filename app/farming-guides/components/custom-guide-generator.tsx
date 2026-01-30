'use client';

import { useState } from 'react';
import Image from 'next/image';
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2, BookOpen } from 'lucide-react';
import { getAiGuide, getTranslation } from '@/app/actions';
import type { AiGenerateGuideOutput } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';

type GuideWithImages = AiGenerateGuideOutput & {
  timeline: (AiGenerateGuideOutput['timeline'][0] & { image: string })[];
};

const formSchema = z.object({
  crop: z.string().min(2, { message: 'Please enter a crop name.' }),
});

export default function CustomGuideGenerator() {
  const [guide, setGuide] = useState<GuideWithImages | null>(null);
  const [originalGuide, setOriginalGuide] = useState<GuideWithImages | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setGuide(null);
    setOriginalGuide(null);
    try {
      const result = await getAiGuide(values);
      setGuide(result);
      setOriginalGuide(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate the guide. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  const handleTranslate = async (language: string) => {
    if (!originalGuide) return;
  
    if (language === 'English') {
      setGuide(originalGuide);
      return;
    }
  
    setTranslating(true);
    try {
      // Translate description
      const translatedDescription = await getTranslation({
        title: 'description',
        summary: originalGuide.description,
        recommendations: '',
        targetLanguage: language,
      });
  
      // Translate each timeline step
      const translatedTimeline = await Promise.all(
        originalGuide.timeline.map(async (step) => {
          const translatedStep = await getTranslation({
            title: step.name,
            summary: step.description,
            recommendations: '',
            targetLanguage: language,
          });
          return {
            ...step,
            name: translatedStep.title,
            description: translatedStep.summary,
          };
        })
      );
  
      setGuide({
        ...originalGuide,
        description: translatedDescription.summary,
        timeline: translatedTimeline,
      });
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: 'Could not translate the guide.',
      });
    } finally {
      setTranslating(false);
    }
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row items-start gap-4"
        >
          <FormField
            control={form.control}
            name="crop"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="sr-only">Crop Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., 'Strawberries', 'Lettuce', 'Avocado'..."
                    {...field}
                    className="text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate Guide
          </Button>
        </form>
      </Form>

      {loading && (
        <div className="text-center p-8">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">
            AI is creating your custom guide...
          </p>
        </div>
      )}

      {guide && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl md:text-3xl text-primary capitalize">
              {guide.crop} Cultivation Guide
            </CardTitle>
            <CardDescription>{guide.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-12">
            {translating ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Translating your guide...</p>
              </div>
            ) : (
              guide.timeline.map((step, index) => (
                <div
                  key={step.name}
                  className="grid md:grid-cols-2 gap-6 md:gap-8 items-center"
                >
                  <div
                    className={`rounded-lg overflow-hidden border-4 border-muted ${
                      index % 2 === 1 ? 'md:order-last' : ''
                    }`}
                  >
                    <Image
                      src={step.image}
                      alt={step.name}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                      data-ai-hint={step.imageHint}
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-headline text-xl lg:text-2xl text-accent">
                      <span className="text-primary font-bold">{`Step ${
                        index + 1
                      }: `}</span>
                      {step.name}
                    </h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
          <CardFooter className="bg-muted/50 p-4 rounded-b-lg flex items-center justify-end gap-2">
            <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
          </CardFooter>
        </Card>
      )}

      {!loading && !guide && (
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg">
            <BookOpen className="h-16 w-16 text-muted-foreground/50" />
            <p className="mt-4 font-headline text-xl text-muted-foreground">Your custom farming guide will appear here.</p>
            <p className="text-muted-foreground">Enter a plant name above to get started.</p>
        </div>
      )}
    </div>
  );
}
