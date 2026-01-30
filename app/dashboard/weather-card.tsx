'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getWeather } from '@/app/actions';
import type { WeatherData } from '@/lib/types';
import { Thermometer, Wind, Cloud, AlertTriangle, Sun, CloudRain, Cloudy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
    return <Cloud className={className} />;
};


export default function WeatherCard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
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
          const weatherData = await getWeather({ latitude, longitude });
          setWeather(weatherData.weatherData);
          setLoading(false);
        } catch (e) {
          console.error(e);
          setError('Failed to fetch weather data.');
          setLoading(false);
          toast({
            variant: "destructive",
            title: "Error fetching weather",
            description: "Could not retrieve weather data for your location.",
          });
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

  if (loading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Current Weather</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-6 w-1/2" />
            </CardContent>
        </Card>
    );
  }

  if (error || !weather) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Current Weather</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-2 text-center h-48">
            <AlertTriangle className="w-10 h-10 text-destructive" />
            <p className="text-destructive font-semibold">Error</p>
            <p className="text-sm text-muted-foreground">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Current Weather</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Thermometer className="w-6 h-6 text-primary" />
              <span className="text-4xl font-bold">{weather.currentTemperature}°C</span>
            </div>
            <p className="text-muted-foreground">{weather.condition}</p>
          </div>
          <WeatherIcon condition={weather.condition} className="w-16 h-16 text-accent" />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Wind className="w-5 h-5" />
          <span>Wind: {weather.windSpeed} km/h</span>
        </div>
      </CardContent>
    </Card>
  );
}
