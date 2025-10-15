'use client';

import { useState } from "react";
import { useAppointments } from "../../hooks/useAppointments";
import { MOCK_DOCTORS } from "../../data/mockData";
import type { PopulatedAppointment } from "../../types";

export default function SchedulePage() {
  const [selectedDoctorId, setSelectedDoctorId] = useState(MOCK_DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { appointments, loading, error } = useAppointments({
    doctorId: selectedDoctorId,
    date: selectedDate,
  });

  const hours = Array.from({ length: 24 }, (_, i) => i); // 0:00 - 23:00

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl font-bold mb-4">Doctor Schedule</h1>

      {/* Doctor Selector */}
      <select
        value={selectedDoctorId}
        onChange={(e) => setSelectedDoctorId(e.target.value)}
        className="mb-4 p-2 border rounded"
      >
        {MOCK_DOCTORS.map((doc) => (
          <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
        ))}
      </select>

      {/* Date Selector */}
      <input
        type="date"
        value={selectedDate.toISOString().substring(0, 10)}
        onChange={(e) => setSelectedDate(new Date(e.target.value))}
        className="ml-4 p-2 border rounded"
      />

      {loading && <p className="mt-4">Loading appointments...</p>}
      {error && <p className="mt-4 text-red-500">Error: {error}</p>}

      {/* Scrollable Timeline */}
      <div className="mt-6 border border-gray-300 rounded h-[600px] overflow-y-scroll relative">
        {hours.map((hour) => (
          <div key={hour} className="relative h-16 border-b border-gray-200">
            <div className="absolute left-0 w-16 text-right pr-2 text-gray-500">
              {hour.toString().padStart(2, '0')}:00
            </div>

            {/* Appointments for this hour */}
            {appointments
              .filter((apt) => {
                const start = new Date(apt.startTime);
                const end = new Date(apt.endTime);
                return (
                  (start.getHours() === hour) || // starts this hour
                  (start.getHours() < hour && end.getHours() >= hour) // spans this hour
                );
              })
              .map((apt) => {
                const start = new Date(apt.startTime);
                const end = new Date(apt.endTime);

                const hourStart = new Date(selectedDate);
                hourStart.setHours(hour, 0, 0, 0);

                const hourEnd = new Date(selectedDate);
                hourEnd.setHours(hour + 1, 0, 0, 0);

                // Calculate top & height within this hour block
                const top = Math.max(
                  0,
                  ((start.getTime() - hourStart.getTime()) / 1000 / 60 / 60) * 100
                );
                const height = Math.min(
                  100 - top,
                  ((end.getTime() - start.getTime()) / 1000 / 60 / 60) * 100
                );

                return (
                  <div
                    key={apt.id}
                    className="absolute left-20 right-2 bg-blue-500 text-white p-1 rounded text-sm overflow-hidden"
                    style={{ top: `${top}%`, height: `${height}%` }}
                  >
                    {apt.patient.name} ({apt.type})
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}
