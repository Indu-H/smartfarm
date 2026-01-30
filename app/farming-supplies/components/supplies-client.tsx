'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Sprout,
  FlaskConical,
  Bug,
  Droplets,
  Wrench,
  Shield,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';

const essentialCategories = [
  {
    name: 'Seeds',
    icon: Sprout,
    description: 'Vegetable, herb, and crop seeds.',
    searchTerm: 'farming seeds',
  },
  {
    name: 'Fertilizers',
    icon: FlaskConical,
    description: 'Organic and synthetic options.',
    searchTerm: 'organic farm fertilizer',
  },
  {
    name: 'Pest & Disease Control',
    icon: Bug,
    description: 'Repellents and treatments.',
    searchTerm: 'farm pest control',
  },
  {
    name: 'Irrigation Equipment',
    icon: Droplets,
    description: 'Hoses, sprinklers, and drip systems.',
    searchTerm: 'farm irrigation system',
  },
  {
    name: 'Farming Tools',
    icon: Wrench,
    description: 'Shovels, hoes, and tillers.',
    searchTerm: 'farming hand tools',
  },
  {
    name: 'Protective Gear',
    icon: Shield,
    description: 'Gloves, boots, and safety glasses.',
    searchTerm: 'farm safety gear',
  },
];

export default function SuppliesClient() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {essentialCategories.map((category) => {
        const amazonSearchUrl = `https://www.amazon.in/s?k=${encodeURIComponent(
          category.searchTerm
        )}`;
        return (
          <Link
            key={category.name}
            href={amazonSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <category.icon className="w-10 h-10 text-primary mb-4" />
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <CardTitle className="font-headline text-xl">
                  {category.name}
                </CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
