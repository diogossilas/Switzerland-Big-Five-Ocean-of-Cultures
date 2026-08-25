import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RadarDataPoint } from '../../types';
import { formatDelta } from '../../modules/psychometrics/calculator';
import { useLanguage } from '../../context/LanguageContext';

interface RadarTooltipProps {
  hoveredPoint: RadarDataPoint | null;
  showFemale: boolean;
  showMale: boolean;
  isDualSeries: boolean;
}

export const RadarTooltip: React.FC<RadarTooltipProps> = ({
  hoveredPoint,
  showFemale,
  showMale,
  isDualSeries,
}) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {hoveredPoint && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#0B0F17]/95 text-[#F8FAFC] text-xs rounded-md p-3.5 shadow-2xl border border-[#334155] backdrop-blur-md z-30 max-w-[320px] w-full"
        >
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 mb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E11D48]"></span>
              <span className="font-serif italic font-normal text-slate-100 text-sm">{hoveredPoint.name}</span>
            </div>
            <span className="text-[9px] text-[#94A3B8] uppercase tracking-[0.2em] font-semibold">
              {hoveredPoint.categoryName}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2">
            {showFemale && (
              <div className="bg-[#1F1318] border border-[#F43F5E]/30 rounded-sm p-2 flex flex-col">
                <span className="text-[10px] text-[#FB7185] uppercase tracking-wider font-semibold">{t.legendFemale}</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-base font-bold text-white font-mono">{hoveredPoint.female}</span>
                  <span className="text-[10px] text-[#94A3B8]">/ 100</span>
                </div>
              </div>
            )}

            {showMale && (
              <div className="bg-[#0D1E2D] border border-[#38BDF8]/30 rounded-sm p-2 flex flex-col">
                <span className="text-[10px] text-[#7DD3FC] uppercase tracking-wider font-semibold">{t.legendMale}</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-base font-bold text-white font-mono">{hoveredPoint.male}</span>
                  <span className="text-[10px] text-[#94A3B8]">/ 100</span>
                </div>
              </div>
            )}
          </div>

          {isDualSeries && (
            <div className="flex items-center justify-between text-[11px] bg-[#111827] rounded-sm px-2.5 py-1 mb-1.5 border border-[#1E293B]">
              <span className="text-[#94A3B8]">{t.legendDelta} (Δ):</span>
              <span
                className={`font-mono font-bold ${
                  hoveredPoint.female - hoveredPoint.male > 0
                    ? 'text-[#FB7185]'
                    : hoveredPoint.female - hoveredPoint.male < 0
                    ? 'text-[#7DD3FC]'
                    : 'text-[#94A3B8]'
                }`}
              >
                {formatDelta(hoveredPoint.female - hoveredPoint.male)} pts
              </span>
            </div>
          )}

          {hoveredPoint.aspectDesc && (
            <p className="text-[11px] text-[#94A3B8] italic border-t border-[#1E293B] pt-1.5 mt-1 leading-snug">
              "{hoveredPoint.aspectDesc}"
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
