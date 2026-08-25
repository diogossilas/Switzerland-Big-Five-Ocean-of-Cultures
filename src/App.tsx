import React, { useState } from 'react';
import { BIG_FIVE_TRAITS, CULTURAL_FOUNDATIONS } from './data/swissData';
import { ChartViewMode } from './types';
import { Header } from './components/Header';
import { SpiderChart } from './components/SpiderChart';
import { TraitAspectCard } from './components/TraitAspectCard';
import { FoundationsSection } from './components/FoundationsSection';
import { AspectComparativeTable } from './components/AspectComparativeTable';
import { Compass, Layers } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<ChartViewMode>('bigFive');
  const [showBenchmark, setShowBenchmark] = useState<boolean>(true);
  const [selectedTraitId, setSelectedTraitId] = useState<string | null>(null);

  const handleSelectTrait = (traitId: string) => {
    if (selectedTraitId === traitId) {
      setSelectedTraitId(null);
    } else {
      setSelectedTraitId(traitId);
      // Smooth scroll to card
      const elem = document.getElementById(`trait-card-${traitId}`);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F8FAFC] flex flex-col selection:bg-[#E11D48] selection:text-white">
      {/* Global Header */}
      <Header
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        showBenchmark={showBenchmark}
        onToggleBenchmark={() => setShowBenchmark(!showBenchmark)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10 flex-1 w-full">
        
        {/* Intro Context Banner */}
        <section className="bg-[#111827] text-[#F8FAFC] rounded-md p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-[#1E293B]">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#E11D48]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#0B0F17] border border-[#E11D48]/40 text-[#FB7185] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] animate-pulse"></span>
              Psicologia Transcultural & Dimorfismo Psicométrico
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
                <span className="text-xl font-bold font-mono text-[#E11D48] mt-0.5 block">Δ +24 Compaixão</span>
                <span className="text-[10px] text-[#64748B] block mt-0.5 italic">Feminino: 76 vs Masc: 52</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* THE 3 SPIDER CHARTS SECTION (Requested Output Format)        */}
        {/* ============================================================ */}
        <section id="spider-charts-section" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E11D48]"></span>
                <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
                  Spider Charts: Masculino, Feminino e Comparativo
                </h3>
              </div>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                {viewMode === 'bigFive'
                  ? 'Exibindo os 5 fatores fundamentais do Big Five (0 a 100)'
                  : 'Exibindo os 10 aspectos detalhados de DeYoung, Weisberg & Hirsh (BFAS)'}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#94A3B8] bg-[#111827] px-3 py-1.5 rounded-sm border border-[#1E293B]">
              <Layers className="w-3.5 h-3.5 text-[#64748B]" />
              <span className="text-[11px] uppercase tracking-wider">Modo:</span>
              <strong className="text-white text-[11px] uppercase tracking-wider">
                {viewMode === 'bigFive' ? '5 Grandes Fatores' : '10 Aspectos BFAS'}
              </strong>
            </div>
          </div>

          {/* 3 Spider Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Chart 1: Perfil Masculino */}
            <SpiderChart
              id="chart-masculino"
              title="Perfil Masculino (CH)"
              subtitle="Escores médios nacionais do sexo masculino"
              traits={BIG_FIVE_TRAITS}
              viewMode={viewMode}
              showFemale={false}
              showMale={true}
              showBenchmark={showBenchmark}
              onSelectTrait={handleSelectTrait}
              selectedTraitId={selectedTraitId}
            />

            {/* Chart 2: Perfil Feminino */}
            <SpiderChart
              id="chart-feminino"
              title="Perfil Feminino (CH)"
              subtitle="Escores médios nacionais do sexo feminino"
              traits={BIG_FIVE_TRAITS}
              viewMode={viewMode}
              showFemale={true}
              showMale={false}
              showBenchmark={showBenchmark}
              onSelectTrait={handleSelectTrait}
              selectedTraitId={selectedTraitId}
            />

            {/* Chart 3: Comparativo Combinado */}
            <SpiderChart
              id="chart-comparativo"
              title="Comparativo (Ambos)"
              subtitle="Sobreposição direta Feminino vs Masculino"
              traits={BIG_FIVE_TRAITS}
              viewMode={viewMode}
              showFemale={true}
              showMale={true}
              showBenchmark={showBenchmark}
              onSelectTrait={handleSelectTrait}
              selectedTraitId={selectedTraitId}
            />
          </div>
        </section>

        {/* ============================================================ */}
        {/* DETALHAMENTO DOS 5 TRAÇOS E SEUS 10 ASPECTOS               */}
        {/* ============================================================ */}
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
            {BIG_FIVE_TRAITS.map((trait) => (
              <TraitAspectCard
                key={trait.id}
                trait={trait}
                isSelected={selectedTraitId === trait.id}
                onSelect={() => handleSelectTrait(trait.id)}
              />
            ))}

            {/* Quick Summary Card */}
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
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Consciência:</span>
                  <span className="font-bold text-white font-mono">81 / 100</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Agradabilidade:</span>
                  <span className="font-bold text-white font-mono">65 / 100</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Abertura:</span>
                  <span className="font-bold text-white font-mono">69.5 / 100</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Extroversão:</span>
                  <span className="font-bold text-white font-mono">47 / 100</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>Neuroticismo:</span>
                  <span className="font-bold text-white font-mono">40.5 / 100</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* ASPECT COMPARATIVE TABLE                                    */}
        {/* ============================================================ */}
        <section id="comparative-table" className="space-y-4">
          <AspectComparativeTable traits={BIG_FIVE_TRAITS} />
        </section>

        {/* ============================================================ */}
        {/* FUNDAMENTOS CULTURAIS E PSICOLÓGICOS                         */}
        {/* ============================================================ */}
        <section id="cultural-foundations" className="space-y-4 pt-4">
          <FoundationsSection foundations={CULTURAL_FOUNDATIONS} />
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#0B0F17] border-t border-[#1E293B] mt-16 py-8 text-xs text-[#64748B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-2xs bg-[#E11D48] flex items-center justify-center">
              <div className="relative w-2 h-2 flex items-center justify-center">
                <div className="w-0.5 h-1.5 bg-white"></div>
                <div className="w-1.5 h-0.5 bg-white absolute"></div>
              </div>
            </div>
            <span className="font-medium text-[#94A3B8]">Observatório Psicométrico da Suíça</span>
            <span className="text-[#334155]">|</span>
            <span className="text-[#64748B]">Modelo Big Five & BFAS de DeYoung et al.</span>
          </div>

          <div className="text-[#64748B] text-center sm:text-right font-mono text-[11px]">
            0–100 (50 = Mediana Global) • Dados de Schmitt, McCrae & SHP/FORS
          </div>
        </div>
      </footer>
    </div>
  );
}


