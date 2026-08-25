import { BigFiveTrait, AspectScore } from '../../types';

/**
 * Calculates psychometric delta between Female and Male scores.
 */
export function calculateGenderDelta(female: number, male: number): number {
  return Math.round((female - male) * 10) / 10;
}

/**
 * Calculates average of an array of numbers.
 */
export function calculateMean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, curr) => acc + curr, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

/**
 * Computes national summary metrics for the header dashboard.
 */
export function calculateNationalAggregates(traits: BigFiveTrait[]) {
  const femaleAverage = calculateMean(traits.map((t) => t.female));
  const maleAverage = calculateMean(traits.map((t) => t.male));
  const nationalAverage = calculateMean(traits.map((t) => t.average));

  // Find largest gender divergence
  let maxDivergenceTrait = traits[0];
  let maxDeltaAbs = 0;

  traits.forEach((t) => {
    const absDelta = Math.abs(t.female - t.male);
    if (absDelta > maxDeltaAbs) {
      maxDeltaAbs = absDelta;
      maxDivergenceTrait = t;
    }
  });

  return {
    femaleAverage,
    maleAverage,
    nationalAverage,
    maxDivergenceTrait,
    maxDeltaAbs,
  };
}

/**
 * Formats a delta value with appropriate sign (+/-).
 */
export function formatDelta(delta: number): string {
  if (delta > 0) return `+${delta}`;
  return `${delta}`;
}
