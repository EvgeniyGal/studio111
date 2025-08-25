'use server';

/**
 * @fileOverview A financial forecasting AI agent.
 *
 * - generateFinancialForecast - A function that handles the financial forecast generation process.
 * - GenerateFinancialForecastInput - The input type for the generateFinancialForecast function.
 * - GenerateFinancialForecastOutput - The return type for the generateFinancialForecast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFinancialForecastInputSchema = z.object({
  revenue: z
    .array(z.number())
    .describe('An array of historical revenue data points.'),
  expenses: z
    .array(z.number())
    .describe('An array of historical expense data points.'),
  forecastHorizon: z
    .number()
    .describe('The number of months to forecast into the future.'),
});
export type GenerateFinancialForecastInput = z.infer<
  typeof GenerateFinancialForecastInputSchema
>;

const GenerateFinancialForecastOutputSchema = z.object({
  forecast: z
    .array(z.number())
    .describe('An array of projected future income data points.'),
  summary: z
    .string()
    .describe('A summary of the financial forecast, including key trends and insights.'),
});
export type GenerateFinancialForecastOutput = z.infer<
  typeof GenerateFinancialForecastOutputSchema
>;

export async function generateFinancialForecast(
  input: GenerateFinancialForecastInput
): Promise<GenerateFinancialForecastOutput> {
  return generateFinancialForecastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFinancialForecastPrompt',
  input: {schema: GenerateFinancialForecastInputSchema},
  output: {schema: GenerateFinancialForecastOutputSchema},
  prompt: `You are a financial analyst specializing in forecasting future income for small businesses.

  Based on the provided historical revenue and expense data, you will project future income for the next {{forecastHorizon}} months.

  Revenue: {{revenue}}
  Expenses: {{expenses}}
  Forecast Horizon: {{forecastHorizon}} months

  Provide a detailed summary of the forecast, including key trends, insights, and any potential risks or opportunities.
  The forecast should be realistic and based on sound financial principles.

  Output the forecast as an array of numbers, representing the projected income for each month.
  The summary should be concise and easy to understand for a business owner with limited financial expertise.
  `,
});

const generateFinancialForecastFlow = ai.defineFlow(
  {
    name: 'generateFinancialForecastFlow',
    inputSchema: GenerateFinancialForecastInputSchema,
    outputSchema: GenerateFinancialForecastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
