'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getWeather, getTranslation } from '@/app/actions';
import type { WeatherData, IrrigationSuggestion } from '@/lib/types';
import { Thermometer, Wind, AlertTriangle, Sun, CloudRain, Cloudy, Droplets } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { LanguageSelector } from '@/components/language-selector';

const WeatherIcon = ({ condition, className }: { condition: string; className?: string }) => {
    const lowerCaseCondition = condition.toLowerCase();
    if (lowerCaseCondition.includes('sun') || lowerCaseCondition.includes('clear')) {
        return <Sun className={className} />;
    }
    if (lowerCaseCondition.includes('rain')) {
        return <CloudRain className={className} />;
    }
    if (lowerCaseCondition.includes('cloud')) {
        return <Cloudy className={className} />;
    }
    return <Cloudy className={className} />;
};

export default function WeatherClient() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [suggestion, setSuggestion] = useState<IrrigationSuggestion | null>(null);
  const [originalSuggestion, setOriginalSuggestion] = useState<IrrigationSuggestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const result = await getWeather({ latitude, longitude });
          setWeatherData(result.weatherData);
          setSuggestion(result.irrigationSuggestion);
          setOriginalSuggestion(result.irrigationSuggestion);
        } catch (e) {
          console.error(e);
          setError('Failed to fetch weather data.');
          toast({
            variant: "destructive",
            title: "Error fetching weather",
            description: "Could not retrieve weather data for your location.",
          });
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Unable to retrieve your location. Please enable location services.');
        setLoading(false);
        toast({
            variant: "destructive",
            title: "Location Error",
            description: "Please enable location services to see weather information.",
        });
      }
    );
  }, [toast]);

  const handleTranslate = async (language: string) => {
    if (!originalSuggestion) return;

    if (language === 'English') {
      setSuggestion(originalSuggestion);
      return;
    }

    setTranslating(true);
    try {
      const translationResult = await getTranslation({
        title: 'Irrigation Suggestion',
        summary: originalSuggestion,
        recommendations: '',
        targetLanguage: language,
      });

      setSuggestion(translationResult.summary);
    } catch (error) {
      console.error('Translation failed', error);
      toast({
        variant: 'destructive',
        title: 'Translation Failed',
        description: 'Could not translate the suggestion.',
      });
    } finally {
      setTranslating(false);
    }
  };

  if (loading) {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
                <Skeleton className="h-40" />
            </div>
            <Skeleton className="h-64" />
            <Skeleton className="h-48" />
        </div>
    );
  }

  if (error || !weatherData) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center space-y-2 text-center h-64">
            <AlertTriangle className="w-12 h-12 text-destructive" />
            <p className="text-destructive font-semibold text-xl">An Error Occurred</p>
            <p className="text-muted-foreground">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{weatherData.currentTemperature}°C</div>
                    <p className="text-xs text-muted-foreground">{weatherData.condition}</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Wind Speed</CardTitle>
                    <Wind className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{weatherData.windSpeed} km/h</div>
                    <p className="text-xs text-muted-foreground">Current wind conditions</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Alerts</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">None</div>
                    <p className="text-xs text-muted-foreground">No active weather alerts</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">7-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                {weatherData.sevenDayForecast.map(day => (
                    <div key={day.day} className="flex flex-col items-center text-center p-2 rounded-lg bg-muted space-y-2">
                        <p className="font-semibold text-sm">{day.day}</p>
                        <WeatherIcon condition={day.condition} className="w-8 h-8 text-primary" />
                        <p className="font-bold text-lg">{day.temperature}°C</p>
                        <p className="text-xs text-muted-foreground">{day.condition}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        {suggestion && (
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <Droplets className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline text-2xl">AI Irrigation Suggestion</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {translating ? (
                        <div className="flex items-center justify-center h-16">
                           <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : (
                     <p className="text-muted-foreground">{suggestion}</p>
                    )}
                </CardContent>
                <CardFooter className="bg-muted/50 p-2 flex items-center justify-end gap-2">
                    <LanguageSelector onTranslate={handleTranslate} disabled={translating} />
                </CardFooter>
            </Card>
        )}
    </div>
  );
}
