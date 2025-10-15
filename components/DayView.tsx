import React from "react";
import { useAppointments } from "../hooks/useAppointments";
import type { PopulatedAppointment } from "../types";
import { DEFAULT_CALENDAR_CONFIG, APPOINTMENT_TYPE_CONFIG } from "../types";

interface DayViewProps {
  doctorId: string;
  date: Date;
}

export const DayView: React.FC<DayViewProps> = ({ doctorId, date }) => {
  const { appointments, loading, error } = useAppointments({ doctorId, date });

  // Generate time slots based on calendar config
  const slots: { time: string; hour: number; minute: number }[] = [];
  for (let hour = DEFAULT_CALENDAR_CONFIG.startHour; hour < DEFAULT_CALENDAR_CONFIG.endHour; hour++) {
    for (let min = 0; min < 60; min += DEFAULT_CALENDAR_CONFIG.slotDuration) {
      const timeLabel = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
      slots.push({ time: timeLabel, hour, minute: min });
    }
  }

  // Helper: check if an appointment falls within a time slot
  const getAppointmentsForSlot = (slotTime: string): PopulatedAppointment[] => {
    return appointments.filter((apt) => {
      const aptHour = new Date(apt.startTime).getHours();
      const aptMin = new Date(apt.startTime).getMinutes();
      const [slotHour, slotMin] = slotTime.split(":").map(Number);
      return aptHour === slotHour && aptMin === slotMin;
    });
  };

  if (loading) return <p>Loading appointments...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      {slots.map((slot) => {
        const slotAppointments = getAppointmentsForSlot(slot.time);
        return (
          <div key={slot.time} style={{ border: "1px solid #ddd", padding: "4px", minHeight: "40px", position: "relative" }}>
            <span style={{ fontSize: "12px", color: "#555" }}>{slot.time}</span>
            {slotAppointments.map((apt) => (
              <div
                key={apt.id}
                style={{
                  position: "absolute",
                  left: "60px",
                  top: 0,
                  backgroundColor: APPOINTMENT_TYPE_CONFIG[apt.type].color,
                  color: "#fff",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  minWidth: "120px",
                }}
              >
                {apt.patient.name} - {APPOINTMENT_TYPE_CONFIG[apt.type].label}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};
