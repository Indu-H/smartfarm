import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { farmingGuides } from '@/lib/data';
import CommunityTips from './components/community-tips';
import CustomGuideGenerator from './components/custom-guide-generator';

export default function FarmingGuidesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Visual Farming Guides
        </h1>
        <p className="text-muted-foreground mt-2">
          Step-by-step journeys from seed to harvest, with on-demand AI generation.
        </p>
      </div>

      <Tabs defaultValue="Custom" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="Custom">Custom</TabsTrigger>
          {farmingGuides.map((guide) => (
            <TabsTrigger key={guide.crop} value={guide.crop}>
              {guide.crop}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="Custom" className="mt-6">
            <CustomGuideGenerator />
        </TabsContent>

        {farmingGuides.map((guide) => (
          <TabsContent key={guide.crop} value={guide.crop} className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl md:text-3xl text-primary">
                  {guide.crop} Cultivation Guide
                </CardTitle>
                <CardDescription>{guide.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-12">
                {guide.timeline.map((step, index) => (
                  <div
                    key={step.name}
                    className="grid md:grid-cols-2 gap-6 md:gap-8 items-center"
                  >
                    <div
                      className={`rounded-lg overflow-hidden border-4 border-muted ${
                        index % 2 === 1 ? 'md:order-last' : ''
                      }`}
                    >
                      <Image
                        src={step.image}
                        alt={step.name}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                        data-ai-hint={step.imageHint}
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-headline text-xl lg:text-2xl text-accent">
                        <span className="text-primary font-bold">{`Step ${
                          index + 1
                        }: `}</span>
                        {step.name}
                      </h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
                 <div className="pt-8">
                    <CommunityTips crop={guide.crop} communityTips={guide.communityTips} />
                 </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
