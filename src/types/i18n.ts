export type LanguageCode = 'de-CH' | 'pt-BR' | 'en';

export interface LanguageOption {
  id: LanguageCode;
  label: string;
  flag: string;
  nativeName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'de-CH', label: 'Suíço', nativeName: 'Deutsch (Schweiz)', flag: '🇨🇭' },
  { id: 'pt-BR', label: 'pt-Br', nativeName: 'Português (Brasil)', flag: '🇧🇷' },
  { id: 'en', label: 'Inglês', nativeName: 'English', flag: '🇬🇧' },
];
