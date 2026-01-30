'use server';

/**
 * @fileOverview A weather data and irrigation suggestion AI agent.
 *
 * - aiGetWeather - A function that fetches weather data and provides irrigation suggestions.
 * - AiGetWeatherInput - The input type for the aiGetWeather function (latitude and longitude).
 * - AiGetWeatherOutput - The return type for the aiGetWeather function (weather data and irrigation advice).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGetWeatherInputSchema = z.object({
  latitude: z.number().describe('The latitude of the location.'),
  longitude: z.number().describe('The longitude of the location.'),
});
export type AiGetWeatherInput = z.infer<typeof AiGetWeatherInputSchema>;

const WeatherDataSchema = z.object({
  currentTemperature: z.number().describe('The current temperature in Celsius.'),
  condition: z.string().describe('The current weather condition (e.g., sunny, cloudy, rainy).'),
  windSpeed: z.number().describe('The current wind speed in km/h.'),
  sevenDayForecast: z.array(
    z.object({
      day: z.string().describe('The day of the week.'),
      condition: z.string().describe('The weather condition for the day.'),
      temperature: z.number().describe('The average temperature for the day in Celsius.'),
    })
  ).describe('A 7-day weather forecast.'),
});

const AiGetWeatherOutputSchema = z.object({
  weatherData: WeatherDataSchema.describe('The current weather data and 7-day forecast.'),
  irrigationSuggestion: z.string().describe('AI-powered irrigation suggestion based on the weather forecast.'),
});
export type AiGetWeatherOutput = z.infer<typeof AiGetWeatherOutputSchema>;

export async function aiGetWeather(input: AiGetWeatherInput): Promise<AiGetWeatherOutput> {
  return aiGetWeatherFlow(input);
}

const weatherPrompt = ai.definePrompt({
  name: 'weatherPrompt',
  input: {schema: AiGetWeatherInputSchema},
  output: {schema: AiGetWeatherOutputSchema},
  prompt: `You are an AI assistant providing weather information and irrigation advice to farmers.

  Provide the current weather data and a 7-day forecast for the given location (latitude: {{{latitude}}}, longitude: {{{longitude}}}).

  Based on the weather forecast, provide a concise irrigation suggestion to optimize water usage and improve crop yield.

  Format the response as follows:
  {
    "weatherData": {
      "currentTemperature": "temperature in Celsius",
      "condition": "current weather condition",
      "windSpeed": "wind speed in km/h",
      "sevenDayForecast": [
        {
          "day": "day of the week",
          "condition": "weather condition for the day",
          "temperature": "average temperature for the day in Celsius"
        },
        ...
      ]
    },
    "irrigationSuggestion": "AI-powered irrigation suggestion"
  }`,
});

const aiGetWeatherFlow = ai.defineFlow(
  {
    name: 'aiGetWeatherFlow',
    inputSchema: AiGetWeatherInputSchema,
    outputSchema: AiGetWeatherOutputSchema,
  },
  async input => {
    const {output} = await weatherPrompt(input);
    return output!;
  }
);
