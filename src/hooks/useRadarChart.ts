import { useState, useMemo } from 'react';
import { BigFiveTrait, ChartViewMode, RadarDataPoint } from '../types';
import { transformTraitsToRadarPoints } from '../modules/psychometrics/transformer';
import { exportSvgElement } from '../services/exportService';

interface UseRadarChartOptions {
  id?: string;
  title: string;
  traits: BigFiveTrait[];
  viewMode: ChartViewMode;
}

export function useRadarChart({ id, title, traits, viewMode }: UseRadarChartOptions) {
  const [hoveredPoint, setHoveredPoint] = useState<RadarDataPoint | null>(null);
  const [hoveredSeries, setHoveredSeries] = useState<'female' | 'male' | null>(null);
  const [copied, setCopied] = useState(false);

  const dataPoints = useMemo(() => {
    return transformTraitsToRadarPoints(traits, viewMode);
  }, [traits, viewMode]);

  const handleExport = () => {
    const svgId = id || `spider-${title.replace(/\s+/g, '-')}`;
    const success = exportSvgElement(svgId, `suica-big-five-${title}`);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return {
    dataPoints,
    hoveredPoint,
    setHoveredPoint,
    hoveredSeries,
    setHoveredSeries,
    copied,
    handleExport,
  };
}
