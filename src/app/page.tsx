'use client';

import { useState } from 'react';
import type { DateRange } from "react-day-picker"
import { addDays } from "date-fns"

import Header from '@/components/layout/Header';
import Dashboard from '@/components/Dashboard';
import DataEntry from '@/components/DataEntry';
import DataHistory from '@/components/DataHistory';
import Forecast from '@/components/Forecast';
import AppointmentCalendar from '@/components/AppointmentCalendar';

export default function Home() {
  const [revenue, setRevenue] = useState<number[]>([5230, 5890, 6340, 6100, 6800, 7150, 7500]);
  const [expenses, setExpenses] = useState<number[]>([3100, 3400, 3200, 3800, 3700, 4100, 4050]);
  
  const today = new Date();
  const [appointments, setAppointments] = useState<DateRange | undefined>({
    from: today,
    to: addDays(today, 4),
  });

  const handleAddRevenue = (amount: number) => {
    setRevenue(prev => [...prev, amount]);
  };

  const handleAddExpense = (amount: number) => {
    setExpenses(prev => [...prev, amount]);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3">
            <Dashboard revenue={revenue} expenses={expenses} />
          </div>
          
          <div className="lg:col-span-1 space-y-6">
            <DataEntry onAddRevenue={handleAddRevenue} onAddExpense={handleAddExpense} />
            <Forecast revenue={revenue} expenses={expenses} />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <AppointmentCalendar appointments={appointments} setAppointments={setAppointments} />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <DataHistory revenue={revenue} expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}
