import React from 'react';
import { CulturalFoundation } from '../types';
import { METHODOLOGICAL_REFERENCES } from '../data/swissData';
import {
  Clock,
  Scale,
  Shield,
  Heart,
  Sparkles,
  Users,
  BookOpen,
  Award,
  CheckCircle2,
} from 'lucide-react';

interface FoundationsSectionProps {
  foundations: CulturalFoundation[];
}

const iconMap: Record<string, React.ReactNode> = {
  ClockCheck: <Clock className="w-4 h-4 text-[#FB7185]" />,
  Scale: <Scale className="w-4 h-4 text-[#FB7185]" />,
  ShieldCheck: <Shield className="w-4 h-4 text-[#FB7185]" />,
  HeartPulse: <Heart className="w-4 h-4 text-[#FB7185]" />,
  Sparkles: <Sparkles className="w-4 h-4 text-[#FB7185]" />,
  Users: <Users className="w-4 h-4 text-[#FB7185]" />,
};

export const FoundationsSection: React.FC<FoundationsSectionProps> = ({ foundations }) => {
  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div className="border-b border-[#1E293B] pb-4">
        <div className="flex items-center gap-2 text-[#FB7185] text-[10px] font-bold tracking-[0.2em] uppercase">
          <Award className="w-3.5 h-3.5" />
          <span>Contexto Psicológico & Sociológico</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC] font-normal tracking-tight mt-1">
          Fundamentos Culturais da Personalidade Helvética
        </h3>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-3xl leading-relaxed">
          Os escores psicométricos do perfil suíço refletem uma síntese histórica entre instituições estáveis,
          democracia direta de consenso, multilinguismo alpino e uma profunda ética de precisão e civilidade.
        </p>
      </div>

      {/* Grid of 6 Cultural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {foundations.map((item) => (
          <div
            key={item.id}
            id={`foundation-${item.id}`}
            className="bg-[#111827] rounded-md border border-[#1E293B] p-5 shadow-xl shadow-black/40 hover:border-[#334155] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="w-8 h-8 rounded-sm bg-[#0B0F17] border border-[#1E293B] flex items-center justify-center">
                  {iconMap[item.iconName] || <Sparkles className="w-4 h-4 text-[#94A3B8]" />}
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm bg-[#0B0F17] text-[#94A3B8] border border-[#1E293B] uppercase tracking-wider">
                  {item.scoreSummary}
                </span>
              </div>

              <h4 className="text-base font-serif italic text-[#F8FAFC] mb-1.5 leading-snug">{item.title}</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">{item.description}</p>
            </div>

            <div className="pt-3 border-t border-[#1E293B]">
              <ul className="space-y-1.5">
                {item.bulletPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8] leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E11D48] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Methodological References */}
      <div className="bg-[#111827] text-[#F8FAFC] rounded-md p-6 sm:p-8 border border-[#1E293B] shadow-2xl">
        <div className="flex items-center gap-2 text-[#FB7185] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Base Científica & Amostragem Transcultural</span>
        </div>
        <h4 className="text-lg sm:text-xl font-serif italic text-white mb-2">
          Fontes Acadêmicas e Metodologia de Medição
        </h4>
        <p className="text-xs sm:text-sm text-[#94A3B8] mb-6 max-w-3xl leading-relaxed">
          Esta análise psicométrica integra pesquisas do Modelo dos Cinco Grandes Fatores (Big Five / BFAS), normalizados
          em escala percentílica (0 a 100 com mediana 50).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {METHODOLOGICAL_REFERENCES.map((ref, idx) => (
            <div
              key={idx}
              className="bg-[#0B0F17] rounded-sm p-4 border border-[#1E293B] hover:border-[#334155] transition-colors"
            >
              <h5 className="font-medium text-xs sm:text-sm text-[#F8FAFC] flex items-center gap-2 mb-1 tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>
                {ref.title}
              </h5>
              <p className="text-xs text-[#94A3B8] leading-relaxed italic">{ref.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


