import { BIG_FIVE_TRAITS, CULTURAL_FOUNDATIONS, METHODOLOGICAL_REFERENCES } from '../data/swissData';
import { BigFiveTrait, CulturalFoundation, MethodologicalReference, AspectMatrixRow } from '../types';

/**
 * Repository module providing structured access to Swiss psychometric data and metadata.
 */
export const PsychometricsRepository = {
  getAllTraits(): BigFiveTrait[] {
    return BIG_FIVE_TRAITS;
  },

  getTraitById(id: string): BigFiveTrait | undefined {
    return BIG_FIVE_TRAITS.find((t) => t.id === id);
  },

  getAllFoundations(): CulturalFoundation[] {
    return CULTURAL_FOUNDATIONS;
  },

  getMethodologicalReferences(): MethodologicalReference[] {
    return METHODOLOGICAL_REFERENCES;
  },

  getAllAspectRows(): AspectMatrixRow[] {
    const rows: AspectMatrixRow[] = [];
    BIG_FIVE_TRAITS.forEach((t) => {
      t.aspects.forEach((asp) => {
        rows.push({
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
    return rows;
  },
};
