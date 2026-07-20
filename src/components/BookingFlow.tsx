import React, { useState } from 'react';
import { Appointment, Patient, ViewState } from '../types';
import { Calendar as CalendarIcon, Clock, ArrowLeft, CheckCircle2, Bell, AlertTriangle } from 'lucide-react';

interface BookingFlowProps {
  availableAppointments: Appointment[];
  onBook: (patientData: Omit<Patient, 'id' | 'createdAt'>, appointmentId: string) => void;
  onConfirmPresence: (appointmentId: string) => void;
  onNavigate: (view: ViewState) => void;
}

export function BookingFlow({ availableAppointments, onBook, onConfirmPresence, onNavigate }: BookingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  
  // For simulation
  const [showReminder, setShowReminder] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSelect = (apt: Appointment) => {
    setSelectedAppointment(apt);
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment) return;
    
    onBook({
      ...formData,
      paymentStatus: 'PENDING'
    }, selectedAppointment.id);
    
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 h-20 flex items-center gap-4">
          <button 
            onClick={() => onNavigate('LANDING')}
            className="p-2 -ml-2 text-slate-400 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="text-xl font-semibold text-slate-900 tracking-tight">Agendamento Online</span>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 py-12">
        {step === 1 && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">Selecione um horário</h1>
            <p className="text-slate-500">Escolha o melhor horário para sua consulta.</p>
            
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {availableAppointments.map(apt => (
                <button
                  key={apt.id}
                  onClick={() => handleSelect(apt)}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-500 hover:shadow-md transition-all text-left flex items-start gap-4 group"
                >
                  <div className="bg-sky-50 text-sky-600 p-3 rounded-xl group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-lg mb-1">{apt.time}</div>
                    <div className="text-sm text-slate-500 flex items-center gap-1">
                      <CalendarIcon className="w-4 h-4" />
                      {new Date(apt.date).toLocaleDateString()}
                    </div>
                    <div className="mt-2 text-sm font-medium text-sky-700 bg-sky-50 inline-block px-2 py-1 rounded-md">
                      {apt.service}
                    </div>
                  </div>
                </button>
              ))}
              {availableAppointments.length === 0 && (
                <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200">
                  <AlertTriangle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">Nenhum horário disponível no momento.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 2 && selectedAppointment && (
          <div className="space-y-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Seus dados</h1>
              <p className="text-slate-500 mt-1">Preencha para confirmar o horário das <strong>{selectedAppointment.time}</strong>.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nome Completo</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefone (WhatsApp)</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              
              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">Voltar</button>
                <button type="submit" className="flex-1 px-6 py-3 bg-sky-600 text-white font-medium hover:bg-sky-700 rounded-xl transition-colors text-lg shadow-sm">Confirmar Agendamento</button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12 max-w-lg mx-auto space-y-8">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-3">Agendamento Solicitado!</h1>
              <p className="text-slate-600 leading-relaxed">
                Olá, <strong>{formData.name}</strong>. Seu horário para <strong>{selectedAppointment?.time}</strong> foi reservado.
                Em um cenário real, você receberia um WhatsApp de confirmação 24h antes.
              </p>
            </div>

            {/* Simulação de 2 etapas */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 mt-12 text-left space-y-6">
              <div className="flex items-center gap-3 text-slate-800 font-semibold text-lg">
                <Bell className="w-5 h-5 text-amber-500" />
                Simulador de Redução de No-Show
              </div>
              <p className="text-sm text-slate-500">
                Para reduzir faltas, nosso sistema envia um lembrete automático. Clique no botão abaixo para simular o recebimento da mensagem no WhatsApp do paciente.
              </p>
              
              {!showReminder ? (
                <button 
                  onClick={() => setShowReminder(true)}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium transition-colors"
                >
                  Simular "24h Antes da Consulta"
                </button>
              ) : (
                <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-lg animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Lembrete de Consulta</h4>
                      <p className="text-sm text-slate-600 mb-4">
                        Olá {formData.name}, passando para lembrar da sua consulta amanhã às {selectedAppointment?.time}. Podemos confirmar sua presença?
                      </p>
                      {isConfirmed ? (
                        <div className="text-emerald-600 font-medium text-sm flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Presença confirmada! A clínica foi notificada.
                        </div>
                      ) : (
                        <div className="flex gap-3">
                          <button 
                            onClick={() => {
                              setIsConfirmed(true);
                              if (selectedAppointment) onConfirmPresence(selectedAppointment.id);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          >
                            Sim, confirmarei
                          </button>
                          <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Reagendar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => onNavigate('LANDING')}
              className="text-sky-600 font-medium hover:text-sky-700 transition-colors pt-4 inline-block"
            >
              Voltar para o site
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
