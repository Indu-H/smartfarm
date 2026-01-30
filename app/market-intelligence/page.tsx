import MarketIntelligenceClient from './components/market-client';

export default function MarketIntelligencePage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Market Intelligence
        </h1>
        <p className="text-muted-foreground mt-2">
          Get real-time market data and AI-powered selling advice for your crops.
        </p>
      </div>
      <MarketIntelligenceClient />
    </div>
  );
}
