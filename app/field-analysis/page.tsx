import FieldAnalysisClient from './components/field-analysis-client';

export default function FieldAnalysisPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          On-Demand Field Analysis
        </h1>
        <p className="text-muted-foreground mt-2">
          Get instant insights into your field's health by uploading an image.
        </p>
      </div>
      <FieldAnalysisClient />
    </div>
  );
}
