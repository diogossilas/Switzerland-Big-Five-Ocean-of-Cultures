import { BigFiveTrait, ChartViewMode, RadarDataPoint } from '../../types';

/**
 * Transforms domain traits into normalized radar data points based on selected view mode (5 Traits vs 10 Aspects).
 */
export function transformTraitsToRadarPoints(
  traits: BigFiveTrait[],
  viewMode: ChartViewMode
): RadarDataPoint[] {
  if (viewMode === 'bigFive') {
    return traits.map((trait) => ({
      id: trait.id,
      name: trait.name,
      traitId: trait.id,
      female: trait.female,
      male: trait.male,
      globalBaseline: trait.globalBaseline,
      categoryName: trait.name,
      aspectDesc: trait.summary,
    }));
  }

  // 10 Aspects BFAS mode
  const points: RadarDataPoint[] = [];
  traits.forEach((trait) => {
    trait.aspects.forEach((aspect) => {
      points.push({
        id: aspect.id,
        name: aspect.name,
        traitId: trait.id,
        female: aspect.female,
        male: aspect.male,
        globalBaseline: 50,
        categoryName: trait.name,
        aspectDesc: aspect.description,
      });
    });
  });

  return points;
}
