/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useClinicStore } from './store';
import { ViewState, Patient, ClinicType } from './types';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PatientList } from './components/PatientList';
import { Schedule } from './components/Schedule';
import { LandingPage } from './components/LandingPage';
import { BookingFlow } from './components/BookingFlow';

export default function App() {
  const [activeView, setActiveView] = useState<ViewState>('LANDING');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [clinicType, setClinicType] = useState<ClinicType>('MEDICAL');
  
  const {
    patients, appointments, 
    addPatient, updatePatientPayment, deletePatient,
    bookAppointment, cancelAppointment, addToWaitlist, updateAppointmentStatus
  } = useClinicStore();

  const handleBooking = (patientData: Omit<Patient, 'id' | 'createdAt'>, appointmentId: string) => {
    let patientId = patients.find(p => p.email === patientData.email)?.id;
    if (!patientId) {
      const newPatient = addPatient(patientData);
      patientId = newPatient.id;
    }
    bookAppointment(appointmentId, patientId);
  };

  const handleConfirmPresence = (appointmentId: string) => {
    updateAppointmentStatus(appointmentId, 'CONFIRMED');
  };

  const renderDemoSwitcher = () => (
    <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-center gap-6 text-sm z-50 relative">
      <span className="text-slate-400 font-medium">Modo de Demonstração:</span>
      <div className="flex gap-2">
        <button 
          onClick={() => setClinicType('MEDICAL')} 
          className={`px-3 py-1 rounded-full transition-colors font-medium ${clinicType === 'MEDICAL' ? 'bg-sky-500 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
        >
          Clínica Médica
        </button>
        <button 
          onClick={() => setClinicType('DENTAL')} 
          className={`px-3 py-1 rounded-full transition-colors font-medium ${clinicType === 'DENTAL' ? 'bg-sky-500 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
        >
          Odontologia
        </button>
        <button 
          onClick={() => setClinicType('AESTHETICS')} 
          className={`px-3 py-1 rounded-full transition-colors font-medium ${clinicType === 'AESTHETICS' ? 'bg-sky-500 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
        >
          Estética
        </button>
      </div>
    </div>
  );

  if (activeView === 'LANDING') {
    return (
      <div className="flex flex-col h-screen overflow-y-auto">
        {renderDemoSwitcher()}
        <LandingPage onNavigate={setActiveView} clinicType={clinicType} />
      </div>
    );
  }

  if (activeView === 'BOOKING') {
    const availableAppointments = appointments.filter(a => a.status === 'AVAILABLE');
    return (
      <div className="flex flex-col h-screen overflow-y-auto">
        {renderDemoSwitcher()}
        <BookingFlow 
          availableAppointments={availableAppointments}
          onBook={handleBooking}
          onConfirmPresence={handleConfirmPresence}
          onNavigate={setActiveView}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {renderDemoSwitcher()}
      <div className="flex flex-1 overflow-hidden bg-slate-50 font-sans text-slate-900">
        <Sidebar activeView={activeView} onChangeView={setActiveView} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-8">
            {activeView === 'ADMIN_DASHBOARD' && (
              <Dashboard patients={patients} appointments={appointments} />
            )}
            
            {activeView === 'ADMIN_PATIENTS' && (
              <PatientList 
                patients={patients} 
                onAddPatient={addPatient}
                onUpdatePayment={updatePatientPayment}
                onDeletePatient={deletePatient}
                onViewDetails={(id) => { setSelectedPatientId(id); setActiveView('ADMIN_PATIENT_DETAILS'); }}
              />
            )}

            {activeView === 'ADMIN_PATIENT_DETAILS' && selectedPatientId && (
              <PatientDetails 
                patient={patients.find(p => p.id === selectedPatientId)!}
                appointments={appointments.filter(a => a.patientId === selectedPatientId)}
                onBack={() => setActiveView('ADMIN_PATIENTS')}
              />
            )}
            
            {activeView === 'ADMIN_SCHEDULE' && (
              <Schedule 
                appointments={appointments}
                patients={patients}
                onBookAppointment={bookAppointment}
                onCancelAppointment={cancelAppointment}
                onAddToWaitlist={addToWaitlist}
                onUpdateStatus={updateAppointmentStatus}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function PatientDetails({ patient, appointments, onBack }: { patient: Patient, appointments: import('./types').Appointment[], onBack: () => void }) {
  return (
    <div className="space-y-6">
      <button onClick={onBack} className="text-sm font-medium text-slate-500 hover:text-slate-900 flex items-center gap-2">
        &larr; Voltar para Pacientes
      </button>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-900">{patient.name}</h1>
        <p className="text-slate-500 mt-1">{patient.email} • {patient.phone}</p>
        
        <h2 className="text-lg font-semibold text-slate-900 mt-8 mb-4">Histórico de Consultas</h2>
        <div className="space-y-3">
          {appointments.length === 0 ? (
            <p className="text-slate-500 text-sm">Nenhuma consulta registrada.</p>
          ) : (
            appointments.map(apt => (
              <div key={apt.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-medium text-slate-900">{apt.service}</p>
                  <p className="text-sm text-slate-500">{new Date(apt.date).toLocaleDateString()} às {apt.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${apt.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : apt.status === 'NO_SHOW' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'}`}>
                  {apt.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
