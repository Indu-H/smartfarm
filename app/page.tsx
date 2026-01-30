import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Sprout,
  Bot,
  Scan,
  Users,
  CloudSun,
  BookOpen,
  ArrowRight,
  Milestone,
  ShoppingBasket,
  ShoppingCart,
} from 'lucide-react';
import WeatherCard from './dashboard/weather-card';

const quickActions = [
  {
    title: 'AI Recommendations',
    description: 'Get crop suggestions.',
    icon: Sprout,
    href: '/crop-recommendations',
  },
  {
    title: 'AI Farm Assistant',
    description: 'Chat with your AI helper.',
    icon: Bot,
    href: '/farm-assistant',
  },
  {
    title: 'Field Analysis',
    description: 'Analyze field images.',
    icon: Scan,
    href: '/field-analysis',
  },
  {
    title: 'Market Intelligence',
    description: 'Check crop market prices.',
    icon: ShoppingBasket,
    href: '/market-intelligence',
  },
  {
    title: 'Farming Supplies',
    description: 'Find seeds and tools.',
    icon: ShoppingCart,
    href: '/farming-supplies',
  },
  {
    title: 'Community & Guides',
    description: 'Connect and learn.',
    icon: Users,
    href: '/community-hub',
  },
];

const farmingJourney = [
  {
    step: 1,
    title: 'Plan Your Season',
    description: 'Use AI Crop Recommendations to choose the best crops for your land.',
    action: '/crop-recommendations',
  },
  {
    step: 2,
    title: 'Check the Market',
    description: 'Use Market Intelligence to see which crops are in high demand.',
    action: '/market-intelligence',
  },
  {
    step: 3,
    title: 'Find Supplies',
    description: 'Search for seeds, tools, and fertilizer for your chosen crops.',
    action: '/farming-supplies',
  },
  {
    step: 4,
    title: 'Analyze Your Field',
    description: 'Upload images for on-demand analysis of plant health and water stress.',
    action: '/field-analysis',
  },
  {
    step: 5,
    title: 'Stay Informed',
    description: 'Check Weather Intelligence for forecasts and irrigation suggestions.',
    action: '/weather-intelligence',
  },
  {
    step: 6,
    title: 'Ask an Expert',
    description: 'Get instant answers to your farming questions from the AI Farm Assistant.',
    action: '/farm-assistant',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Welcome to CropWise AI
        </h1>
        <p className="text-muted-foreground mt-2">
          Your all-in-one platform for intelligent farming.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <WeatherCard />
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Button key={action.title} variant="outline" className="h-24 w-full flex-col justify-center gap-2 text-center p-2" asChild>
                <Link href={action.href}>
                  <action.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-semibold">{action.title}</span>
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Farming Journey</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative pl-6">
            <div className="absolute left-[35px] top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
            {farmingJourney.map((item, index) => (
              <div key={item.step} className="relative flex items-start gap-6 pb-8">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                     <Milestone className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-lg">{item.title}</h3>
                  <p className="text-muted-foreground mt-1">{item.description}</p>
                   <Button variant="link" asChild className="px-0 mt-2">
                     <Link href={item.action}>
                       Get Started <ArrowRight className="ml-2 h-4 w-4" />
                     </Link>
                   </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
