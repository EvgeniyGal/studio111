'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { CalendarDays } from 'lucide-react';
import type { DateRange } from "react-day-picker"

interface AppointmentCalendarProps {
    appointments: DateRange | undefined;
    setAppointments: (date: DateRange | undefined) => void;
}

export default function AppointmentCalendar({ appointments, setAppointments }: AppointmentCalendarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-accent" />
            <span>Appointment Calendar</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          mode="range"
          selected={appointments}
          onSelect={setAppointments}
          className="rounded-md border"
        />
      </CardContent>
    </Card>
  );
}
