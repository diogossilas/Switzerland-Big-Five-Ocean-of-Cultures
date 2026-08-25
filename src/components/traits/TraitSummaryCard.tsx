import React from 'react';
import { BigFiveTrait } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface TraitSummaryCardProps {
  traits: BigFiveTrait[];
}

export const TraitSummaryCard: React.FC<TraitSummaryCardProps> = ({ traits }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#111827] text-[#F8FAFC] rounded-md p-5 sm:p-6 border border-[#1E293B] shadow-xl shadow-black/40 flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold text-[#FB7185] uppercase tracking-[0.2em] block mb-1">
          {t.summaryCardBadge}
        </span>
        <h4 className="text-lg font-serif italic text-white mb-2">{t.summaryCardTitle}</h4>
        <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
          {t.summaryCardDesc}
        </p>
      </div>

      <div className="space-y-2 pt-3 border-t border-[#1E293B] text-xs">
        {traits.map((tItem) => (
          <div key={tItem.id} className="flex items-center justify-between text-[#94A3B8]">
            <span>{tItem.name}:</span>
            <span className="font-bold text-white font-mono">{tItem.average} / 100</span>
          </div>
        ))}
      </div>
    </div>
  );
};
