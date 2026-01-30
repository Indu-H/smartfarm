import SuppliesClient from './components/supplies-client';

export default function FarmingSuppliesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Farming Supplies
        </h1>
        <p className="text-muted-foreground mt-2">
          Find seeds, tools, fertilizers, and equipment from online retailers. Click a category to search on Amazon.
        </p>
      </div>
      <SuppliesClient />
    </div>
  );
}
