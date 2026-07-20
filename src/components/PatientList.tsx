import React, { useState } from 'react';
import { Patient, PaymentStatus } from '../types';
import { Search, Plus, Trash2, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

interface PatientListProps {
  patients: Patient[];
  onAddPatient: (patient: Omit<Patient, 'id' | 'createdAt'>) => void;
  onUpdatePayment: (id: string, status: PaymentStatus) => void;
  onDeletePatient: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export function PatientList({ patients, onAddPatient, onUpdatePayment, onDeletePatient, onViewDetails }: PatientListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusConfig = (status: PaymentStatus) => {
    switch (status) {
      case 'PAID': return { icon: <CheckCircle2 className="w-4 h-4 mr-1.5" />, classes: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: 'Pago' };
      case 'OVERDUE': return { icon: <AlertCircle className="w-4 h-4 mr-1.5" />, classes: 'bg-rose-50 text-rose-700 border-rose-200', label: 'Atrasado' };
      case 'PENDING': return { icon: <Clock className="w-4 h-4 mr-1.5" />, classes: 'bg-amber-50 text-amber-700 border-amber-200', label: 'Pendente' };
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Pacientes</h1>
          <p className="text-slate-500 mt-2">Gerencie os cadastros e status de pagamentos.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Novo Paciente
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text"
              placeholder="Buscar paciente por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Nome</th>
                <th className="px-6 py-4">Contato</th>
                <th className="px-6 py-4">Status de Pagamento</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => {
                const statusConfig = getStatusConfig(patient.paymentStatus);
                return (
                  <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{patient.name}</div>
                      <div className="text-slate-500 text-xs mt-0.5">Cadastrado em {new Date(patient.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-slate-900">{patient.phone}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{patient.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.classes}`}>
                          {statusConfig.icon}
                          {statusConfig.label}
                        </span>
                        <select
                          value={patient.paymentStatus}
                          onChange={(e) => onUpdatePayment(patient.id, e.target.value as PaymentStatus)}
                          className="text-xs bg-slate-100 border-none rounded-lg px-2 py-1 text-slate-600 focus:ring-0 cursor-pointer"
                        >
                          <option value="PAID">Marcar Pago</option>
                          <option value="PENDING">Marcar Pendente</option>
                          <option value="OVERDUE">Marcar Atrasado</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onViewDetails(patient.id)}
                        className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors mr-2"
                        title="Ver histórico"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDeletePatient(patient.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Remover paciente"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    Nenhum paciente encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <AddPatientModal 
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(p) => { onAddPatient(p); setIsAddModalOpen(false); }}
        />
      )}
    </div>
  );
}

function AddPatientModal({ onClose, onAdd }: { onClose: () => void, onAdd: (p: Omit<Patient, 'id' | 'createdAt'>) => void }) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', paymentStatus: 'PENDING' as PaymentStatus });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Novo Paciente</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Telefone</label>
            <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">Cancelar</button>
            <button type="submit" className="px-5 py-2.5 bg-sky-600 text-white font-medium hover:bg-sky-700 rounded-xl transition-colors">Salvar Cadastro</button>
          </div>
        </form>
      </div>
    </div>
  );
}
