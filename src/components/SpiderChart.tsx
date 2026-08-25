import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BigFiveTrait, ChartViewMode } from '../types';
import { Download, Info, Check, Eye } from 'lucide-react';

interface SpiderChartProps {
  id?: string;
  title: string;
  subtitle?: string;
  traits: BigFiveTrait[];
  viewMode: ChartViewMode;
  showFemale?: boolean;
  showMale?: boolean;
  showBenchmark?: boolean;
  onSelectTrait?: (traitId: string) => void;
  selectedTraitId?: string | null;
  interactive?: boolean;
  height?: number;
}

interface RadarDataPoint {
  id: string;
  name: string;
  traitId: string;
  female: number;
  male: number;
  globalBaseline: number;
  aspectDesc?: string;
  categoryName: string;
}

export const SpiderChart: React.FC<SpiderChartProps> = ({
  id,
  title,
  subtitle,
  traits,
  viewMode,
  showFemale = true,
  showMale = true,
  showBenchmark = true,
  onSelectTrait,
  selectedTraitId,
  height = 420,
}) => {
  const [hoveredPoint, setHoveredPoint] = useState<RadarDataPoint | null>(null);
  const [hoveredSeries, setHoveredSeries] = useState<'female' | 'male' | null>(null);
  const [copied, setCopied] = useState(false);

  // Determine data points based on viewMode
  const dataPoints: RadarDataPoint[] = React.useMemo(() => {
    if (viewMode === 'bigFive') {
      return traits.map((t) => ({
        id: t.id,
        name: t.name,
        traitId: t.id,
        female: t.female,
        male: t.male,
        globalBaseline: t.globalBaseline,
        categoryName: t.name,
        aspectDesc: t.summary,
      }));
    } else {
      // 10 aspects
      const points: RadarDataPoint[] = [];
      traits.forEach((t) => {
        t.aspects.forEach((asp) => {
          points.push({
            id: asp.id,
            name: asp.name,
            traitId: t.id,
            female: asp.female,
            male: asp.male,
            globalBaseline: 50,
            categoryName: t.name,
            aspectDesc: asp.description,
          });
        });
      });
      return points;
    }
  }, [traits, viewMode]);

  const numAxes = dataPoints.length;
  const size = 460;
  const center = size / 2;
  const radius = size * 0.38; // Radius of outer ring (100)

  // Calculate coordinates for a point given value (0-100) and index
  const getCoordinates = (index: number, value: number) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * index) / numAxes;
    const r = (Math.max(0, Math.min(100, value)) / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y, angle };
  };

  // Generate SVG polygon points string
  const getPolygonPath = (values: number[]) => {
    return values
      .map((val, idx) => {
        const { x, y } = getCoordinates(idx, val);
        return `${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(' ');
  };

  // Benchmark polygon (50)
  const benchmarkValues = dataPoints.map(() => 50);
  const benchmarkPath = getPolygonPath(benchmarkValues);

  // Female & Male paths
  const femaleValues = dataPoints.map((d) => d.female);
  const maleValues = dataPoints.map((d) => d.male);
  const femalePath = getPolygonPath(femaleValues);
  const malePath = getPolygonPath(maleValues);

  // Grid levels (20, 40, 60, 80, 100)
  const gridLevels = [20, 40, 60, 80, 100];

  const handleExportSvg = () => {
    const svgElem = document.getElementById(id || `spider-${title.replace(/\s+/g, '-')}`);
    if (!svgElem) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgElem);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `suica-big-five-${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isDualSeries = showFemale && showMale;

  return (
    <div
      id={id ? `container-${id}` : undefined}
      className="bg-[#111827] rounded-md border border-[#1E293B] p-5 sm:p-6 flex flex-col relative transition-all duration-200 hover:border-[#334155] shadow-xl shadow-black/50"
    >
      {/* Header section of Card */}
      <div className="flex items-start justify-between gap-4 mb-3 border-b border-[#1E293B] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg sm:text-xl font-serif italic text-[#F8FAFC] font-normal tracking-tight">
              {title}
            </h3>
            {isDualSeries && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#1E293B] text-[#94A3B8] rounded-sm border border-[#334155] uppercase tracking-widest">
                Sobreposto
              </span>
            )}
            {!isDualSeries && showFemale && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#F43F5E]/15 text-[#FB7185] rounded-sm border border-[#F43F5E]/40 uppercase tracking-widest">
                Feminino
              </span>
            )}
            {!isDualSeries && showMale && (
              <span className="px-2 py-0.5 text-[10px] font-bold bg-[#38BDF8]/15 text-[#7DD3FC] rounded-sm border border-[#38BDF8]/40 uppercase tracking-widest">
                Masculino
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-[#94A3B8] italic mt-0.5">{subtitle}</p>}
        </div>

        <button
          onClick={handleExportSvg}
          title="Exportar gráfico como SVG"
          className="p-1.5 rounded-sm border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] transition-colors text-xs flex items-center gap-1.5 font-medium tracking-wider uppercase text-[10px]"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{copied ? 'Baixado' : 'SVG'}</span>
        </button>
      </div>

      {/* Legend and active badges */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 py-1.5 mb-2 text-xs">
        {showFemale && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-all cursor-pointer border ${
              hoveredSeries === 'female'
                ? 'bg-[#F43F5E]/25 border-[#F43F5E]'
                : 'bg-[#1E293B]/70 border-[#334155] text-[#F8FAFC]'
            }`}
            onMouseEnter={() => setHoveredSeries('female')}
            onMouseLeave={() => setHoveredSeries(null)}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#F43F5E] shadow-sm shadow-[#F43F5E]/50"></span>
            <span className="font-semibold text-xs uppercase tracking-wider text-[#F8FAFC]">Feminino</span>
            <span className="text-[#475569]">|</span>
            <span className="text-[#FB7185] font-mono text-[11px]">
              {viewMode === 'bigFive' ? 'Média: 63.6' : '10 Aspectos'}
            </span>
          </div>
        )}

        {showMale && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm transition-all cursor-pointer border ${
              hoveredSeries === 'male'
                ? 'bg-[#38BDF8]/25 border-[#38BDF8]'
                : 'bg-[#1E293B]/70 border-[#334155] text-[#F8FAFC]'
            }`}
            onMouseEnter={() => setHoveredSeries('male')}
            onMouseLeave={() => setHoveredSeries(null)}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] shadow-sm shadow-[#38BDF8]/50"></span>
            <span className="font-semibold text-xs uppercase tracking-wider text-[#F8FAFC]">Masculino</span>
            <span className="text-[#475569]">|</span>
            <span className="text-[#7DD3FC] font-mono text-[11px]">
              {viewMode === 'bigFive' ? 'Média: 57.6' : '10 Aspectos'}
            </span>
          </div>
        )}

        {showBenchmark && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-sm bg-[#0B0F17] text-[#94A3B8] border border-dashed border-[#334155] text-[11px]">
            <span className="w-2.5 border-t border-dashed border-[#94A3B8]"></span>
            <span>Mediana 50</span>
          </div>
        )}

        <div className="ml-auto text-[10px] text-[#64748B] tracking-wider uppercase flex items-center gap-1">
          <Info className="w-3 h-3 text-[#64748B]" />
          <span>Interativo</span>
        </div>
      </div>

      {/* Spider SVG Area */}
      <div className="relative w-full flex items-center justify-center my-auto overflow-visible py-2">
        <svg
          id={id || `spider-${title.replace(/\s+/g, '-')}`}
          viewBox={`0 0 ${size} ${size}`}
          className="w-full max-w-[440px] h-auto select-none overflow-visible drop-shadow-[0_0_25px_rgba(0,0,0,0.7)]"
          style={{ maxHeight: height }}
        >
          <defs>
            {/* Gradients */}
            <radialGradient id={`spiderGridGlowDark-${id || 'default'}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0B0F17" stopOpacity="0.3" />
            </radialGradient>

            <linearGradient id={`femaleGradDark-${id || 'default'}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#E11D48" stopOpacity="0.12" />
            </linearGradient>

            <linearGradient id={`maleGradDark-${id || 'default'}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
            </linearGradient>

            <filter id={`crimsonGlow-${id || 'default'}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F43F5E" floodOpacity="0.35" />
            </filter>

            <filter id={`blueGlow-${id || 'default'}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38BDF8" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* Background circular subtle fill */}
          <circle cx={center} cy={center} r={radius} fill={`url(#spiderGridGlowDark-${id || 'default'})`} />

          {/* Concentric grid rings */}
          {gridLevels.map((lvl) => {
            const points = dataPoints.map(() => lvl);
            const path = getPolygonPath(points);
            return (
              <g key={`grid-level-${lvl}`}>
                <polygon
                  points={path}
                  fill="none"
                  stroke={lvl === 100 ? '#334155' : '#1E293B'}
                  strokeWidth={lvl === 100 ? 1.2 : 0.75}
                  strokeDasharray={lvl === 100 ? undefined : '3,3'}
                />
                {/* Level indicator label on vertical top axis */}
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

          {/* Benchmark line (50) emphasized */}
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
            const { x, y } = getCoordinates(idx, 100);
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
                fill={`url(#femaleGradDark-${id || 'default'})`}
                stroke="#F43F5E"
                strokeWidth={hoveredSeries === 'female' ? 2.8 : 2}
                filter={`url(#crimsonGlow-${id || 'default'})`}
                className="transition-all duration-300"
              />
            </g>
          )}

          {/* Male Polygon Area */}
          {showMale && (
            <g className="transition-opacity duration-200" opacity={hoveredSeries === 'female' ? 0.25 : 1}>
              <polygon
                points={malePath}
                fill={`url(#maleGradDark-${id || 'default'})`}
                stroke="#38BDF8"
                strokeWidth={hoveredSeries === 'male' ? 2.8 : 1.8}
                filter={`url(#blueGlow-${id || 'default'})`}
                strokeDasharray={isDualSeries ? '5,3' : undefined}
                className="transition-all duration-300"
              />
            </g>
          )}

          {/* Vertices & Markers for Female */}
          {showFemale &&
            dataPoints.map((dp, idx) => {
              const { x, y } = getCoordinates(idx, dp.female);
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
                      setHoveredPoint(dp);
                      setHoveredSeries('female');
                    }}
                    onMouseLeave={() => {
                      setHoveredPoint(null);
                      setHoveredSeries(null);
                    }}
                  />
                  {/* Direct small score label */}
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
              const { x, y } = getCoordinates(idx, dp.male);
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
                      setHoveredPoint(dp);
                      setHoveredSeries('male');
                    }}
                    onMouseLeave={() => {
                      setHoveredPoint(null);
                      setHoveredSeries(null);
                    }}
                  />
                  {/* Direct small score label */}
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

          {/* Axis Labels Around Chart */}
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
                onMouseEnter={() => setHoveredPoint(dp)}
                onMouseLeave={() => setHoveredPoint(null)}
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

        {/* Floating Tooltip Details */}
        <AnimatePresence>
          {hoveredPoint && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#0B0F17]/95 text-[#F8FAFC] text-xs rounded-md p-3.5 shadow-2xl border border-[#334155] backdrop-blur-md z-30 max-w-[320px] w-full"
            >
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E11D48]"></span>
                  <span className="font-serif italic font-normal text-slate-100 text-sm">{hoveredPoint.name}</span>
                </div>
                <span className="text-[9px] text-[#94A3B8] uppercase tracking-[0.2em] font-semibold">
                  {hoveredPoint.categoryName}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-2">
                {showFemale && (
                  <div className="bg-[#1F1318] border border-[#F43F5E]/30 rounded-sm p-2 flex flex-col">
                    <span className="text-[10px] text-[#FB7185] uppercase tracking-wider font-semibold">Feminino</span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-base font-bold text-white font-mono">{hoveredPoint.female}</span>
                      <span className="text-[10px] text-[#94A3B8]">/ 100</span>
                    </div>
                  </div>
                )}

                {showMale && (
                  <div className="bg-[#0D1E2D] border border-[#38BDF8]/30 rounded-sm p-2 flex flex-col">
                    <span className="text-[10px] text-[#7DD3FC] uppercase tracking-wider font-semibold">Masculino</span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-base font-bold text-white font-mono">{hoveredPoint.male}</span>
                      <span className="text-[10px] text-[#94A3B8]">/ 100</span>
                    </div>
                  </div>
                )}
              </div>

              {isDualSeries && (
                <div className="flex items-center justify-between text-[11px] bg-[#111827] rounded-sm px-2.5 py-1 mb-1.5 border border-[#1E293B]">
                  <span className="text-[#94A3B8]">Diferença (Δ F - M):</span>
                  <span
                    className={`font-mono font-bold ${
                      hoveredPoint.female - hoveredPoint.male > 0
                        ? 'text-[#FB7185]'
                        : hoveredPoint.female - hoveredPoint.male < 0
                        ? 'text-[#7DD3FC]'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    {hoveredPoint.female - hoveredPoint.male > 0 ? '+' : ''}
                    {hoveredPoint.female - hoveredPoint.male} pts
                  </span>
                </div>
              )}

              {hoveredPoint.aspectDesc && (
                <p className="text-[11px] text-[#94A3B8] italic border-t border-[#1E293B] pt-1.5 mt-1 leading-snug">
                  "{hoveredPoint.aspectDesc}"
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Metrics */}
      <div className="mt-3 pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]"></span>
          <span className="text-[11px]">Escala: 0–100 (50 = Mediana Mundial)</span>
        </div>
        {onSelectTrait && (
          <button
            onClick={() => onSelectTrait(traits[0].id)}
            className="text-[#94A3B8] hover:text-[#F8FAFC] font-medium flex items-center gap-1 text-[11px] uppercase tracking-wider"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver detalhes</span>
          </button>
        )}
      </div>
    </div>
  );
};


