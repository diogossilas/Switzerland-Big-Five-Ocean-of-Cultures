import React from 'react';
import { BigFiveTrait } from '../../types';
import { calculateNationalAggregates } from '../../modules/psychometrics/calculator';
import { Sparkles } from 'lucide-react';

interface OverviewBannerProps {
  traits: BigFiveTrait[];
  onOpenArchitectureModal?: () => void;
}

export const OverviewBanner: React.FC<OverviewBannerProps> = ({ traits, onOpenArchitectureModal }) => {
  const { nationalAverage, maxDivergenceTrait, maxDeltaAbs } = calculateNationalAggregates(traits);

  return (
    <section className="bg-[#111827] text-[#F8FAFC] rounded-md p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-[#1E293B]">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#E11D48]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#0B0F17] border border-[#E11D48]/40 text-[#FB7185] text-[10px] font-bold uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] animate-pulse"></span>
            Psicologia Transcultural & Dimorfismo Psicométrico
          </div>

          {onOpenArchitectureModal && (
            <button
              onClick={onOpenArchitectureModal}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#1E293B]/80 hover:bg-[#334155] border border-[#334155] text-[11px] text-[#94A3B8] hover:text-white transition-colors uppercase tracking-wider font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FB7185]" />
              <span>Brief → Sketch → Studio → Modularização</span>
            </button>
          )}
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-[#F8FAFC] font-normal tracking-tight leading-tight">
          A Personalidade Média da Suíça em 3 Gráficos Radar
        </h2>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-2.5 leading-relaxed font-sans">
          Baseado em pesquisas transculturais de David P. Schmitt, Robert McCrae, no painel <em className="text-[#E2E8F0]">Swiss Household Panel (SHP/FORS)</em> e na taxonomia dos 10 aspectos do BFAS (DeYoung et al.). Valores normalizados em escala 0–100 (onde 50 é a mediana mundial).
        </p>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#1E293B]">
          <div className="bg-[#0B0F17] rounded-sm p-3.5 border border-[#1E293B]">
            <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider block">Consciência Nacional</span>
            <span className="text-xl font-bold font-mono text-[#F8FAFC] mt-0.5 block">81 / 100</span>
            <span className="text-[10px] text-[#64748B] block mt-0.5 italic">Líder global em ordem e pontualidade</span>
          </div>

          <div className="bg-[#0B0F17] rounded-sm p-3.5 border border-[#1E293B]">
            <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider block">Estabilidade Emocional</span>
            <span className="text-xl font-bold font-mono text-[#F8FAFC] mt-0.5 block">Alta (N: 40.5)</span>
            <span className="text-[10px] text-[#64748B] block mt-0.5 italic">Baixa ansiedade e alta serenidade</span>
          </div>

          <div className="bg-[#0B0F17] rounded-sm p-3.5 border border-[#1E293B]">
            <span className="text-[10px] text-[#94A3B8] uppercase tracking-wider block">Inovação & Abertura</span>
            <span className="text-xl font-bold font-mono text-[#F8FAFC] mt-0.5 block">69.5 / 100</span>
            <span className="text-[10px] text-[#64748B] block mt-0.5 italic">Alta erudição e apreço estético</span>
          </div>

          <div className="bg-[#0B0F17] rounded-sm p-3.5 border border-[#1E293B]">
            <span className="text-[10px] text-[#FB7185] uppercase tracking-wider block">Maior Diferença Sexual</span>
            <span className="text-xl font-bold font-mono text-[#E11D48] mt-0.5 block">Δ +{maxDeltaAbs} {maxDivergenceTrait.aspects[0].name}</span>
            <span className="text-[10px] text-[#64748B] block mt-0.5 italic">Feminino: 76 vs Masc: 52</span>
          </div>
        </div>
      </div>
    </section>
  );
};
