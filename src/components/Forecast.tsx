'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { generateFinancialForecast, GenerateFinancialForecastOutput } from '@/ai/flows/generate-financial-forecast';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { BrainCircuit } from 'lucide-react';

interface ForecastProps {
  revenue: number[];
  expenses: number[];
}

const forecastFormSchema = z.object({
  forecastHorizon: z.coerce
    .number()
    .int()
    .min(1, "Horizon must be at least 1 month.")
    .max(24, "Horizon cannot exceed 24 months."),
});

type ForecastFormValues = z.infer<typeof forecastFormSchema>;

export default function Forecast({ revenue, expenses }: ForecastProps) {
  const [forecast, setForecast] = useState<GenerateFinancialForecastOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<ForecastFormValues>({
    resolver: zodResolver(forecastFormSchema),
    defaultValues: { forecastHorizon: 12 },
  });

  const handleForecastSubmit = async (values: ForecastFormValues) => {
    setIsLoading(true);
    setForecast(null);
    try {
      const result = await generateFinancialForecast({
        revenue,
        expenses,
        forecastHorizon: values.forecastHorizon,
      });
      setForecast(result);
    } catch (error) {
      console.error('Forecast generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate financial forecast. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const chartData = forecast?.forecast.map((f, i) => ({
    month: `Future Month ${i + 1}`,
    income: f,
  }));
  
  const chartConfig = {
    income: {
      label: "Projected Income",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-accent" />
          <span>AI-Powered Forecasting</span>
        </CardTitle>
        <CardDescription>Project future income based on historical data.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleForecastSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="forecastHorizon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Forecast Horizon (Months)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Generating Forecast...' : 'Generate Forecast'}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {isLoading && (
        <CardContent className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-[200px] w-full mt-4" />
        </CardContent>
      )}
      {forecast && (
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Forecast Summary</h3>
            <p className="text-sm text-muted-foreground">{forecast.summary}</p>
          </div>
          {chartData && (
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <LineChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} tickMargin={10} fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip content={<ChartTooltipContent indicator="dot" />} />
                <Line type="monotone" dataKey="income" stroke="var(--color-income)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          )}
        </CardContent>
      )}
    </Card>
  );
}
