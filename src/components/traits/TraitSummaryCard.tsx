import React from 'react';
import { BigFiveTrait } from '../../types';

interface TraitSummaryCardProps {
  traits: BigFiveTrait[];
}

export const TraitSummaryCard: React.FC<TraitSummaryCardProps> = ({ traits }) => {
  return (
    <div className="bg-[#111827] text-[#F8FAFC] rounded-md p-5 sm:p-6 border border-[#1E293B] shadow-xl shadow-black/40 flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold text-[#FB7185] uppercase tracking-[0.2em] block mb-1">
          Resumo Geral
        </span>
        <h4 className="text-lg font-serif italic text-white mb-2">Padrão Psicológico Helvético</h4>
        <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
          A Suíça exibe uma combinação rara de altíssima Consciência (ordem e diligência), alta Abertura (intelecto e estética) e baixo Neuroticismo, configurando um ambiente de extraordinária produtividade, estabilidade social e moderação cívica.
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-[#1E293B] text-xs">
        {traits.map((t) => (
          <div key={t.id} className="flex items-center justify-between text-[#94A3B8]">
            <span>{t.name}:</span>
            <span className="font-bold text-white font-mono">{t.average} / 100</span>
          </div>
        ))}
      </div>
    </div>
  );
};
