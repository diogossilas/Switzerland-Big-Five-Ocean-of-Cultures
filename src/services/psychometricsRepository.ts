import { MULTILINGUAL_TRAITS, MULTILINGUAL_FOUNDATIONS, MULTILINGUAL_REFERENCES } from '../data/translations/traitsData';
import { BIG_FIVE_TRAITS, CULTURAL_FOUNDATIONS, METHODOLOGICAL_REFERENCES } from '../data/swissData';
import { BigFiveTrait, CulturalFoundation, MethodologicalReference, AspectMatrixRow, LanguageCode } from '../types';

/**
 * Repository module providing structured access to Swiss psychometric data and metadata,
 * with full internationalization (i18n) support for de-CH (Swiss), pt-BR, and en.
 */
export const PsychometricsRepository = {
  getAllTraits(lang: LanguageCode = 'de-CH'): BigFiveTrait[] {
    return MULTILINGUAL_TRAITS[lang] || MULTILINGUAL_TRAITS['de-CH'] || BIG_FIVE_TRAITS;
  },

  getTraitById(id: string, lang: LanguageCode = 'de-CH'): BigFiveTrait | undefined {
    const traits = this.getAllTraits(lang);
    return traits.find((t) => t.id === id);
  },

  getAllFoundations(lang: LanguageCode = 'de-CH'): CulturalFoundation[] {
    return MULTILINGUAL_FOUNDATIONS[lang] || MULTILINGUAL_FOUNDATIONS['de-CH'] || CULTURAL_FOUNDATIONS;
  },

  getMethodologicalReferences(lang: LanguageCode = 'de-CH'): MethodologicalReference[] {
    return MULTILINGUAL_REFERENCES[lang] || MULTILINGUAL_REFERENCES['de-CH'] || METHODOLOGICAL_REFERENCES;
  },

  getAllAspectRows(lang: LanguageCode = 'de-CH'): AspectMatrixRow[] {
    const traits = this.getAllTraits(lang);
    const rows: AspectMatrixRow[] = [];
    traits.forEach((t) => {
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
