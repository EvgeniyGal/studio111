'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

interface DataEntryProps {
  onAddRevenue: (amount: number) => void;
  onAddExpense: (amount: number) => void;
}

const formSchema = z.object({
  amount: z.coerce.number().positive("Amount must be a positive number."),
});

type FormValues = z.infer<typeof formSchema>;

export default function DataEntry({ onAddRevenue, onAddExpense }: DataEntryProps) {
  const revenueForm = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { amount: 0 },
  });

  const expenseForm = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { amount: 0 },
  });

  const handleRevenueSubmit = (values: FormValues) => {
    onAddRevenue(values.amount);
    revenueForm.reset();
  };

  const handleExpenseSubmit = (values: FormValues) => {
    onAddExpense(values.amount);
    expenseForm.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Entry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Form {...revenueForm}>
          <form onSubmit={revenueForm.handleSubmit(handleRevenueSubmit)} className="space-y-4">
            <FormField
              control={revenueForm.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Revenue</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter revenue amount" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Add Revenue</Button>
          </form>
        </Form>
        <Form {...expenseForm}>
          <form onSubmit={expenseForm.handleSubmit(handleExpenseSubmit)} className="space-y-4">
            <FormField
              control={expenseForm.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Expense</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter expense amount" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" variant="secondary" className="w-full">Add Expense</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
