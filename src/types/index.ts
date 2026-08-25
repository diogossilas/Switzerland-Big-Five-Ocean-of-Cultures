export * from './i18n';

export interface AspectScore {
  id: string;
  name: string;
  female: number;
  male: number;
  description: string;
  culturalNote: string;
}

export interface TraitColors {
  female: string;
  male: string;
  accent: string;
  bgLight: string;
}

export interface BigFiveTrait {
  id: string;
  name: string;
  shortName: string;
  englishName: string;
  female: number;
  male: number;
  average: number;
  globalBaseline: number; // 50 (World Median)
  delta: number; // Female - Male
  summary: string;
  culturalContext: string;
  aspects: [AspectScore, AspectScore];
  color: TraitColors;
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

export interface MethodologicalReference {
  title: string;
  desc: string;
}

export type ChartViewMode = 'bigFive' | 'aspects';
export type LayoutMode = 'grid' | 'tabs' | 'compareFocus';

export interface RadarDataPoint {
  id: string;
  name: string;
  traitId: string;
  female: number;
  male: number;
  globalBaseline: number;
  aspectDesc?: string;
  categoryName: string;
}

export interface RadarCoordinates {
  x: number;
  y: number;
  angle: number;
}

export interface AspectMatrixRow {
  traitId: string;
  traitName: string;
  id: string;
  name: string;
  female: number;
  male: number;
  delta: number;
  description: string;
  culturalNote: string;
}
