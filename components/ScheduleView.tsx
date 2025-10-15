import React, { useState } from "react";
import { MOCK_DOCTORS } from "../data/mockData";
import { WeekView } from "./WeekView";

export const ScheduleView: React.FC = () => {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(MOCK_DOCTORS[0].id);

  return (
    <div style={{ padding: "16px" }}>
      <h2>Hospital Appointment Scheduler</h2>

      {/* Doctor Selector */}
      <div style={{ margin: "16px 0" }}>
        <label htmlFor="doctor-select" style={{ marginRight: "8px", fontWeight: "bold" }}>
          Select Doctor:
        </label>
        <select
          id="doctor-select"
          value={selectedDoctorId}
          onChange={(e) => setSelectedDoctorId(e.target.value)}
          style={{ padding: "4px 8px", borderRadius: "4px" }}
        >
          {MOCK_DOCTORS.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.name} ({doc.specialty})
            </option>
          ))}
        </select>
      </div>

      {/* Week View */}
      <WeekView doctorId={selectedDoctorId} />
    </div>
  );
};
