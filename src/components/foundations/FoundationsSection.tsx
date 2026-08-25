import React from 'react';
import { CulturalFoundation } from '../../types';
import { PsychometricsRepository } from '../../services/psychometricsRepository';
import { FoundationCard } from './FoundationCard';
import { ScientificReferences } from './ScientificReferences';
import { Award } from 'lucide-react';

export interface FoundationsSectionProps {
  foundations?: CulturalFoundation[];
}

export const FoundationsSection: React.FC<FoundationsSectionProps> = ({ foundations }) => {
  const foundationList = foundations || PsychometricsRepository.getAllFoundations();
  const references = PsychometricsRepository.getMethodologicalReferences();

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
        {foundationList.map((item) => (
          <FoundationCard key={item.id} foundation={item} />
        ))}
      </div>

      {/* Methodological References */}
      <ScientificReferences references={references} />
    </div>
  );
};
