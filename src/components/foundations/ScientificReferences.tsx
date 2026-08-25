import React from 'react';
import { MethodologicalReference } from '../../types';
import { BookOpen } from 'lucide-react';

interface ScientificReferencesProps {
  references: MethodologicalReference[];
}

export const ScientificReferences: React.FC<ScientificReferencesProps> = ({ references }) => {
  return (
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
        {references.map((ref, idx) => (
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
  );
};
