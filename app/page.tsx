"use client";

import React from "react";
import { ScheduleView } from "../components/ScheduleView";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <ScheduleView />
    </main>
  );
}
