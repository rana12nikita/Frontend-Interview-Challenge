import React, { useState } from "react";
import { DayView } from "./DayView";
import { DEFAULT_CALENDAR_CONFIG } from "../types";

interface WeekViewProps {
  doctorId: string;
  startDate?: Date; // Optional, defaults to current week Monday
}

export const WeekView: React.FC<WeekViewProps> = ({ doctorId, startDate }) => {
  // Determine Monday of the week
  const getMonday = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is Sunday
    return new Date(d.setDate(diff));
  };

  const monday = startDate ? getMonday(startDate) : getMonday(new Date());
  const [currentWeekStart] = useState(monday);

  // Generate 7 days for the week
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart);
    date.setDate(currentWeekStart.getDate() + i);
    return date;
  });

  return (
    <div style={{ display: "flex", gap: "8px", overflowX: "auto" }}>
      {weekDays.map((day) => (
        <div key={day.toISOString()} style={{ minWidth: "200px", border: "1px solid #ccc", borderRadius: "4px", padding: "4px" }}>
          <div style={{ textAlign: "center", fontWeight: "bold", marginBottom: "4px" }}>
            {day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
          </div>
          <DayView doctorId={doctorId} date={day} />
        </div>
      ))}
    </div>
  );
};
