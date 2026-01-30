'use server';

import {
  aiCropRecommendation,
  AiCropRecommendationInput,
  AiCropRecommendationOutput,
} from '@/ai/flows/ai-crop-recommendation';
import {
  aiFarmAssistant,
  AiFarmAssistantInput,
  AiFarmAssistantOutput,
} from '@/ai/flows/ai-farm-assistant';
import {
  analyzeFieldImage,
  AnalyzeFieldImageInput,
  AnalyzeFieldImageOutput,
} from '@/ai/flows/ai-analyze-field-image';
import {
  summarizePostComments,
  SummarizePostCommentsInput,
  SummarizePostCommentsOutput,
} from '@/ai/flows/summarize-post-comments';
import {
  aiGetWeather,
  AiGetWeatherInput,
  AiGetWeatherOutput,
} from '@/ai/flows/ai-get-weather';
import {
  summarizeCommunityTips,
  SummarizeCommunityTipsInput,
  SummarizeCommunityTipsOutput,
} from '@/ai/flows/summarize-community-tips';
import {
  aiTranslateText,
  AiTranslateTextInput,
  AiTranslateTextOutput,
} from '@/ai/flows/ai-translate-text';
import {
    aiMarketIntelligence,
    AiMarketIntelligenceInput,
    AiMarketIntelligenceOutput,
} from '@/ai/flows/ai-market-intelligence';
import {
  aiGenerateGuide,
  AiGenerateGuideInput,
  AiGenerateGuideOutput,
} from '@/ai/flows/ai-generate-guide';
import { getUnsplashImage } from '@/lib/unsplash';

export {
  type AiGetWeatherOutput,
  type AiCropRecommendationOutput,
  type AnalyzeFieldImageOutput,
  type SummarizePostCommentsOutput,
  type SummarizeCommunityTipsOutput,
  type AiTranslateTextOutput,
  type AiMarketIntelligenceOutput,
  type AiGenerateGuideOutput,
};

export async function getCropRecommendations(
  input: AiCropRecommendationInput
): Promise<AiCropRecommendationOutput> {
  return await aiCropRecommendation(input);
}

export async function getFarmAssistantResponse(
  input: AiFarmAssistantInput
): Promise<AiFarmAssistantOutput> {
  return await aiFarmAssistant(input);
}

export async function getFieldAnalysis(
  input: AnalyzeFieldImageInput
): Promise<AnalyzeFieldImageOutput> {
  return await analyzeFieldImage(input);
}

export async function getPostSummary(
  input: SummarizePostCommentsInput
): Promise<SummarizePostCommentsOutput> {
  return await summarizePostComments(input);
}

export async function getWeather(
  input: AiGetWeatherInput
): Promise<AiGetWeatherOutput> {
  return await aiGetWeather(input);
}

export async function getCommunityTipsSummary(
  input: SummarizeCommunityTipsInput
): Promise<SummarizeCommunityTipsOutput> {
  return await summarizeCommunityTips(input);
}

export async function getTranslation(
  input: AiTranslateTextInput
): Promise<AiTranslateTextOutput> {
  return await aiTranslateText(input);
}

export async function getMarketIntelligence(
    input: AiMarketIntelligenceInput
): Promise<AiMarketIntelligenceOutput> {
    return await aiMarketIntelligence(input);
}

export async function getAiGuide(input: AiGenerateGuideInput) {
    const guide = await aiGenerateGuide(input);

    const timelineWithImages = await Promise.all(
        guide.timeline.map(async (step) => {
            const imageUrl = await getUnsplashImage(step.imageHint);
            return { ...step, image: imageUrl };
        })
    );

    return { ...guide, timeline: timelineWithImages };
}
