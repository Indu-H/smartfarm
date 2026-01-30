import CropRecommendationClient from './components/crop-recommendation-client';

export default function CropRecommendationsPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          AI Crop Recommendations
        </h1>
        <p className="text-muted-foreground mt-2">
          Discover the best crops for your farm based on location, soil, and weather.
        </p>
      </div>
      <CropRecommendationClient />
    </div>
  );
}
