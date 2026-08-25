import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Layers, Cpu, Database, Eye } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface ArchitectureExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureExplainerModal: React.FC<ArchitectureExplainerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative bg-[#111827] border border-[#1E293B] rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 text-[#F8FAFC] p-6 sm:p-8"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1E293B] pb-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-sm bg-[#E11D48]/15 text-[#FB7185] text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5 border border-[#E11D48]/30">
                  <Layers className="w-3 h-3" />
                  {t.modalBadge}
                </div>
                <h3 className="text-xl sm:text-2xl font-serif italic font-normal text-white">
                  {t.modalTitle}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {t.modalSubtitle}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-sm bg-[#0B0F17] hover:bg-[#1E293B] text-[#94A3B8] hover:text-white border border-[#1E293B] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Phases Workflow: Brief -> Sketch -> Studio -> Modularização */}
            <div className="mb-6">
              <span className="text-[10px] font-bold text-[#FB7185] uppercase tracking-[0.2em] block mb-3">
                {t.modalWorkflowTitle}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* 1. Brief */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">01. Brief</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">{t.phase1Title}</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      {t.phase1Desc}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{t.phase1Status}</span>
                  </div>
                </div>

                {/* 2. Sketch */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">02. Sketch</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">{t.phase2Title}</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      {t.phase2Desc}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{t.phase2Status}</span>
                  </div>
                </div>

                {/* 3. Studio */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">03. Studio</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">{t.phase3Title}</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      {t.phase3Desc}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{t.phase3Status}</span>
                  </div>
                </div>

                {/* 4. Modularização */}
                <div className="bg-[#0B0F17] border border-[#E11D48]/40 p-3.5 rounded-sm flex flex-col justify-between shadow-md shadow-[#E11D48]/10">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">04. Módulos</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">{t.phase4Title}</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      {t.phase4Desc}
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#FB7185] flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3 h-3 text-[#E11D48]" />
                    <span>{t.phase4Status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modular Units Breakdown (Separation of Concerns) */}
            <div className="space-y-3 border-t border-[#1E293B] pt-5">
              <span className="text-[10px] font-bold text-[#FB7185] uppercase tracking-[0.2em] block mb-2">
                {t.unitsTitle}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Unit 1: Types & Domain */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="w-4 h-4 text-[#FB7185]" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      {t.unitDomainTitle}
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {t.unitDomainDesc}
                  </p>
                </div>

                {/* Unit 2: Geometry & Math Engine */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Cpu className="w-4 h-4 text-[#7DD3FC]" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      {t.unitMathTitle}
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {t.unitMathDesc}
                  </p>
                </div>

                {/* Unit 3: Hooks & State Layer */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Layers className="w-4 h-4 text-emerald-400" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      {t.unitStateTitle}
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {t.unitStateDesc}
                  </p>
                </div>

                {/* Unit 4: Presentation & UI Studio */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Eye className="w-4 h-4 text-amber-400" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      {t.unitUiTitle}
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    {t.unitUiDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 pt-4 border-t border-[#1E293B] flex items-center justify-between">
              <span className="text-[11px] text-[#64748B]">
                {t.modalFooterNote}
              </span>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
              >
                {t.modalBtnClose}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
