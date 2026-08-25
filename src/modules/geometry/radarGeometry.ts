import { RadarCoordinates } from '../../types';

export interface RadarGeometryOptions {
  size: number;
  center: number;
  radius: number;
  numAxes: number;
}

/**
 * Calculates default geometry parameters for a radar chart.
 */
export function createRadarGeometry(size: number = 460, numAxes: number = 5): RadarGeometryOptions {
  const center = size / 2;
  const radius = size * 0.38;
  return { size, center, radius, numAxes };
}

/**
 * Computes 2D Cartesian coordinates (x, y) and angle for a point given its index and score value.
 */
export function getRadarPointCoordinates(
  index: number,
  value: number,
  geometry: RadarGeometryOptions
): RadarCoordinates {
  const { center, radius, numAxes } = geometry;
  // Starting from top axis (-PI/2) and moving clockwise
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / numAxes;
  const clampedValue = Math.max(0, Math.min(100, value));
  const r = (clampedValue / 100) * radius;
  const x = center + r * Math.cos(angle);
  const y = center + r * Math.sin(angle);
  return { x, y, angle };
}

/**
 * Generates an SVG polygon `points` string from an array of numerical values (0–100).
 */
export function buildPolygonPointsString(
  values: number[],
  geometry: RadarGeometryOptions
): string {
  return values
    .map((val, idx) => {
      const { x, y } = getRadarPointCoordinates(idx, val, geometry);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');
}

/**
 * Standard grid concentric levels for Big Five psychometric charts.
 */
export const RADAR_GRID_LEVELS = [20, 40, 60, 80, 100];
