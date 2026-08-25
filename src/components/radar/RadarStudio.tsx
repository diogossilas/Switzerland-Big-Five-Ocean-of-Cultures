import React from 'react';
import { BigFiveTrait, ChartViewMode } from '../../types';
import { SpiderChart } from './SpiderChart';
import { Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface RadarStudioProps {
  traits: BigFiveTrait[];
  viewMode: ChartViewMode;
  showBenchmark: boolean;
  selectedTraitId: string | null;
  onSelectTrait: (traitId: string) => void;
}

export const RadarStudio: React.FC<RadarStudioProps> = ({
  traits,
  viewMode,
  showBenchmark,
  selectedTraitId,
  onSelectTrait,
}) => {
  const { t } = useLanguage();

  return (
    <section id="spider-charts-section" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1E293B] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E11D48]"></span>
            <h3 className="text-xl sm:text-2xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
              {t.studioTitle}
            </h3>
          </div>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            {viewMode === 'bigFive' ? t.studioSubtitle5 : t.studioSubtitle10}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#94A3B8] bg-[#111827] px-3 py-1.5 rounded-sm border border-[#1E293B]">
          <Layers className="w-3.5 h-3.5 text-[#64748B]" />
          <span className="text-[11px] uppercase tracking-wider">{t.studioModeLabel}:</span>
          <strong className="text-white text-[11px] uppercase tracking-wider">
            {viewMode === 'bigFive' ? t.btn5Factors : t.btn10Aspects}
          </strong>
        </div>
      </div>

      {/* 3 Spider Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Chart 1: Perfil Masculino */}
        <SpiderChart
          id="chart-masculino"
          title={t.chartMaleTitle}
          subtitle={t.chartMaleSubtitle}
          traits={traits}
          viewMode={viewMode}
          showFemale={false}
          showMale={true}
          showBenchmark={showBenchmark}
          onSelectTrait={onSelectTrait}
          selectedTraitId={selectedTraitId}
        />

        {/* Chart 2: Perfil Feminino */}
        <SpiderChart
          id="chart-feminino"
          title={t.chartFemaleTitle}
          subtitle={t.chartFemaleSubtitle}
          traits={traits}
          viewMode={viewMode}
          showFemale={true}
          showMale={false}
          showBenchmark={showBenchmark}
          onSelectTrait={onSelectTrait}
          selectedTraitId={selectedTraitId}
        />

        {/* Chart 3: Comparativo Combinado */}
        <SpiderChart
          id="chart-comparativo"
          title={t.chartCompTitle}
          subtitle={t.chartCompSubtitle}
          traits={traits}
          viewMode={viewMode}
          showFemale={true}
          showMale={true}
          showBenchmark={showBenchmark}
          onSelectTrait={onSelectTrait}
          selectedTraitId={selectedTraitId}
        />
      </div>
    </section>
  );
};
