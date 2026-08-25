import { useState, useCallback } from 'react';

export function useTraitSelection() {
  const [selectedTraitId, setSelectedTraitId] = useState<string | null>(null);

  const selectTrait = useCallback((traitId: string) => {
    setSelectedTraitId((prev) => {
      const next = prev === traitId ? null : traitId;
      if (next) {
        // Smooth scroll to card
        setTimeout(() => {
          const elem = document.getElementById(`trait-card-${traitId}`);
          if (elem) {
            elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 50);
      }
      return next;
    });
  }, []);

  return {
    selectedTraitId,
    selectTrait,
  };
}
