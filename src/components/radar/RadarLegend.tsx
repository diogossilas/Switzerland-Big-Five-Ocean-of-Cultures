import React from 'react';
import { ChartViewMode } from '../../types';
import { Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface RadarLegendProps {
  showFemale: boolean;
  showMale: boolean;
  showBenchmark: boolean;
  hoveredSeries: 'female' | 'male' | null;
  onHoverSeries: (series: 'female' | 'male' | null) => void;
  viewMode: ChartViewMode;
}

export const RadarLegend: React.FC<RadarLegendProps> = ({
  showFemale,
  showMale,
  showBenchmark,
  hoveredSeries,
  onHoverSeries,
  viewMode,
}) => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-1.5 mb-2 text-xs">
      {showFemale && (
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-all cursor-pointer border ${
            hoveredSeries === 'female'
              ? 'bg-[#F43F5E]/25 border-[#F43F5E]'
              : 'bg-[#1E293B]/70 border-[#334155] text-[#F8FAFC]'
          }`}
          onMouseEnter={() => onHoverSeries('female')}
          onMouseLeave={() => onHoverSeries(null)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#F43F5E] shadow-sm shadow-[#F43F5E]/50"></span>
          <span className="font-semibold text-xs uppercase tracking-wider text-[#F8FAFC]">{t.legendFemale}</span>
          <span className="text-[#475569]">|</span>
          <span className="text-[#FB7185] font-mono text-[11px]">
            {viewMode === 'bigFive' ? 'Ø: 63.6' : t.btn10Aspects}
          </span>
        </div>
      )}

      {showMale && (
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-all cursor-pointer border ${
            hoveredSeries === 'male'
              ? 'bg-[#38BDF8]/25 border-[#38BDF8]'
              : 'bg-[#1E293B]/70 border-[#334155] text-[#F8FAFC]'
          }`}
          onMouseEnter={() => onHoverSeries('male')}
          onMouseLeave={() => onHoverSeries(null)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] shadow-sm shadow-[#38BDF8]/50"></span>
          <span className="font-semibold text-xs uppercase tracking-wider text-[#F8FAFC]">{t.legendMale}</span>
          <span className="text-[#475569]">|</span>
          <span className="text-[#7DD3FC] font-mono text-[11px]">
            {viewMode === 'bigFive' ? 'Ø: 57.6' : t.btn10Aspects}
          </span>
        </div>
      )}

      {showBenchmark && (
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-sm bg-[#0B0F17] text-[#94A3B8] border border-dashed border-[#334155] text-[11px]">
          <span className="w-2.5 border-t border-dashed border-[#94A3B8]"></span>
          <span>{t.legendBenchmark}</span>
        </div>
      )}

      <div className="ml-auto text-[10px] text-[#64748B] tracking-wider uppercase flex items-center gap-1">
        <Info className="w-3 h-3 text-[#64748B]" />
        <span>Vector 360°</span>
      </div>
    </div>
  );
};
