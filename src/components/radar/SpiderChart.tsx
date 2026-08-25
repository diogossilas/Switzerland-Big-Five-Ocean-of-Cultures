import React from 'react';
import { BigFiveTrait, ChartViewMode } from '../../types';
import { useRadarChart } from '../../hooks/useRadarChart';
import { RadarLegend } from './RadarLegend';
import { RadarSvgCanvas } from './RadarSvgCanvas';
import { RadarTooltip } from './RadarTooltip';
import { Download, Check, Eye } from 'lucide-react';

export interface SpiderChartProps {
  id?: string;
  title: string;
  subtitle?: string;
  traits: BigFiveTrait[];
  viewMode: ChartViewMode;
  showFemale?: boolean;
  showMale?: boolean;
  showBenchmark?: boolean;
  onSelectTrait?: (traitId: string) => void;
  selectedTraitId?: string | null;
  height?: number;
}

export const SpiderChart: React.FC<SpiderChartProps> = ({
  id,
  title,
  subtitle,
  traits,
  viewMode,
  showFemale = true,
  showMale = true,
  showBenchmark = true,
  onSelectTrait,
  selectedTraitId,
  height = 420,
}) => {
  const chartId = id || `spider-${title.replace(/\s+/g, '-')}`;

  const {
    dataPoints,
    hoveredPoint,
    setHoveredPoint,
    hoveredSeries,
    setHoveredSeries,
    copied,
    handleExport,
  } = useRadarChart({ id: chartId, title, traits, viewMode });

  const isDualSeries = showFemale && showMale;

  return (
    <div
      id={`container-${chartId}`}
      className="bg-[#111827] rounded-md border border-[#1E293B] p-5 sm:p-6 flex flex-col relative transition-all duration-200 hover:border-[#334155] shadow-xl shadow-black/50"
    >
      {/* Header section */}
      <div className="flex items-start justify-between gap-4 mb-3 border-b border-[#1E293B] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg sm:text-xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
              {title}
            </h3>
            {isDualSeries && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#1E293B] text-[#94A3B8] rounded-sm border border-[#334155] uppercase tracking-widest">
                Sobreposto
              </span>
            )}
            {!isDualSeries && showFemale && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#F43F5E]/15 text-[#FB7185] rounded-sm border border-[#F43F5E]/40 uppercase tracking-widest">
                Feminino
              </span>
            )}
            {!isDualSeries && showMale && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#38BDF8]/15 text-[#7DD3FC] rounded-sm border border-[#38BDF8]/40 uppercase tracking-widest">
                Masculino
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-[#94A3B8] italic mt-0.5">{subtitle}</p>}
        </div>

        <button
          onClick={handleExport}
          title="Exportar gráfico como vetor SVG"
          className="p-1.5 rounded-sm border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] transition-colors text-xs flex items-center gap-1.5 font-medium tracking-wider uppercase text-[10px]"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{copied ? 'Baixado' : 'SVG'}</span>
        </button>
      </div>

      {/* Legend */}
      <RadarLegend
        showFemale={showFemale}
        showMale={showMale}
        showBenchmark={showBenchmark}
        hoveredSeries={hoveredSeries}
        onHoverSeries={setHoveredSeries}
        viewMode={viewMode}
      />

      {/* SVG Canvas */}
      <div className="relative">
        <RadarSvgCanvas
          id={chartId}
          dataPoints={dataPoints}
          viewMode={viewMode}
          showFemale={showFemale}
          showMale={showMale}
          showBenchmark={showBenchmark}
          hoveredPoint={hoveredPoint}
          hoveredSeries={hoveredSeries}
          selectedTraitId={selectedTraitId}
          height={height}
          onHoverPoint={setHoveredPoint}
          onHoverSeries={setHoveredSeries}
          onSelectTrait={onSelectTrait}
        />

        <RadarTooltip
          hoveredPoint={hoveredPoint}
          showFemale={showFemale}
          showMale={showMale}
          isDualSeries={isDualSeries}
        />
      </div>

      {/* Footer Metrics */}
      <div className="mt-3 pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>
          <span className="text-[11px]">Escala: 0–100 (50 = Mediana Mundial)</span>
        </div>
        {onSelectTrait && traits.length > 0 && (
          <button
            onClick={() => onSelectTrait(traits[0].id)}
            className="text-[#94A3B8] hover:text-[#F8FAFC] font-medium flex items-center gap-1 text-[11px] uppercase tracking-wider"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver detalhes</span>
          </button>
        )}
      </div>
    </div>
  );
};
