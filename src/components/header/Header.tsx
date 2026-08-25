import React from 'react';
import { ChartViewMode } from '../../types';
import { Sparkles, Globe, BarChart3, Activity, Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSelector } from '../language/LanguageSelector';

interface HeaderProps {
  viewMode: ChartViewMode;
  onToggleViewMode: (mode: ChartViewMode) => void;
  showBenchmark: boolean;
  onToggleBenchmark: () => void;
  onOpenArchitectureModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  onToggleViewMode,
  showBenchmark,
  onToggleBenchmark,
  onOpenArchitectureModal,
}) => {
  const { t } = useLanguage();

  return (
    <header className="bg-[#0B0F17]/95 border-b border-[#1E293B] sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          {/* Brand & Title */}
          <div className="flex items-center gap-3.5">
            {/* Swiss Cross Minimalist Badge */}
            <div className="w-9 h-9 rounded-md bg-[#E11D48] flex items-center justify-center shadow-lg shadow-[#E11D48]/20 shrink-0 border border-[#FB7185]/30">
              <div className="relative w-4 h-4 flex items-center justify-center">
                <div className="w-1 h-3.5 bg-white rounded-2xs absolute"></div>
                <div className="w-3.5 h-1 bg-white rounded-2xs absolute"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-serif italic font-light text-[#F8FAFC] tracking-tight">
                  {t.brandTitle}
                </h1>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-[#E11D48]/15 text-[#FB7185] rounded-sm border border-[#E11D48]/40 uppercase tracking-[0.2em] flex items-center gap-1">
                  <Activity className="w-2.5 h-2.5" />
                  {t.brandBadge}
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] tracking-wide mt-0.5">
                {t.brandSubtitle}
              </p>
            </div>
          </div>

          {/* Interactive Controls Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Language Selector: "Suíço", "pt-Br", "Inglês" */}
            <LanguageSelector />

            {/* Granularity Switch: 5 Traços vs 10 Aspectos */}
            <div className="bg-[#111827] p-1 rounded-md flex items-center border border-[#1E293B] shadow-inner">
              <button
                id="btn-view-bigfive"
                onClick={() => onToggleViewMode('bigFive')}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5 uppercase tracking-wider ${
                  viewMode === 'bigFive'
                    ? 'bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25 font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{t.btn5Factors}</span>
              </button>

              <button
                id="btn-view-aspects"
                onClick={() => onToggleViewMode('aspects')}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5 uppercase tracking-wider ${
                  viewMode === 'aspects'
                    ? 'bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25 font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.btn10Aspects}</span>
              </button>
            </div>

            {/* Benchmark 50 Toggle */}
            <button
              id="btn-toggle-benchmark"
              onClick={onToggleBenchmark}
              className={`px-3 py-2 rounded-md text-xs font-medium border transition-all flex items-center gap-1.5 tracking-wider uppercase ${
                showBenchmark
                  ? 'bg-[#1E293B] text-[#F8FAFC] border-[#334155] shadow-sm'
                  : 'bg-[#111827] text-[#64748B] border-[#1E293B] hover:text-[#94A3B8]'
              }`}
              title={t.btnGlobalBenchmarkTooltip}
            >
              <Globe className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span className="text-[11px]">{t.btnGlobalBenchmark}</span>
            </button>

            {/* Architecture Explainer trigger */}
            {onOpenArchitectureModal && (
              <button
                onClick={onOpenArchitectureModal}
                className="px-2.5 py-1.5 rounded-md text-xs font-medium border border-[#334155] bg-[#111827] text-[#94A3B8] hover:text-white hover:border-[#E11D48]/60 transition-all flex items-center gap-1.5 uppercase tracking-wider text-[10px]"
                title={t.btnArchitecture}
              >
                <Layers className="w-3.5 h-3.5 text-[#FB7185]" />
                <span className="hidden lg:inline">{t.btnArchitecture}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
