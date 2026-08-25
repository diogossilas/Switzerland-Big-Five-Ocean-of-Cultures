import React, { useState } from 'react';
import { ChartViewMode } from './types';
import { PsychometricsRepository } from './services/psychometricsRepository';
import { useTraitSelection } from './hooks/useTraitSelection';
import { Header } from './components/header/Header';
import { OverviewBanner } from './components/overview/OverviewBanner';
import { RadarStudio } from './components/radar/RadarStudio';
import { TraitInspector } from './components/traits/TraitInspector';
import { AspectComparativeTable } from './components/matrix/AspectComparativeTable';
import { FoundationsSection } from './components/foundations/FoundationsSection';
import { ArchitectureExplainerModal } from './components/architecture/ArchitectureExplainerModal';

export default function App() {
  const [viewMode, setViewMode] = useState<ChartViewMode>('bigFive');
  const [showBenchmark, setShowBenchmark] = useState<boolean>(true);
  const [showArchModal, setShowArchModal] = useState<boolean>(false);

  const traits = PsychometricsRepository.getAllTraits();
  const foundations = PsychometricsRepository.getAllFoundations();
  const { selectedTraitId, selectTrait } = useTraitSelection();

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F8FAFC] flex flex-col selection:bg-[#E11D48] selection:text-white">
      {/* Global Header Module */}
      <Header
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        showBenchmark={showBenchmark}
        onToggleBenchmark={() => setShowBenchmark(!showBenchmark)}
        onOpenArchitectureModal={() => setShowArchModal(true)}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-10 flex-1 w-full">
        {/* Module 1: Overview & National Aggregates Banner */}
        <OverviewBanner
          traits={traits}
          onOpenArchitectureModal={() => setShowArchModal(true)}
        />

        {/* Module 2: Radar Visualizer Studio (3 Spider Charts) */}
        <RadarStudio
          traits={traits}
          viewMode={viewMode}
          showBenchmark={showBenchmark}
          selectedTraitId={selectedTraitId}
          onSelectTrait={selectTrait}
        />

        {/* Module 3: Trait & 10 Aspect BFAS Inspector */}
        <TraitInspector
          traits={traits}
          selectedTraitId={selectedTraitId}
          onSelectTrait={selectTrait}
        />

        {/* Module 4: Aspect Comparative Matrix & Sorter */}
        <section id="comparative-table" className="space-y-4">
          <AspectComparativeTable traits={traits} />
        </section>

        {/* Module 5: Cultural & Sociological Foundations */}
        <section id="cultural-foundations" className="space-y-4 pt-4">
          <FoundationsSection foundations={foundations} />
        </section>
      </main>

      {/* Architecture & Modular Design Explainer Modal (Brief -> Sketch -> Studio -> Modularização) */}
      <ArchitectureExplainerModal
        isOpen={showArchModal}
        onClose={() => setShowArchModal(false)}
      />

      {/* Global Footer */}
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
            0–100 (50 = Mediana Global) • Design Modular (Brief → Sketch → Studio → Modularização)
          </div>
        </div>
      </footer>
    </div>
  );
}


