import React from 'react';
import { ChartViewMode, RadarDataPoint } from '../../types';
import {
  createRadarGeometry,
  getRadarPointCoordinates,
  buildPolygonPointsString,
  RADAR_GRID_LEVELS,
} from '../../modules/geometry/radarGeometry';

interface RadarSvgCanvasProps {
  id: string;
  dataPoints: RadarDataPoint[];
  viewMode: ChartViewMode;
  showFemale: boolean;
  showMale: boolean;
  showBenchmark: boolean;
  hoveredPoint: RadarDataPoint | null;
  hoveredSeries: 'female' | 'male' | null;
  selectedTraitId?: string | null;
  height: number;
  onHoverPoint: (point: RadarDataPoint | null) => void;
  onHoverSeries: (series: 'female' | 'male' | null) => void;
  onSelectTrait?: (traitId: string) => void;
}

export const RadarSvgCanvas: React.FC<RadarSvgCanvasProps> = ({
  id,
  dataPoints,
  viewMode,
  showFemale,
  showMale,
  showBenchmark,
  hoveredPoint,
  hoveredSeries,
  selectedTraitId,
  height,
  onHoverPoint,
  onHoverSeries,
  onSelectTrait,
}) => {
  const size = 460;
  const geometry = createRadarGeometry(size, dataPoints.length);
  const { center, radius, numAxes } = geometry;

  const isDualSeries = showFemale && showMale;

  // Paths
  const benchmarkValues = dataPoints.map(() => 50);
  const benchmarkPath = buildPolygonPointsString(benchmarkValues, geometry);

  const femaleValues = dataPoints.map((d) => d.female);
  const maleValues = dataPoints.map((d) => d.male);
  const femalePath = buildPolygonPointsString(femaleValues, geometry);
  const malePath = buildPolygonPointsString(maleValues, geometry);

  return (
    <div className="relative w-full flex items-center justify-center my-auto overflow-visible py-2">
      <svg
        id={id}
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[440px] h-auto select-none overflow-visible drop-shadow-[0_0_25px_rgba(0,0,0,0.7)]"
        style={{ maxHeight: height }}
      >
        <defs>
          <radialGradient id={`spiderGridGlowDark-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0B0F17" stopOpacity="0.3" />
          </radialGradient>

          <linearGradient id={`femaleGradDark-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id={`maleGradDark-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
          </linearGradient>

          <filter id={`crimsonGlow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F43F5E" floodOpacity="0.35" />
          </filter>

          <filter id={`blueGlow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38BDF8" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Background circular subtle fill */}
        <circle cx={center} cy={center} r={radius} fill={`url(#spiderGridGlowDark-${id})`} />

        {/* Concentric grid rings */}
        {RADAR_GRID_LEVELS.map((lvl) => {
          const points = dataPoints.map(() => lvl);
          const path = buildPolygonPointsString(points, geometry);
          return (
            <g key={`grid-level-${lvl}`}>
              <polygon
                points={path}
                fill="none"
                stroke={lvl === 100 ? '#334155' : '#1E293B'}
                strokeWidth={lvl === 100 ? 1.2 : 0.75}
                strokeDasharray={lvl === 100 ? undefined : '3,3'}
              />
              <text
                x={center + 4}
                y={center - (lvl / 100) * radius + (lvl === 100 ? 10 : 3)}
                fontSize="8.5"
                fill="#64748B"
                className="font-mono font-medium"
                dominantBaseline="middle"
              >
                {lvl}
              </text>
            </g>
          );
        })}

        {/* Benchmark line (50) */}
        {showBenchmark && (
          <g>
            <polygon
              points={benchmarkPath}
              fill="none"
              stroke="#64748B"
              strokeWidth={1.2}
              strokeDasharray="4,3"
              opacity={0.85}
            />
            <circle cx={center} cy={center - 0.5 * radius} r={1.5} fill="#94A3B8" />
          </g>
        )}

        {/* Radial axis lines */}
        {dataPoints.map((dp, idx) => {
          const { x, y } = getRadarPointCoordinates(idx, 100, geometry);
          const isSelected = selectedTraitId === dp.traitId;
          return (
            <line
              key={`axis-${dp.id}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke={isSelected ? '#E11D48' : '#1E293B'}
              strokeWidth={isSelected ? 1.5 : 0.8}
              strokeDasharray={isSelected ? undefined : '2,2'}
            />
          );
        })}

        {/* Female Polygon Area */}
        {showFemale && (
          <g className="transition-opacity duration-200" opacity={hoveredSeries === 'male' ? 0.25 : 1}>
            <polygon
              points={femalePath}
              fill={`url(#femaleGradDark-${id})`}
              stroke="#F43F5E"
              strokeWidth={hoveredSeries === 'female' ? 2.8 : 2}
              filter={`url(#crimsonGlow-${id})`}
              className="transition-all duration-300"
            />
          </g>
        )}

        {/* Male Polygon Area */}
        {showMale && (
          <g className="transition-opacity duration-200" opacity={hoveredSeries === 'female' ? 0.25 : 1}>
            <polygon
              points={malePath}
              fill={`url(#maleGradDark-${id})`}
              stroke="#38BDF8"
              strokeWidth={hoveredSeries === 'male' ? 2.8 : 1.8}
              filter={`url(#blueGlow-${id})`}
              strokeDasharray={isDualSeries ? '5,3' : undefined}
              className="transition-all duration-300"
            />
          </g>
        )}

        {/* Vertices & Markers for Female */}
        {showFemale &&
          dataPoints.map((dp, idx) => {
            const { x, y } = getRadarPointCoordinates(idx, dp.female, geometry);
            const isHovered = hoveredPoint?.id === dp.id;
            return (
              <g key={`female-pt-${dp.id}`} className="cursor-pointer">
                {isHovered && (
                  <circle cx={x} cy={y} r={8} fill="#F43F5E" fillOpacity={0.35} className="animate-ping" />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#0B0F17"
                  stroke="#F43F5E"
                  strokeWidth={2}
                  onMouseEnter={() => {
                    onHoverPoint(dp);
                    onHoverSeries('female');
                  }}
                  onMouseLeave={() => {
                    onHoverPoint(null);
                    onHoverSeries(null);
                  }}
                />
                {(!isDualSeries || isHovered) && (
                  <text
                    x={x}
                    y={y - 8}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="bold"
                    fill="#FB7185"
                    className="font-mono drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                  >
                    {dp.female}
                  </text>
                )}
              </g>
            );
          })}

        {/* Vertices & Markers for Male */}
        {showMale &&
          dataPoints.map((dp, idx) => {
            const { x, y } = getRadarPointCoordinates(idx, dp.male, geometry);
            const isHovered = hoveredPoint?.id === dp.id;
            return (
              <g key={`male-pt-${dp.id}`} className="cursor-pointer">
                {isHovered && (
                  <circle cx={x} cy={y} r={8} fill="#38BDF8" fillOpacity={0.35} className="animate-ping" />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#0B0F17"
                  stroke="#38BDF8"
                  strokeWidth={2}
                  onMouseEnter={() => {
                    onHoverPoint(dp);
                    onHoverSeries('male');
                  }}
                  onMouseLeave={() => {
                    onHoverPoint(null);
                    onHoverSeries(null);
                  }}
                />
                {(!isDualSeries || isHovered) && (
                  <text
                    x={x}
                    y={y + 14}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="bold"
                    fill="#7DD3FC"
                    className="font-mono drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                  >
                    {dp.male}
                  </text>
                )}
              </g>
            );
          })}

        {/* Axis Labels */}
        {dataPoints.map((dp, idx) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * idx) / numAxes;
          const labelDistance = radius + (viewMode === 'aspects' ? 24 : 26);
          const lx = center + labelDistance * Math.cos(angle);
          const ly = center + labelDistance * Math.sin(angle);

          let anchor: 'middle' | 'start' | 'end' = 'middle';
          const cos = Math.cos(angle);
          if (cos > 0.3) anchor = 'start';
          else if (cos < -0.3) anchor = 'end';

          const isSelected = selectedTraitId === dp.traitId;
          const isHovered = hoveredPoint?.id === dp.id;

          return (
            <g
              key={`label-${dp.id}`}
              className="cursor-pointer group"
              onClick={() => onSelectTrait && onSelectTrait(dp.traitId)}
              onMouseEnter={() => onHoverPoint(dp)}
              onMouseLeave={() => onHoverPoint(null)}
            >
              <rect
                x={anchor === 'start' ? lx - 4 : anchor === 'end' ? lx - 80 : lx - 40}
                y={ly - 10}
                width={84}
                height={viewMode === 'aspects' ? 24 : 20}
                rx={2}
                fill={isHovered || isSelected ? '#1E293B' : 'transparent'}
                stroke={isSelected ? '#E11D48' : isHovered ? '#334155' : 'transparent'}
                strokeWidth={0.5}
                className="transition-colors"
              />
              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                fontSize={viewMode === 'aspects' ? '10' : '11'}
                fontWeight={isHovered || isSelected ? '700' : '500'}
                fill={isSelected ? '#FB7185' : isHovered ? '#F8FAFC' : '#94A3B8'}
                dominantBaseline="central"
                className="tracking-wider uppercase font-sans transition-colors"
              >
                {dp.name}
              </text>
              {viewMode === 'aspects' && (
                <text
                  x={lx}
                  y={ly + 10}
                  textAnchor={anchor}
                  fontSize="8"
                  fill="#64748B"
                  dominantBaseline="central"
                  className="font-mono"
                >
                  ({dp.categoryName.slice(0, 10)})
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
