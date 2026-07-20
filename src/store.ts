import { useState, useEffect } from 'react';
import { Patient, Appointment } from './types';

const INITIAL_PATIENTS: Patient[] = [
  { id: '1', name: 'Ana Silva', phone: '(32) 99999-1111', email: 'ana@email.com', paymentStatus: 'PAID', createdAt: new Date().toISOString() },
  { id: '2', name: 'Carlos Santos', phone: '(32) 98888-2222', email: 'carlos@email.com', paymentStatus: 'OVERDUE', createdAt: new Date().toISOString() },
  { id: '3', name: 'Mariana Costa', phone: '(32) 97777-3333', email: 'mariana@email.com', paymentStatus: 'PENDING', createdAt: new Date().toISOString() },
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: '1', date: new Date().toISOString().split('T')[0], time: '09:00', patientId: '1', service: 'Consulta Clínica', status: 'BOOKED', waitlist: [] },
  { id: '2', date: new Date().toISOString().split('T')[0], time: '10:00', patientId: null, service: 'Avaliação Estética', status: 'AVAILABLE', waitlist: ['2', '3'] },
  { id: '3', date: new Date().toISOString().split('T')[0], time: '11:00', patientId: '3', service: 'Limpeza Odontológica', status: 'BOOKED', waitlist: [] },
];

export function useClinicStore() {
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('@clinic:patients');
    return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('@clinic:appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  useEffect(() => {
    localStorage.setItem('@clinic:patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('@clinic:appointments', JSON.stringify(appointments));
  }, [appointments]);

  const addPatient = (patient: Omit<Patient, 'id' | 'createdAt'>): Patient => {
    const newPatient: Patient = {
      ...patient,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setPatients((prev) => [...prev, newPatient]);
    return newPatient;
  };

  const updatePatientPayment = (id: string, status: Patient['paymentStatus']) => {
    setPatients((prev) => prev.map((p) => p.id === id ? { ...p, paymentStatus: status } : p));
  };

  const deletePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  const addAppointment = (appointment: Omit<Appointment, 'id' | 'status' | 'waitlist'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: crypto.randomUUID(),
      status: appointment.patientId ? 'BOOKED' : 'AVAILABLE',
      waitlist: [],
    };
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const bookAppointment = (appointmentId: string, patientId: string) => {
    setAppointments((prev) => prev.map((a) => {
      if (a.id === appointmentId) {
        return { ...a, patientId, status: 'BOOKED', waitlist: a.waitlist.filter(id => id !== patientId) };
      }
      return a;
    }));
  };

  const cancelAppointment = (appointmentId: string) => {
    setAppointments((prev) => prev.map((a) => {
      if (a.id === appointmentId) {
        return { ...a, patientId: null, status: 'AVAILABLE' };
      }
      return a;
    }));
  };

  const updateAppointmentStatus = (appointmentId: string, status: Appointment['status']) => {
    setAppointments((prev) => prev.map((a) => {
      if (a.id === appointmentId) {
        return { ...a, status };
      }
      return a;
    }));
  };

  const addToWaitlist = (appointmentId: string, patientId: string) => {
    setAppointments((prev) => prev.map((a) => {
      if (a.id === appointmentId && !a.waitlist.includes(patientId)) {
        return { ...a, waitlist: [...a.waitlist, patientId] };
      }
      return a;
    }));
  };

  return {
    patients,
    appointments,
    addPatient,
    updatePatientPayment,
    deletePatient,
    addAppointment,
    bookAppointment,
    cancelAppointment,
    updateAppointmentStatus,
    addToWaitlist
  };
}
