'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Upload, Microscope, Droplets, Bug } from 'lucide-react';
import { getFieldAnalysis, getTranslation } from '@/app/actions';
import type { FieldAnalysisReport } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';


type AnalysisType = 'Plant Health' | 'Water Stress' | 'Pest & Disease Detection';

export default function FieldAnalysisClient() {
  const [analysisType, setAnalysisType] = useState<AnalysisType>('Plant Health');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [report, setReport] = useState<FieldAnalysisReport | null>(null);
  const [originalReport, setOriginalReport] = useState<FieldAnalysisReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: 'destructive',
          title: 'Image too large',
          description: 'Please select an image smaller than 4MB.',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageDataUri(reader.result as string);
        setReport(null);
        setOriginalReport(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!imageDataUri) {
      toast({ variant: 'destructive', title: 'No image selected', description: 'Please upload an image to analyze.' });
      return;
    }
    setLoading(true);
    setReport(null);
    setOriginalReport(null);
    try {
      const result = await getFieldAnalysis({
        photoDataUri: imageDataUri,
        analysisType,
      });
      setReport(result);
      setOriginalReport(result);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Analysis Failed', description: 'Could not analyze the image. Please try again.' });
    } finally {
      setLoading(false);
    }
  };
  
  const handleTranslate = async (language: string) => {
    if (!originalReport) return;

    if (language === 'English') {
      setReport(originalReport);
      return;
    }

    setTranslating(true);
    try {
        const translationResult = await getTranslation({
            title: originalReport.title,
            summary: originalReport.summary,
            recommendations: originalReport.recommendations,
            targetLanguage: language
        });

        setReport({
            title: translationResult.title,
            summary: translationResult.summary,
            recommendations: translationResult.recommendations,
        });

    } catch (error) {
        console.error("Translation failed", error);
        toast({ variant: 'destructive', title: 'Translation Failed', description: 'Could not translate the report.' });
    } finally {
        setTranslating(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upload & Analyze</CardTitle>
          <CardDescription>
            Choose an image of your field and select the type of analysis you need.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>1. Upload Field Image</Label>
            <div className="flex items-center gap-4">
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Choose Image
                </Button>
                 <Input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                />
                {imagePreview && <span className="text-sm text-muted-foreground">Image selected.</span>}
            </div>

            {imagePreview && (
              <div className="mt-4 border rounded-lg p-2 bg-muted">
                <Image
                  src={imagePreview}
                  alt="Field preview"
                  width={400}
                  height={300}
                  className="rounded-md w-full h-auto object-cover max-h-64"
                />
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label>2. Select Analysis Type</Label>
            <Select
              onValueChange={(value: AnalysisType) => setAnalysisType(value)}
              defaultValue={analysisType}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select analysis type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Plant Health">
                    <div className="flex items-center gap-2"><Microscope className="h-4 w-4" /> Plant Health</div>
                </SelectItem>
                <SelectItem value="Water Stress">
                    <div className="flex items-center gap-2"><Droplets className="h-4 w-4" /> Water Stress</div>
                </SelectItem>
                <SelectItem value="Pest & Disease Detection">
                    <div className="flex items-center gap-2"><Bug className="h-4 w-4" /> Pest & Disease Detection</div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleAnalyze} disabled={loading || !imagePreview} className="w-full">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Analyze Field
          </Button>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="font-headline text-2xl text-primary">Analysis Report</h2>
        {loading && (
          <Card className="flex items-center justify-center h-96">
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">AI is analyzing your image...</p>
            </div>
          </Card>
        )}
        {!loading && !report && (
          <Card className="flex items-center justify-center h-96">
            <p className="text-muted-foreground">Your report will appear here.</p>
          </Card>
        )}
        {report && (
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{report.title}</CardTitle>
              <CardDescription>{analysisType} Analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {translating ? (
                <div className="flex items-center justify-center h-48">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <>
                    <div>
                        <h3 className="font-bold mb-2">Summary</h3>
                        <p className="text-muted-foreground">{report.summary}</p>
                    </div>
                    <div>
                        <h3 className="font-bold mb-2">Actionable Recommendations</h3>
                        <div className="text-muted-foreground whitespace-pre-line">{report.recommendations}</div>
                    </div>
                </>
              )}
            </CardContent>
            <CardFooter className="bg-muted/50 p-4 rounded-b-lg flex items-center justify-end gap-2">
              <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
