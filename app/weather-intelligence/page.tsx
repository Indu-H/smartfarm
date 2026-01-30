import WeatherClient from './components/weather-client';

export default function WeatherIntelligencePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Weather Intelligence
        </h1>
        <p className="text-muted-foreground mt-2">
          Detailed forecasts and AI-powered suggestions to optimize your farm operations.
        </p>
      </div>
      <WeatherClient />
    </div>
  );
}
