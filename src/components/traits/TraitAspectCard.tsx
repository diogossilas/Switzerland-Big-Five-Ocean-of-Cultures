import React, { useState } from 'react';
import { BigFiveTrait } from '../../types';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AspectDetailCard } from './AspectDetailCard';
import { formatDelta } from '../../modules/psychometrics/calculator';
import { useLanguage } from '../../context/LanguageContext';

export interface TraitAspectCardProps {
  trait: BigFiveTrait;
  isSelected?: boolean;
  onSelect?: () => void;
}

export const TraitAspectCard: React.FC<TraitAspectCardProps> = ({
  trait,
  isSelected = false,
  onSelect,
}) => {
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();
  const delta = trait.female - trait.male;

  return (
    <div
      id={`trait-card-${trait.id}`}
      className={`bg-[#111827] rounded-md border transition-all duration-200 overflow-hidden ${
        isSelected
          ? 'border-[#E11D48] shadow-lg shadow-[#E11D48]/15 ring-1 ring-[#E11D48]/50'
          : 'border-[#1E293B] hover:border-[#334155] shadow-md shadow-black/40'
      }`}
    >
      {/* Top Header */}
      <div className="p-5 sm:p-6 pb-4 cursor-pointer" onClick={onSelect}>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-serif italic text-[#F8FAFC] font-normal tracking-tight">
                {trait.name}
              </h4>
              <span className="text-[11px] font-mono text-[#94A3B8]">({trait.englishName})</span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">{trait.summary}</p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-sm text-[11px] font-mono font-bold uppercase tracking-wider ${
                trait.average >= 70
                  ? 'bg-[#E11D48]/20 text-[#FB7185] border border-[#E11D48]/40'
                  : trait.average <= 45
                  ? 'bg-[#1E293B] text-[#94A3B8] border border-[#334155]'
                  : 'bg-[#1E293B]/60 text-[#F8FAFC] border border-[#334155]'
              }`}
            >
              Ø CH: {trait.average}
            </span>
          </div>
        </div>

        {/* Comparison Bar: Female vs Male vs Baseline 50 */}
        <div className="space-y-2.5 bg-[#0B0F17] rounded-sm p-3.5 border border-[#1E293B]">
          {/* Female Bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-[#FB7185] flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#F43F5E]"></span>
                {t.legendFemale}
              </span>
              <span className="font-mono font-bold text-[#FB7185]">{trait.female} / 100</span>
            </div>
            <div className="relative h-2 bg-[#1E293B] rounded-sm overflow-hidden border border-[#334155]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${trait.female}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#BE123C] to-[#F43F5E] rounded-sm"
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#64748B] z-10"
                style={{ left: '50%' }}
                title={t.legendBenchmark}
              />
            </div>
          </div>

          {/* Male Bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-[#7DD3FC] flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                {t.legendMale}
              </span>
              <span className="font-mono font-bold text-[#7DD3FC]">{trait.male} / 100</span>
            </div>
            <div className="relative h-2 bg-[#1E293B] rounded-sm overflow-hidden border border-[#334155]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${trait.male}%` }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                className="h-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] rounded-sm"
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#64748B] z-10"
                style={{ left: '50%' }}
                title={t.legendBenchmark}
              />
            </div>
          </div>

          {/* Micro Legend */}
          <div className="flex items-center justify-between text-[10px] text-[#64748B] pt-1 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <span className="w-2 h-0.5 bg-[#64748B]"></span> {t.legendBenchmark}
            </span>
            <span className="font-medium">
              {t.legendDelta}:{' '}
              <strong className={delta > 0 ? 'text-[#FB7185]' : delta < 0 ? 'text-[#7DD3FC]' : 'text-[#94A3B8]'}>
                {formatDelta(delta)} pts
              </strong>
            </span>
          </div>
        </div>

        {/* Cultural Context Insight */}
        <div className="mt-3 text-xs text-[#94A3B8] leading-relaxed bg-[#0B0F17]/70 border border-[#1E293B] rounded-sm p-3">
          <strong className="text-[#F8FAFC] font-serif italic text-sm font-normal block mb-0.5">
            {t.foundationsTitle}:
          </strong>
          {trait.culturalContext}
        </div>
      </div>

      {/* Aspects Sub-Section Toggle */}
      <div className="border-t border-[#1E293B] bg-[#0B0F17]/90 p-4 sm:px-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[#94A3B8] hover:text-[#F8FAFC] py-1 transition-colors uppercase tracking-wider text-[11px]"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
            {t.btn10Aspects}: {trait.aspects[0].name} vs {trait.aspects[1].name}
          </span>
          <span className="flex items-center gap-1 text-[#64748B] font-normal normal-case">
            {expanded ? t.btnCollapseAspects : t.btnExpandAspects}
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {/* Expandable Aspects Grid */}
        <AnimatePresence>
          {(expanded || isSelected) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3">
                {trait.aspects.map((aspect) => (
                  <AspectDetailCard key={aspect.id} aspect={aspect} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
