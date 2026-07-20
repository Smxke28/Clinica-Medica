export type PaymentStatus = 'PAID' | 'PENDING' | 'OVERDUE';
export type AppointmentStatus = 'AVAILABLE' | 'BOOKED' | 'CONFIRMED' | 'COMPLETED' | 'NO_SHOW';
export type ClinicType = 'MEDICAL' | 'DENTAL' | 'AESTHETICS';

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
}

export interface Appointment {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  patientId: string | null;
  service: string;
  status: AppointmentStatus;
  waitlist: string[]; // Array of Patient IDs
}

export type ViewState = 'LANDING' | 'BOOKING' | 'ADMIN_DASHBOARD' | 'ADMIN_SCHEDULE' | 'ADMIN_PATIENTS' | 'ADMIN_PATIENT_DETAILS';
