import { useState, useEffect } from "react";
import type { PopulatedAppointment } from "../types";
import { AppointmentService } from "../services/appointmentService";

interface UseAppointmentsParams {
  doctorId: string;
  date: Date;
}

interface UseAppointmentsReturn {
  appointments: PopulatedAppointment[];
  loading: boolean;
  error: string | null;
}

export function useAppointments({ doctorId, date }: UseAppointmentsParams): UseAppointmentsReturn {
  const [appointments, setAppointments] = useState<PopulatedAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLoading(true);
      const service = new AppointmentService();
      const allAppointments = service.getPopulatedAppointmentsByDoctor(doctorId);

      // Filter by the selected day
      const filteredAppointments = allAppointments.filter((appt) => {
        const apptDate = new Date(appt.startTime);
        return apptDate.toDateString() === date.toDateString();
      });

      setAppointments(filteredAppointments);
      setLoading(false);
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }, [doctorId, date]);

  return { appointments, loading, error };
}
