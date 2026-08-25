import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, Check } from 'lucide-react';
import { LanguageCode } from '../../types';

interface LanguageSelectorProps {
  variant?: 'buttons' | 'dropdown' | 'compact';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'buttons' }) => {
  const { language, setLanguage, languageOptions } = useLanguage();

  return (
    <div
      id="language-selector"
      className="bg-[#111827] p-1 rounded-md flex items-center border border-[#1E293B] shadow-inner"
      role="group"
      aria-label="Seleção de Idioma / Language Selection"
    >
      <div className="hidden sm:flex items-center gap-1.5 pl-2 pr-1 text-[#64748B]">
        <Globe className="w-3.5 h-3.5" />
      </div>

      <div className="flex items-center gap-1">
        {languageOptions.map((opt) => {
          const isActive = language === opt.id;

          return (
            <button
              key={opt.id}
              id={`btn-lang-${opt.id}`}
              onClick={() => setLanguage(opt.id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                isActive
                  ? 'bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/30 font-semibold'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B]'
              }`}
              title={`${opt.label} (${opt.nativeName})`}
            >
              <span className="text-xs">{opt.flag}</span>
              <span className="tracking-wide text-[11px] sm:text-xs">{opt.label}</span>
              {isActive && <Check className="w-3 h-3 text-white ml-0.5 hidden md:inline" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
