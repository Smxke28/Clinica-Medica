import React from 'react';
import { Calendar, CheckCircle, HeartPulse, Shield, Star, Stethoscope, ArrowRight, Smile, Sparkles, Activity } from 'lucide-react';
import { ViewState, ClinicType } from '../types';

interface LandingPageProps {
  onNavigate: (view: ViewState) => void;
  clinicType: ClinicType;
}

export function LandingPage({ onNavigate, clinicType }: LandingPageProps) {
  
  const content = {
    MEDICAL: {
      name: 'ClinicManager Medical',
      icon: <HeartPulse className="w-8 h-8 text-sky-500" />,
      title: 'Sua saúde com atendimento premium',
      subtitle: 'Agende sua consulta clínica online, receba lembretes automáticos e evite filas.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800&h=600',
      featuresTitle: 'Especialidades & Convênios',
      features: [
        { icon: <Stethoscope className="w-10 h-10 text-sky-500 mb-6" />, title: 'Clínica Médica', desc: 'Avaliações completas, check-ups e acompanhamento preventivo com especialistas renomados.' },
        { icon: <Activity className="w-10 h-10 text-sky-500 mb-6" />, title: 'Cardiologia', desc: 'Prevenção e tratamento de doenças do coração com equipamentos de última geração.' },
        { icon: <Shield className="w-10 h-10 text-emerald-500 mb-6" />, title: 'Convênios Aceitos', desc: 'Amil, Bradesco Saúde, SulAmérica, Unimed e atendimentos particulares com condições.' }
      ]
    },
    DENTAL: {
      name: 'ClinicManager Odonto',
      icon: <Smile className="w-8 h-8 text-sky-500" />,
      title: 'Seu sorriso em boas mãos',
      subtitle: 'Agende sua avaliação odontológica online, receba lembretes automáticos e cuide da sua saúde bucal.',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800&h=600',
      featuresTitle: 'Tratamentos Odontológicos',
      features: [
        { icon: <Smile className="w-10 h-10 text-sky-500 mb-6" />, title: 'Ortodontia', desc: 'Aparelhos estéticos, alinhadores invisíveis e ortodontia preventiva para todas as idades.' },
        { icon: <Star className="w-10 h-10 text-sky-500 mb-6" />, title: 'Estética Dental', desc: 'Clareamento a laser, facetas de porcelana e lentes de contato dental.' },
        { icon: <Shield className="w-10 h-10 text-emerald-500 mb-6" />, title: 'Convênios Odonto', desc: 'Amil Dental, OdontoPrev, SulAmérica Odonto e atendimentos particulares.' }
      ]
    },
    AESTHETICS: {
      name: 'ClinicManager Beauty',
      icon: <Sparkles className="w-8 h-8 text-sky-500" />,
      title: 'Realce sua beleza natural',
      subtitle: 'Agende seus procedimentos estéticos online, acompanhe seus resultados e sinta-se incrível.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800&h=600',
      featuresTitle: 'Procedimentos & Tratamentos',
      features: [
        { icon: <Sparkles className="w-10 h-10 text-sky-500 mb-6" />, title: 'Harmonização Facial', desc: 'Preenchimento, toxina botulínica e bioestimuladores de colágeno com naturalidade.' },
        { icon: <Star className="w-10 h-10 text-sky-500 mb-6" />, title: 'Tratamentos Corporais', desc: 'Protocolos exclusivos para redução de medidas, celulite e flacidez.' },
        { icon: <CheckCircle className="w-10 h-10 text-emerald-500 mb-6" />, title: 'Laser de Alta Performance', desc: 'Depilação a laser e tratamentos para manchas com as melhores tecnologias.' }
      ]
    }
  };

  const activeContent = content[clinicType];

  return (
    <div className="flex-1 bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeContent.icon}
            <span className="text-2xl font-bold text-slate-900 tracking-tight">{activeContent.name}</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate('ADMIN_DASHBOARD')}
              className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              Área do Profissional
            </button>
            <button 
              onClick={() => onNavigate('BOOKING')}
              className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm flex items-center gap-2"
            >
              Agendar Consulta
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center bg-gradient-to-b from-white to-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
              {activeContent.title.split(' ').map((word, i, arr) => (
                i >= arr.length - 2 ? <span key={i} className="text-sky-500">{word} </span> : <React.Fragment key={i}>{word} </React.Fragment>
              ))}
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              {activeContent.subtitle}
            </p>
            <button 
              onClick={() => onNavigate('BOOKING')}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-colors shadow-lg flex items-center gap-3"
            >
              <Calendar className="w-5 h-5" />
              Agendar Agora
            </button>
            
            <div className="flex items-center gap-6 pt-4 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Sem Mensalidade</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Cancelamento Fácil</div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-sky-200 rounded-[3rem] transform rotate-3 scale-105 opacity-50"></div>
            <img 
              src={activeContent.image} 
              alt={activeContent.name} 
              className="relative rounded-[3rem] shadow-2xl object-cover w-full h-[500px]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">{activeContent.featuresTitle}</h2>
            <p className="text-slate-500">Oferecemos atendimento em diversas áreas com ampla cobertura.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {activeContent.features.map((feature, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                {feature.icon}
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
