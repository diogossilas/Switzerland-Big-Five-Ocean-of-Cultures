import React from 'react';
import { CulturalFoundation } from '../../types';
import {
  Clock,
  Scale,
  Shield,
  Heart,
  Sparkles,
  Users,
  CheckCircle2,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  ClockCheck: <Clock className="w-4 h-4 text-[#FB7185]" />,
  Scale: <Scale className="w-4 h-4 text-[#FB7185]" />,
  ShieldCheck: <Shield className="w-4 h-4 text-[#FB7185]" />,
  HeartPulse: <Heart className="w-4 h-4 text-[#FB7185]" />,
  Sparkles: <Sparkles className="w-4 h-4 text-[#FB7185]" />,
  Users: <Users className="w-4 h-4 text-[#FB7185]" />,
};

interface FoundationCardProps {
  foundation: CulturalFoundation;
}

export const FoundationCard: React.FC<FoundationCardProps> = ({ foundation }) => {
  return (
    <div
      id={`foundation-${foundation.id}`}
      className="bg-[#111827] rounded-md border border-[#1E293B] p-5 shadow-xl shadow-black/40 hover:border-[#334155] transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="w-8 h-8 rounded-sm bg-[#0B0F17] border border-[#1E293B] flex items-center justify-center">
            {iconMap[foundation.iconName] || <Sparkles className="w-4 h-4 text-[#94A3B8]" />}
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm bg-[#0B0F17] text-[#94A3B8] border border-[#1E293B] uppercase tracking-wider">
            {foundation.scoreSummary}
          </span>
        </div>

        <h4 className="text-base font-serif italic text-[#F8FAFC] mb-1.5 leading-snug">{foundation.title}</h4>
        <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">{foundation.description}</p>
      </div>

      <div className="pt-3 border-t border-[#1E293B]">
        <ul className="space-y-1.5">
          {foundation.bulletPoints.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8] leading-snug">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E11D48] shrink-0 mt-0.5" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
