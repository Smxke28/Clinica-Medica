import React from 'react';
import { LayoutDashboard, Users, CalendarDays, Settings, Activity } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  activeView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export function Sidebar({ activeView, onChangeView }: SidebarProps) {
  const menuItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
    { id: 'ADMIN_DASHBOARD', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'ADMIN_PATIENTS', label: 'Pacientes', icon: <Users className="w-5 h-5" /> },
    { id: 'ADMIN_SCHEDULE', label: 'Agenda', icon: <CalendarDays className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col h-full shrink-0">
      <div className="p-6 flex items-center gap-3">
        <Activity className="w-8 h-8 text-sky-400" />
        <span className="text-xl font-bold tracking-tight text-white">ClinicManager</span>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
              activeView === item.id
                ? 'bg-sky-500/10 text-sky-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <button 
          onClick={() => onChangeView('LANDING')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 transition-colors text-sm font-medium"
        >
          <Activity className="w-5 h-5" />
          Ver Site Publico
        </button>
      </div>
    </aside>
  );
}
