import type {
  AiGetWeatherOutput,
  AiCropRecommendationOutput,
  AnalyzeFieldImageOutput,
  SummarizePostCommentsOutput,
  SummarizeCommunityTipsOutput,
  AiTranslateTextOutput,
  AiMarketIntelligenceOutput,
  AiGenerateGuideOutput,
} from '@/app/actions';

export type WeatherData = AiGetWeatherOutput['weatherData'];
export type IrrigationSuggestion = AiGetWeatherOutput['irrigationSuggestion'];

export type CropRecommendation =
  AiCropRecommendationOutput['cropRecommendations'][0];

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

export type FieldAnalysisReport = AnalyzeFieldImageOutput;

export type CommunityPostComment = {
  author: string;
  avatar: string;
  comment: string;
};

export type CommunityPost = {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  image?: string;
  imageHint?: string;
  comments: CommunityPostComment[];
};

export type PostSummary = SummarizePostCommentsOutput;

export type CultivationStep = {
  name: string;
  description: string;
  image: string;
  imageHint: string;
};

export type FarmingGuide = {
  crop: string;
  description: string;
  timeline: CultivationStep[];
  communityTips: string[];
};

export type CommunityTipsSummary = SummarizeCommunityTipsOutput;

export type TranslationOutput = AiTranslateTextOutput;

export type MarketIntelligenceReport = AiMarketIntelligenceOutput;

export type AIGeneratedGuide = AiGenerateGuideOutput;
