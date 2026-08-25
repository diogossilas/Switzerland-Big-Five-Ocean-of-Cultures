import React from 'react';
import { AspectScore } from '../../types';
import { formatDelta } from '../../modules/psychometrics/calculator';
import { useLanguage } from '../../context/LanguageContext';

interface AspectDetailCardProps {
  aspect: AspectScore;
}

export const AspectDetailCard: React.FC<AspectDetailCardProps> = ({ aspect }) => {
  const { t } = useLanguage();
  const aspectDelta = aspect.female - aspect.male;

  return (
    <div className="bg-[#111827] rounded-sm border border-[#1E293B] p-3.5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h5 className="font-serif italic text-[#F8FAFC] text-sm">{aspect.name}</h5>
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded-sm font-semibold ${
              aspectDelta > 0
                ? 'bg-[#F43F5E]/20 text-[#FB7185] border border-[#F43F5E]/40'
                : aspectDelta < 0
                ? 'bg-[#38BDF8]/20 text-[#7DD3FC] border border-[#38BDF8]/40'
                : 'bg-[#1E293B] text-[#94A3B8] border border-[#334155]'
            }`}
          >
            Δ {formatDelta(aspectDelta)}
          </span>
        </div>

        <p className="text-[11px] text-[#94A3B8] mb-2 leading-relaxed">{aspect.description}</p>
      </div>

      <div className="pt-2 border-t border-[#1E293B]">
        <div className="grid grid-cols-2 gap-2 text-center mb-2">
          <div className="bg-[#1F1318] rounded-sm py-1 px-2 border border-[#F43F5E]/30">
            <span className="text-[9px] text-[#FB7185] uppercase tracking-wider block">{t.legendFemale}</span>
            <span className="text-sm font-bold font-mono text-white">{aspect.female}</span>
          </div>
          <div className="bg-[#0D1E2D] rounded-sm py-1 px-2 border border-[#38BDF8]/30">
            <span className="text-[9px] text-[#7DD3FC] uppercase tracking-wider block">{t.legendMale}</span>
            <span className="text-sm font-bold font-mono text-white">{aspect.male}</span>
          </div>
        </div>
        <p className="text-[11px] text-[#64748B] italic leading-snug">
          "{aspect.culturalNote}"
        </p>
      </div>
    </div>
  );
};
