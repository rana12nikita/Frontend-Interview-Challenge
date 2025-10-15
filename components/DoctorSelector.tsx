"use client";

import React from "react";
import { Doctor } from "../types";
import { MOCK_DOCTORS } from "../data/mockData";

interface DoctorSelectorProps {
  selectedDoctorId: string;
  onSelect: (doctorId: string) => void;
}

export const DoctorSelector: React.FC<DoctorSelectorProps> = ({
  selectedDoctorId,
  onSelect,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Select Doctor
      </label>
      <select
        className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        value={selectedDoctorId}
        onChange={(e) => onSelect(e.target.value)}
      >
        {MOCK_DOCTORS.map((doc: Doctor) => (
          <option key={doc.id} value={doc.id}>
            Dr. {doc.name} ({doc.specialty})
          </option>
        ))}
      </select>
    </div>
  );
};
