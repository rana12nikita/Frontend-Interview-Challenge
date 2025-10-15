import type { Appointment, Doctor, Patient, PopulatedAppointment } from "../types";
import { MOCK_APPOINTMENTS, MOCK_DOCTORS, MOCK_PATIENTS } from "../data/mockData";

/**
 * Helper functions to get doctor/patient by ID
 */
export function getDoctorById(doctorId: string): Doctor | undefined {
  return MOCK_DOCTORS.find((doc) => doc.id === doctorId);
}

export function getPatientById(patientId: string): Patient | undefined {
  return MOCK_PATIENTS.find((p) => p.id === patientId);
}

/**
 * Service class to handle appointment fetching & population
 */
export class AppointmentService {
  // Get appointments for a specific doctor
  getAppointmentsByDoctor(doctorId: string): Appointment[] {
    return MOCK_APPOINTMENTS.filter((appt) => appt.doctorId === doctorId);
  }

  // Get appointments with doctor & patient populated
  getPopulatedAppointmentsByDoctor(doctorId: string): PopulatedAppointment[] {
    return this.getAppointmentsByDoctor(doctorId)
      .map((appt) => {
        const doctor = getDoctorById(appt.doctorId);
        const patient = getPatientById(appt.patientId);
        if (!doctor || !patient) return null; // skip invalid
        return {
          ...appt,
          doctor,
          patient,
        } as PopulatedAppointment;
      })
      .filter(Boolean) as PopulatedAppointment[];
  }

  // Get appointments by doctor within a date range
  getAppointmentsByDoctorAndDateRange(
    doctorId: string,
    startDate: Date,
    endDate: Date
  ): Appointment[] {
    return this.getAppointmentsByDoctor(doctorId).filter((appt) => {
      const apptStart = new Date(appt.startTime);
      const apptEnd = new Date(appt.endTime);
      return apptStart >= startDate && apptEnd <= endDate;
    });
  }
}
