import React from 'react';
import { Patient, Appointment } from '../types';
import { Users, DollarSign, Calendar, TrendingUp } from 'lucide-react';

interface DashboardProps {
  patients: Patient[];
  appointments: Appointment[];
}

export function Dashboard({ patients, appointments }: DashboardProps) {
  const activePatients = patients.length;
  const pendingPayments = patients.filter(p => p.paymentStatus === 'PENDING' || p.paymentStatus === 'OVERDUE').length;
  const todaysAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length;
  
  const metrics = [
    { label: 'Total de Pacientes', value: activePatients, icon: <Users className="w-6 h-6 text-blue-500" />, trend: '+12% no mês' },
    { label: 'Pagamentos Pendentes', value: pendingPayments, icon: <DollarSign className="w-6 h-6 text-rose-500" />, trend: 'Ação necessária' },
    { label: 'Consultas Hoje', value: todaysAppointments, icon: <Calendar className="w-6 h-6 text-sky-500" />, trend: 'Agenda cheia' },
    { label: 'Receita Prevista', value: 'R$ 4.500', icon: <TrendingUp className="w-6 h-6 text-emerald-500" />, trend: '+8% vs anterior' },
  ];

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-2">Visão geral do desempenho da sua clínica.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-50 rounded-xl">
                {metric.icon}
              </div>
            </div>
            <div>
              <h3 className="text-slate-500 text-sm font-medium">{metric.label}</h3>
              <p className="text-3xl font-semibold text-slate-900 mt-1">{metric.value}</p>
            </div>
            <div className="mt-4 text-sm text-slate-400 font-medium">
              {metric.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Próximos Agendamentos</h2>
          <div className="space-y-4">
            {appointments.slice(0, 4).map((apt) => {
              const patient = patients.find(p => p.id === apt.patientId);
              return (
                <div key={apt.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sky-600 shadow-sm">
                      {apt.time}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{patient?.name || 'Vago'}</p>
                      <p className="text-sm text-slate-500">{apt.service}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    apt.status === 'BOOKED' ? 'bg-sky-100 text-sky-700' : 
                    apt.status === 'AVAILABLE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {apt.status === 'BOOKED' ? 'Agendado' : apt.status === 'AVAILABLE' ? 'Disponível' : 'Concluído'}
                  </span>
                </div>
              );
            })}
            {appointments.length === 0 && (
              <p className="text-slate-500 text-sm">Nenhum agendamento para hoje.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Inadimplência Recente</h2>
          <div className="space-y-4">
            {patients.filter(p => p.paymentStatus === 'OVERDUE').slice(0, 4).map(patient => (
              <div key={patient.id} className="flex items-center justify-between p-4 border border-rose-100 bg-rose-50/50 rounded-xl">
                <div>
                  <p className="font-medium text-slate-900">{patient.name}</p>
                  <p className="text-sm text-slate-500">{patient.phone}</p>
                </div>
                <button className="text-sm font-medium text-rose-600 hover:text-rose-700 bg-white px-4 py-2 rounded-lg shadow-sm border border-rose-200">
                  Cobrar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
