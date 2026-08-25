import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Layers, Cpu, Database, Eye, ShieldCheck, ArrowRight } from 'lucide-react';

interface ArchitectureExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureExplainerModal: React.FC<ArchitectureExplainerModalProps> = ({
  isOpen,
  onClose,
}) => {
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
                  Arquitetura de Software & Design Modular
                </div>
                <h3 className="text-xl sm:text-2xl font-serif italic font-normal text-white">
                  Separação de Responsabilidades (SoC) & Fluxo Arquitetural
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Mapeamento conceitual do ciclo <strong className="text-white font-medium">Brief → Sketch → Studio → Modularização</strong>.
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
                Pipeline de Engenharia & Design
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* 1. Brief */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">01. Brief</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">Requisitos & Escopo</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      Definição da taxonomia Big Five, 10 aspectos BFAS e escores transculturais suíços.
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Domínio Definido</span>
                  </div>
                </div>

                {/* 2. Sketch */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">02. Sketch</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">Modelos & Geometria</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      Rascunho matemático dos eixos polares, polígonos radiais e contratos de tipos.
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Contratos & Tipos</span>
                  </div>
                </div>

                {/* 3. Studio */}
                <div className="bg-[#0B0F17] border border-[#1E293B] p-3.5 rounded-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">03. Studio</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">Render Visual & UI</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      Canvas interativo, renderização SVG dos 3 spider charts e tabelas comparativas.
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#64748B] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Interface Ativa</span>
                  </div>
                </div>

                {/* 4. Modularização */}
                <div className="bg-[#0B0F17] border border-[#E11D48]/40 p-3.5 rounded-sm flex flex-col justify-between shadow-md shadow-[#E11D48]/10">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#FB7185] uppercase">04. Módulos</span>
                    <h5 className="font-serif italic text-sm text-white mt-1">Desacoplamento SoC</h5>
                    <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                      Quebra em unidades coesas e independentes: tipos, geometria, cálculo, hooks e UI.
                    </p>
                  </div>
                  <div className="mt-2 text-[10px] text-[#FB7185] flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3 h-3 text-[#E11D48]" />
                    <span>Totalmente Modular</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modular Units Breakdown (Separation of Concerns) */}
            <div className="space-y-3 border-t border-[#1E293B] pt-5">
              <span className="text-[10px] font-bold text-[#FB7185] uppercase tracking-[0.2em] block mb-2">
                Unidades Coesas e Independentes do Sistema
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Unit 1: Types & Domain */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="w-4 h-4 text-[#FB7185]" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      Módulo de Domínio & Tipos
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    Define contratos imutáveis: <code className="text-[#FB7185]">BigFiveTrait</code>, <code className="text-[#FB7185]">AspectScore</code> e <code className="text-[#FB7185]">RadarDataPoint</code>.
                  </p>
                </div>

                {/* Unit 2: Geometry & Math Engine */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Cpu className="w-4 h-4 text-[#7DD3FC]" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      Motor de Geometria & Cálculo
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    Funções puras isoladas para trigonometria polar, caminhos poligonais SVG e cálculo de desvios <code className="text-[#7DD3FC]">Δ F - M</code>.
                  </p>
                </div>

                {/* Unit 3: Hooks & State Layer */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Layers className="w-4 h-4 text-emerald-400" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      Camada de Estado & Custom Hooks
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    Hooks dedicados (<code className="text-emerald-400">useRadarChart</code>, <code className="text-emerald-400">useAspectMatrix</code>, <code className="text-emerald-400">useTraitSelection</code>) que encapsulam interação sem poluir componentes.
                  </p>
                </div>

                {/* Unit 4: Presentation & UI Studio */}
                <div className="bg-[#0B0F17] p-3.5 rounded-sm border border-[#1E293B]">
                  <div className="flex items-center gap-2 mb-1">
                    <Eye className="w-4 h-4 text-amber-400" />
                    <h6 className="font-medium text-xs text-white uppercase tracking-wider">
                      Componentes Especializados de UI
                    </h6>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">
                    Componentes atômicos com responsabilidade única: <code className="text-amber-400">RadarSvgCanvas</code>, <code className="text-amber-400">RadarLegend</code>, <code className="text-amber-400">RadarTooltip</code> e <code className="text-amber-400">MatrixTableHeader</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 pt-4 border-t border-[#1E293B] flex items-center justify-between">
              <span className="text-[11px] text-[#64748B]">
                Arquitetura desacoplada • Manutenção previsível e testabilidade granular
              </span>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors"
              >
                Concluir Visualização
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
