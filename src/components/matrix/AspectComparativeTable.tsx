import React from 'react';
import { BigFiveTrait } from '../../types';
import { useAspectMatrix } from '../../hooks/useAspectMatrix';
import { MatrixTableHeader } from './MatrixTableHeader';
import { ArrowUpDown, TrendingDown, TrendingUp } from 'lucide-react';
import { formatDelta } from '../../modules/psychometrics/calculator';
import { useLanguage } from '../../context/LanguageContext';

export interface AspectComparativeTableProps {
  traits: BigFiveTrait[];
}

export const AspectComparativeTable: React.FC<AspectComparativeTableProps> = ({ traits }) => {
  const { t } = useLanguage();
  const {
    filterTrait,
    setFilterTrait,
    toggleSort,
    searchQuery,
    setSearchQuery,
    filteredAspects,
  } = useAspectMatrix(traits);

  return (
    <div className="bg-[#111827] rounded-md border border-[#1E293B] shadow-xl shadow-black/50 overflow-hidden">
      {/* Table Header Controls */}
      <MatrixTableHeader
        traits={traits}
        filterTrait={filterTrait}
        onFilterChange={setFilterTrait}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalFiltered={filteredAspects.length}
      />

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0B0F17] border-b border-[#1E293B] text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
              <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => toggleSort('name')}>
                <div className="flex items-center gap-1">
                  <span>{t.tableColAspect}</span>
                  <ArrowUpDown className="w-3 h-3 text-[#64748B]" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('female')}
              >
                <div className="flex items-center justify-center gap-1 text-[#FB7185]">
                  <span className="w-2 h-2 rounded-full bg-[#F43F5E]"></span>
                  <span>{t.tableColFemale}</span>
                  <ArrowUpDown className="w-3 h-3 text-[#FB7185]/70" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('male')}
              >
                <div className="flex items-center justify-center gap-1 text-[#7DD3FC]">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                  <span>{t.tableColMale}</span>
                  <ArrowUpDown className="w-3 h-3 text-[#38BDF8]/70" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('delta')}
              >
                <div className="flex items-center justify-center gap-1">
                  <span>{t.tableColDelta}</span>
                  <ArrowUpDown className="w-3 h-3 text-[#64748B]" />
                </div>
              </th>
              <th className="py-3 px-4">{t.tableColContext}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B] text-xs">
            {filteredAspects.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#64748B]">
                  {t.tableNoResults}
                </td>
              </tr>
            ) : (
              filteredAspects.map((asp) => {
                const isFemaleHigher = asp.delta > 0;
                const isMaleHigher = asp.delta < 0;

                return (
                  <tr key={asp.id} className="hover:bg-[#1E293B]/50 transition-colors">
                    <td className="py-3.5 px-4 font-normal text-[#F8FAFC]">
                      <div className="flex flex-col">
                        <span className="text-sm font-serif italic">{asp.name}</span>
                        <span className="text-[10px] text-[#64748B] uppercase tracking-wider">{asp.traitName}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center justify-center font-mono font-bold text-sm px-2.5 py-1 rounded-sm bg-[#1F1318] text-[#FB7185] border border-[#F43F5E]/30">
                        {asp.female}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center justify-center font-mono font-bold text-sm px-2.5 py-1 rounded-sm bg-[#0D1E2D] text-[#7DD3FC] border border-[#38BDF8]/30">
                        {asp.male}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex items-center gap-1 font-mono font-bold text-xs px-2 py-0.5 rounded-sm">
                        {isFemaleHigher ? (
                          <span className="text-[#FB7185] bg-[#1F1318] border border-[#F43F5E]/40 px-2 py-0.5 rounded-sm flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> {formatDelta(asp.delta)} (F)
                          </span>
                        ) : isMaleHigher ? (
                          <span className="text-[#7DD3FC] bg-[#0D1E2D] border border-[#38BDF8]/40 px-2 py-0.5 rounded-sm flex items-center gap-1">
                            <TrendingDown className="w-3 h-3" /> {formatDelta(asp.delta)} (M)
                          </span>
                        ) : (
                          <span className="text-[#94A3B8] bg-[#1E293B] border border-[#334155] px-2 py-0.5 rounded-sm">{t.tableEqualBadge}</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[#94A3B8] text-xs max-w-xs sm:max-w-md">
                      <p className="leading-snug italic">"{asp.culturalNote}"</p>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
