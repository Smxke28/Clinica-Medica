import { Activity, HeartPulse, Stethoscope } from 'lucide-react';
import { ENDERECO, HORARIO, INSTAGRAM, RESPONSAVEL_TECNICO, WHATSAPP } from './config';

const ext = { target: '_blank', rel: 'noreferrer' };
const SERVICOS = [
  { Icon: Stethoscope, titulo: 'Clínica Médica', texto: 'Consultas, check-ups e acompanhamento preventivo.' },
  { Icon: Activity, titulo: 'Cardiologia', texto: 'Prevenção e acompanhamento de doenças do coração.' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 h-16 px-4 flex items-center justify-between">
        <span className="flex items-center gap-2 text-xl font-bold text-slate-900"><HeartPulse className="w-7 h-7 text-sky-500" />Clínica Demo</span>
        <a href={INSTAGRAM} {...ext} className="text-sm font-medium text-sky-600">Instagram</a>
      </header>
      <main>
        <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900">Cuidado com a sua <span className="text-sky-500">saúde</span></h1>
            <p className="mt-6 text-lg text-slate-600">Atendimento clínico em Juiz de Fora. Tire suas dúvidas pelo WhatsApp.</p>
            <a href={WHATSAPP} {...ext} className="inline-block mt-8 bg-slate-900 text-white px-8 py-4 rounded-2xl font-medium">Chamar no WhatsApp</a>
          </div>
          <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800&h=600" alt="Atendimento médico" className="rounded-3xl w-full object-cover" />
        </section>
        <section className="bg-white py-16 px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Especialidades</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {SERVICOS.map(({ Icon, titulo, texto }) => (
              <div key={titulo} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <Icon className="w-10 h-10 text-sky-500 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">{titulo}</h3>
                <p className="text-slate-600">{texto}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="bg-slate-900 text-slate-300 text-sm text-center px-4 py-10 space-y-2">
        <p>{ENDERECO}. {HORARIO}.</p>
        <p>{RESPONSAVEL_TECNICO}</p>
        <p className="flex justify-center gap-6 text-white"><a href={WHATSAPP} {...ext}>WhatsApp</a><a href={INSTAGRAM} {...ext}>Instagram</a></p>
        <p className="text-slate-500">Site de demonstração, empresa fictícia.</p>
      </footer>
      <a href={WHATSAPP} {...ext} className="fixed bottom-4 right-4 z-20 bg-emerald-600 text-white px-6 py-4 rounded-full font-bold shadow-lg">WhatsApp</a>
    </div>
  );
}
