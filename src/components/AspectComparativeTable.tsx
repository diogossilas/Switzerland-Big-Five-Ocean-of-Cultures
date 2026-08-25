import React, { useState } from 'react';
import { BigFiveTrait } from '../types';
import { ArrowUpDown, TrendingDown, TrendingUp } from 'lucide-react';

interface AspectComparativeTableProps {
  traits: BigFiveTrait[];
}

export const AspectComparativeTable: React.FC<AspectComparativeTableProps> = ({ traits }) => {
  const [filterTrait, setFilterTrait] = useState<string>('all');
  const [sortKey, setSortKey] = useState<'name' | 'female' | 'male' | 'delta'>('delta');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Flatten all aspects
  const allAspects = React.useMemo(() => {
    const list: Array<{
      traitId: string;
      traitName: string;
      id: string;
      name: string;
      female: number;
      male: number;
      delta: number;
      description: string;
      culturalNote: string;
    }> = [];

    traits.forEach((t) => {
      t.aspects.forEach((asp) => {
        list.push({
          traitId: t.id,
          traitName: t.name,
          id: asp.id,
          name: asp.name,
          female: asp.female,
          male: asp.male,
          delta: asp.female - asp.male,
          description: asp.description,
          culturalNote: asp.culturalNote,
        });
      });
    });

    return list;
  }, [traits]);

  const filteredAspects = React.useMemo(() => {
    let result = filterTrait === 'all' ? allAspects : allAspects.filter((a) => a.traitId === filterTrait);

    result = [...result].sort((a, b) => {
      let valA: number | string = a[sortKey];
      let valB: number | string = b[sortKey];

      if (sortKey === 'delta') {
        valA = Math.abs(a.delta);
        valB = Math.abs(b.delta);
      }

      if (typeof valA === 'string') {
        return sortOrder === 'asc'
          ? (valA as string).localeCompare(valB as string)
          : (valB as string).localeCompare(valA as string);
      }
      return sortOrder === 'asc' ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    });

    return result;
  }, [allAspects, filterTrait, sortKey, sortOrder]);

  const toggleSort = (key: 'name' | 'female' | 'male' | 'delta') => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  return (
    <div className="bg-[#111827] rounded-md border border-[#1E293B] shadow-xl shadow-black/50 overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-5 sm:p-6 border-b border-[#1E293B] flex flex-wrap items-center justify-between gap-4 bg-[#0B0F17]/90">
        <div>
          <h4 className="text-lg sm:text-xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
            Matriz Comparativa dos 10 Aspectos BFAS
          </h4>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Diferenciação precisa entre sexos com escores normalizados e desvios em relação à mediana global (50).
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          <button
            onClick={() => setFilterTrait('all')}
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
              onClick={() => setFilterTrait(t.id)}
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

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0B0F17] border-b border-[#1E293B] text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
              <th className="py-3 px-4 cursor-pointer hover:text-white" onClick={() => toggleSort('name')}>
                <div className="flex items-center gap-1">
                  <span>Aspecto & Traço</span>
                  <ArrowUpDown className="w-3 h-3 text-[#64748B]" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('female')}
              >
                <div className="flex items-center justify-center gap-1 text-[#FB7185]">
                  <span className="w-2 h-2 rounded-full bg-[#F43F5E]"></span>
                  <span>Feminino (0-100)</span>
                  <ArrowUpDown className="w-3 h-3 text-[#FB7185]/70" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('male')}
              >
                <div className="flex items-center justify-center gap-1 text-[#7DD3FC]">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                  <span>Masculino (0-100)</span>
                  <ArrowUpDown className="w-3 h-3 text-[#38BDF8]/70" />
                </div>
              </th>
              <th
                className="py-3 px-4 text-center cursor-pointer hover:text-white"
                onClick={() => toggleSort('delta')}
              >
                <div className="flex items-center justify-center gap-1">
                  <span>Diferença (Δ F - M)</span>
                  <ArrowUpDown className="w-3 h-3 text-[#64748B]" />
                </div>
              </th>
              <th className="py-3 px-4">Interpretação e Contexto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E293B] text-xs">
            {filteredAspects.map((asp) => {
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
                          <TrendingUp className="w-3 h-3" /> +{asp.delta} (F)
                        </span>
                      ) : isMaleHigher ? (
                        <span className="text-[#7DD3FC] bg-[#0D1E2D] border border-[#38BDF8]/40 px-2 py-0.5 rounded-sm flex items-center gap-1">
                          <TrendingDown className="w-3 h-3" /> {asp.delta} (M)
                        </span>
                      ) : (
                        <span className="text-[#94A3B8] bg-[#1E293B] border border-[#334155] px-2 py-0.5 rounded-sm">0 (Igual)</span>
                      )}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-[#94A3B8] text-xs max-w-xs sm:max-w-md">
                    <p className="leading-snug italic">"{asp.culturalNote}"</p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};


