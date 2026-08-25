import React from 'react';
import { BigFiveTrait } from '../../types';
import { Search } from 'lucide-react';

interface MatrixTableHeaderProps {
  traits: BigFiveTrait[];
  filterTrait: string;
  onFilterChange: (traitId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalFiltered: number;
}

export const MatrixTableHeader: React.FC<MatrixTableHeaderProps> = ({
  traits,
  filterTrait,
  onFilterChange,
  searchQuery,
  onSearchChange,
  totalFiltered,
}) => {
  return (
    <div className="p-5 sm:p-6 border-b border-[#1E293B] flex flex-wrap items-center justify-between gap-4 bg-[#0B0F17]/90">
      <div>
        <div className="flex items-center gap-2">
          <h4 className="text-lg sm:text-xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
            Matriz Comparativa dos 10 Aspectos BFAS
          </h4>
          <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#1E293B] text-[#94A3B8] rounded-sm border border-[#334155]">
            {totalFiltered} itens
          </span>
        </div>
        <p className="text-xs text-[#94A3B8] mt-0.5">
          Diferenciação precisa entre sexos com escores normalizados e desvios em relação à mediana global (50).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filtrar aspecto..."
            className="bg-[#111827] border border-[#1E293B] focus:border-[#E11D48] text-[#F8FAFC] text-xs rounded-sm pl-8 pr-3 py-1.5 outline-none transition-colors w-40 sm:w-48 placeholder:text-[#64748B]"
          />
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          <button
            onClick={() => onFilterChange('all')}
            className={`px-3 py-1 rounded-sm text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-colors ${
              filterTrait === 'all'
                ? 'bg-[#E11D48] text-white font-semibold shadow-sm'
                : 'bg-[#1E293B] text-[#94A3B8] border border-[#334155] hover:text-[#F8FAFC]'
            }`}
          >
            Todos (10)
          </button>
          {traits.map((t) => (
            <button
              key={t.id}
              onClick={() => onFilterChange(t.id)}
              className={`px-3 py-1 rounded-sm text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-colors ${
                filterTrait === t.id
                  ? 'bg-[#E11D48] text-white font-semibold shadow-sm'
                  : 'bg-[#1E293B] text-[#94A3B8] border border-[#334155] hover:text-[#F8FAFC]'
              }`}
            >
              {t.shortName}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
