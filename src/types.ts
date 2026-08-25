export interface AspectScore {
  id: string;
  name: string;
  female: number;
  male: number;
  description: string;
  culturalNote: string;
}

export interface BigFiveTrait {
  id: string;
  name: string;
  shortName: string;
  englishName: string;
  female: number;
  male: number;
  average: number;
  globalBaseline: number; // 50
  delta: number; // Female - Male
  summary: string;
  culturalContext: string;
  aspects: [AspectScore, AspectScore];
  color: {
    female: string;
    male: string;
    accent: string;
    bgLight: string;
  };
}

export interface CulturalFoundation {
  id: string;
  title: string;
  trait: string;
  scoreSummary: string;
  description: string;
  bulletPoints: string[];
  iconName: string;
}

export type ChartViewMode = 'bigFive' | 'aspects';
export type LayoutMode = 'grid' | 'tabs' | 'compareFocus';
