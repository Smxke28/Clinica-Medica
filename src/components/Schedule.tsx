import React, { useState } from 'react';
import { Appointment, Patient } from '../types';
import { Clock, Users, UserPlus, X } from 'lucide-react';

interface ScheduleProps {
  appointments: Appointment[];
  patients: Patient[];
  onBookAppointment: (appointmentId: string, patientId: string) => void;
  onCancelAppointment: (appointmentId: string) => void;
  onAddToWaitlist: (appointmentId: string, patientId: string) => void;
}

export function Schedule({ appointments, patients, onBookAppointment, onCancelAppointment, onAddToWaitlist }: ScheduleProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const dailyAppointments = appointments.filter(a => a.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Agenda</h1>
          <p className="text-slate-500 mt-2">Controle de horários, vagas e lista de espera.</p>
        </div>
        <div className="flex items-center gap-2">
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium text-slate-700 bg-white"
          />
        </div>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="space-y-4">
          {dailyAppointments.map((apt) => {
            const bookedPatient = patients.find(p => p.id === apt.patientId);
            const waitlistPatients = apt.waitlist.map(id => patients.find(p => p.id === id)).filter(Boolean) as Patient[];
            
            return (
              <div key={apt.id} className={`p-5 rounded-2xl border ${apt.status === 'AVAILABLE' ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 bg-slate-50'} transition-all`}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  
                  {/* Info */}
                  <div className="flex items-start gap-4">
                    <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2 font-semibold text-sky-700 shrink-0">
                      <Clock className="w-4 h-4 text-sky-500" />
                      {apt.time}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">{apt.service}</h3>
                      
                      {apt.status === 'BOOKED' && bookedPatient ? (
                        <div className="mt-1 flex items-center gap-2 text-slate-600">
                          <span className="font-medium">{bookedPatient.name}</span>
                          <span className="text-sm">• {bookedPatient.phone}</span>
                        </div>
                      ) : (
                        <p className="mt-1 text-emerald-600 font-medium text-sm flex items-center gap-1">
                          Vaga Disponível
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    {apt.status === 'AVAILABLE' ? (
                      <ActionSelect 
                        label="Agendar" 
                        icon={<UserPlus className="w-4 h-4" />}
                        options={patients} 
                        onSelect={(patientId) => onBookAppointment(apt.id, patientId)} 
                        btnClass="bg-sky-600 hover:bg-sky-700 text-white"
                      />
                    ) : apt.status === 'BOOKED' || apt.status === 'CONFIRMED' ? (
                      <>
                        <div className="px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mr-2 hidden sm:block bg-amber-100 text-amber-700">
                          {apt.status === 'CONFIRMED' ? 'Confirmado pelo Paciente' : 'Aguardando Confirmação'}
                        </div>
                        <button 
                          onClick={() => onUpdateStatus(apt.id, 'COMPLETED')}
                          className="px-3 py-1.5 rounded-lg text-emerald-600 font-medium hover:bg-emerald-50 transition-colors flex items-center gap-1.5 text-sm border border-emerald-200"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Realizada
                        </button>
                        <button 
                          onClick={() => onUpdateStatus(apt.id, 'NO_SHOW')}
                          className="px-3 py-1.5 rounded-lg text-rose-600 font-medium hover:bg-rose-50 transition-colors flex items-center gap-1.5 text-sm border border-rose-200"
                        >
                          <UserX className="w-4 h-4" /> Falta
                        </button>
                        <button 
                          onClick={() => onCancelAppointment(apt.id)}
                          className="px-3 py-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors flex items-center gap-1.5 text-sm border border-slate-200"
                        >
                          <X className="w-4 h-4" /> Cancelar
                        </button>
                      </>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                        apt.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {apt.status === 'COMPLETED' ? 'Finalizada' : 'Faltou'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Waitlist Section */}
                <div className="mt-4 pt-4 border-t border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="font-medium text-slate-700">Fila de Espera ({waitlistPatients.length})</span>
                      
                      {waitlistPatients.length > 0 && (
                        <div className="flex gap-2 ml-2">
                          {waitlistPatients.map(wp => (
                            <span key={wp.id} className="bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                              {wp.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <ActionSelect 
                      label="Adicionar à Espera" 
                      options={patients.filter(p => p.id !== apt.patientId && !apt.waitlist.includes(p.id))} 
                      onSelect={(patientId) => onAddToWaitlist(apt.id, patientId)}
                      btnClass="text-slate-600 hover:bg-slate-200 bg-slate-100"
                    />
                  </div>
                </div>

              </div>
            );
          })}
          
          {dailyAppointments.length === 0 && (
            <div className="text-center py-12">
              <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">Nenhum horário cadastrado para esta data.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper component to select a patient from a dropdown to trigger an action
function ActionSelect({ label, icon, options, onSelect, btnClass }: { label: string, icon?: React.ReactNode, options: Patient[], onSelect: (id: string) => void, btnClass: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2 text-sm shadow-sm ${btnClass}`}
      >
        {icon} {label}
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-100 shadow-xl rounded-xl overflow-hidden z-10 py-1">
          <div className="max-h-48 overflow-y-auto">
            {options.length === 0 ? (
              <div className="px-4 py-3 text-sm text-slate-500 text-center">Nenhum paciente disponível</div>
            ) : (
              options.map(p => (
                <button
                  key={p.id}
                  onClick={() => { onSelect(p.id); setIsOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 text-slate-700 transition-colors border-b border-slate-50 last:border-0"
                >
                  <span className="block font-medium">{p.name}</span>
                  <span className="block text-xs text-slate-400 truncate">{p.email}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { CalendarDays } from 'lucide-react'; // added for the empty state
