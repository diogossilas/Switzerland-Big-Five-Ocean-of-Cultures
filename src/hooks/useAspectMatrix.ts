import { useState, useMemo } from 'react';
import { AspectMatrixRow, BigFiveTrait } from '../types';
import { PsychometricsRepository } from '../services/psychometricsRepository';

export type SortKey = 'name' | 'female' | 'male' | 'delta';
export type SortOrder = 'asc' | 'desc';

export function useAspectMatrix(traits: BigFiveTrait[]) {
  const [filterTrait, setFilterTrait] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('delta');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allAspects = useMemo(() => {
    return PsychometricsRepository.getAllAspectRows();
  }, [traits]);

  const filteredAspects = useMemo(() => {
    let result = filterTrait === 'all'
      ? allAspects
      : allAspects.filter((a) => a.traitId === filterTrait);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.traitName.toLowerCase().includes(q) ||
          a.culturalNote.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q)
      );
    }

    return [...result].sort((a, b) => {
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
      return sortOrder === 'asc'
        ? (valA as number) - (valB as number)
        : (valB as number) - (valA as number);
    });
  }, [allAspects, filterTrait, sortKey, sortOrder, searchQuery]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  return {
    filterTrait,
    setFilterTrait,
    sortKey,
    sortOrder,
    toggleSort,
    searchQuery,
    setSearchQuery,
    filteredAspects,
    allAspectsCount: allAspects.length,
  };
}
