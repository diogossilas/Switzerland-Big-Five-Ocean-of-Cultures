import React from 'react';
import { BigFiveTrait } from '../../types';
import { TraitAspectCard } from './TraitAspectCard';
import { TraitSummaryCard } from './TraitSummaryCard';
import { Compass } from 'lucide-react';

interface TraitInspectorProps {
  traits: BigFiveTrait[];
  selectedTraitId: string | null;
  onSelectTrait: (traitId: string) => void;
}

export const TraitInspector: React.FC<TraitInspectorProps> = ({
  traits,
  selectedTraitId,
  onSelectTrait,
}) => {
  return (
    <section id="traits-breakdown" className="space-y-4">
      <div className="border-b border-[#1E293B] pb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[#FB7185] text-[10px] font-bold uppercase tracking-[0.2em]">
            <Compass className="w-3.5 h-3.5" />
            <span>Análise Psicométrica Traço a Traço</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC] font-normal tracking-tight mt-0.5">
            Detalhamento dos Fatores e Aspectos BFAS
          </h3>
        </div>
        <p className="text-xs text-[#94A3B8] max-w-md">
          Clique em qualquer card para expandir a justificativa dos aspectos comportamentais e culturais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {traits.map((trait) => (
          <TraitAspectCard
            key={trait.id}
            trait={trait}
            isSelected={selectedTraitId === trait.id}
            onSelect={() => onSelectTrait(trait.id)}
          />
        ))}

        <TraitSummaryCard traits={traits} />
      </div>
    </section>
  );
};
