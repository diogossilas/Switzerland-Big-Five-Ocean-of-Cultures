import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { LanguageCode, LanguageOption, LANGUAGE_OPTIONS, BigFiveTrait, CulturalFoundation, MethodologicalReference } from '../types';
import { UI_TRANSLATIONS, UIStrings } from '../data/translations/uiStrings';
import { PsychometricsRepository } from '../services/psychometricsRepository';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: UIStrings;
  traits: BigFiveTrait[];
  foundations: CulturalFoundation[];
  references: MethodologicalReference[];
  languageOptions: LanguageOption[];
  currentOption: LanguageOption;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: LanguageCode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
  defaultLanguage = 'de-CH', // Default language is Swiss as requested
}) => {
  const [language, setLanguage] = useState<LanguageCode>(defaultLanguage);

  const t = useMemo(() => {
    return UI_TRANSLATIONS[language] || UI_TRANSLATIONS['de-CH'];
  }, [language]);

  const traits = useMemo(() => {
    return PsychometricsRepository.getAllTraits(language);
  }, [language]);

  const foundations = useMemo(() => {
    return PsychometricsRepository.getAllFoundations(language);
  }, [language]);

  const references = useMemo(() => {
    return PsychometricsRepository.getMethodologicalReferences(language);
  }, [language]);

  const currentOption = useMemo(() => {
    return LANGUAGE_OPTIONS.find((opt) => opt.id === language) || LANGUAGE_OPTIONS[0];
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      traits,
      foundations,
      references,
      languageOptions: LANGUAGE_OPTIONS,
      currentOption,
    }),
    [language, t, traits, foundations, references, currentOption]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
