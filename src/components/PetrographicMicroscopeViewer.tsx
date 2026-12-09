import React, { useState } from 'react';
import { RotateCw, ExternalLink, Eye, Layers, Sparkles } from 'lucide-react';
import { MineralPlate, MineralSpecies } from '../types/geology';

interface PetrographicMicroscopeViewerProps {
  mineral: MineralSpecies;
  activePlateIndex: number;
  onSelectPlate: (index: number) => void;
}

export const PetrographicMicroscopeViewer: React.FC<PetrographicMicroscopeViewerProps> = ({
  mineral,
  activePlateIndex,
  onSelectPlate,
}) => {
  const [stageAngle, setStageAngle] = useState<number>(25);
  const [zoomLevel, setZoomLevel] = useState<'100x' | '200x'>('200x');
  const [showPhotoOverlay, setShowPhotoOverlay] = useState<boolean>(true);

  const activePlate: MineralPlate = mineral.plates[activePlateIndex] ?? mineral.plates[0];
  const opt = mineral.microscopy.opticalProfile;

  // Optical physics: sin^2(2 * theta) governs XPL extinction at 0, 90, 180, 270 deg
  const radians = (stageAngle * Math.PI) / 180;
  const sin2Theta = Math.sin(2 * radians);
  const interferenceIntensity = opt.isIsotropic ? 0.08 : 0.18 + 0.82 * (sin2Theta * sin2Theta);
  const pleochroicMix = 0.5 + 0.5 * Math.cos(2 * radians);

  const isMicroscopePlate = activePlate.id === 'ppl' || activePlate.id === 'xpl';
  const isXplMode = activePlate.id === 'xpl';
  const hasRealPhoto = Boolean(activePlate.photoUrl);

  const renderHandSpecimenSvg = () => {
    const primary = opt.pplBaseColor;
    const secondary = opt.pplSecondaryColor;
    const isMetallic = mineral.physicalProperties.luster.toLowerCase().includes('metálico');

    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 select-none">
        <svg viewBox="0 0 360 240" className="w-full max-w-[340px] h-auto" aria-label={`Morfología cristalina de ${mineral.name}`}>
          <defs>
            <linearGradient id={`grad-${mineral.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={primary} stopOpacity={isMetallic ? 1 : 0.85} />
              <stop offset="55%" stopColor={secondary} stopOpacity={isMetallic ? 0.95 : 0.72} />
              <stop offset="100%" stopColor="#1e293b" stopOpacity={isMetallic ? 0.88 : 0.35} />
            </linearGradient>
            <linearGradient id={`facet-${mineral.id}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={secondary} stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={isMetallic ? 0.65 : 0.5} />
            </linearGradient>
          </defs>

          {/* Host rock matrix base */}
          <path
            d="M48 188 L92 146 L268 144 L312 188 L278 212 L84 212 Z"
            fill="#475569"
            stroke="#334155"
            strokeWidth="1.5"
          />
          <path d="M92 146 L160 156 L268 144 L232 184 L120 186 Z" fill="#64748b" opacity="0.55" />

          {/* Crystal Habit Geometry */}
          {opt.hasCubicHabit ? (
            <g transform="translate(115, 42)">
              {/* Main Cube */}
              <polygon points="20,40 90,22 145,48 75,68" fill={`url(#facet-${mineral.id})`} stroke="#0f172a" strokeWidth="1.4" />
              <polygon points="20,40 75,68 75,134 20,104" fill={`url(#grad-${mineral.id})`} stroke="#0f172a" strokeWidth="1.4" />
              <polygon points="75,68 145,48 145,114 75,134" fill={secondary} stroke="#0f172a" strokeWidth="1.4" />
              {/* Striations */}
              <line x1="26" y1="54" x2="69" y2="76" stroke="#0f172a" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="26" y1="68" x2="69" y2="90" stroke="#0f172a" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="26" y1="82" x2="69" y2="104" stroke="#0f172a" strokeOpacity="0.28" strokeWidth="1" />
              {/* Secondary Intergrown Cube */}
              <polygon points="-14,76 28,62 56,82 14,96" fill={`url(#facet-${mineral.id})`} stroke="#0f172a" strokeWidth="1.2" />
              <polygon points="-14,76 14,96 14,132 -14,112" fill={primary} stroke="#0f172a" strokeWidth="1.2" />
              <polygon points="14,96 56,82 56,118 14,132" fill={secondary} stroke="#0f172a" strokeWidth="1.2" />
            </g>
          ) : opt.hasFibrousHabit ? (
            <g transform="translate(75, 48)">
              {[-28, -18, -9, 0, 9, 18, 28, 36].map((angle, i) => (
                <g key={i} transform={`translate(105, 112) rotate(${angle})`}>
                  <polygon
                    points="-6,0 -2,-86 2,-92 6,-86 5,0"
                    fill={`url(#grad-${mineral.id})`}
                    stroke="#1e293b"
                    strokeWidth="0.9"
                  />
                  <line x1="0" y1="-4" x2="0" y2="-84" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.8" />
                </g>
              ))}
            </g>
          ) : opt.hasZonedGrowth ? (
            <g transform="translate(110, 42)">
              {/* Dodecahedral Garnet Cluster */}
              <polygon points="70,12 118,36 128,88 92,128 36,120 18,70 36,28" fill={`url(#grad-${mineral.id})`} stroke="#0f172a" strokeWidth="1.4" />
              <polygon points="70,12 96,52 70,92 38,60" fill={`url(#facet-${mineral.id})`} stroke="#0f172a" strokeWidth="1" opacity="0.85" />
              <polygon points="96,52 128,88 92,128 70,92" fill={secondary} stroke="#0f172a" strokeWidth="1" opacity="0.8" />
              <polygon points="38,60 70,92 36,120 18,70" fill={primary} stroke="#0f172a" strokeWidth="1" opacity="0.7" />
            </g>
          ) : (
            <g transform="translate(95, 36)">
              {/* Prismatic / Massive Crystal Cluster */}
              <polygon points="48,18 82,4 114,22 110,126 48,128" fill={`url(#grad-${mineral.id})`} stroke="#0f172a" strokeWidth="1.3" />
              <polygon points="82,4 114,22 86,44 52,24" fill={`url(#facet-${mineral.id})`} stroke="#0f172a" strokeWidth="1.1" />
              <polygon points="104,48 134,34 156,56 146,130 104,128" fill={secondary} stroke="#0f172a" strokeWidth="1.2" />
              <polygon points="18,64 46,50 68,72 64,132 18,132" fill={`url(#facet-${mineral.id})`} stroke="#0f172a" strokeWidth="1.2" />
            </g>
          )}

          {/* Scale indicator 1 cm */}
          <g transform="translate(248, 222)">
            <line x1="0" y1="0" x2="64" y2="0" stroke="#0f172a" strokeWidth="2" />
            <line x1="0" y1="-4" x2="0" y2="4" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="64" y1="-4" x2="64" y2="4" stroke="#0f172a" strokeWidth="1.5" />
            <text x="32" y="-6" textAnchor="middle" className="fill-slate-700 text-[10px] font-mono">
              1.0 cm
            </text>
          </g>
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600 font-mono">
          <span>Sistema: {mineral.physicalProperties.crystalSystem}</span>
          <span aria-hidden="true">·</span>
          <span>Brillo: {mineral.physicalProperties.luster}</span>
        </div>
      </div>
    );
  };

  const renderStreakAndMohsPlate = () => {
    const mohsPercent = ((mineral.physicalProperties.mohsNumeric - 0.5) / 9.5) * 100;
    return (
      <div className="w-full h-full bg-slate-50 p-6 flex flex-col justify-between gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          {/* Porcelain Streak Plate */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col items-center">
            <span className="text-xs font-mono text-slate-500 mb-3">Placa de porcelana sin esmaltar (Mohs 7.0)</span>
            <div className="w-full max-w-[200px] h-24 bg-[#fafaf9] border border-slate-300 rounded shadow-inner relative overflow-hidden flex items-center justify-center">
              <svg viewBox="0 0 200 96" className="w-full h-full">
                {/* Mineral powder streak smear */}
                <path
                  d="M28 62 Q72 48 118 42 T172 30"
                  fill="none"
                  stroke={mineral.physicalProperties.streakHex}
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.88"
                />
                <path
                  d="M36 66 Q80 54 128 48 T166 36"
                  fill="none"
                  stroke={mineral.physicalProperties.streakHex}
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                {mineral.physicalProperties.mohsNumeric >= 7 && (
                  <text x="100" y="78" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
                    (Rayadura sobre porcelana)
                  </text>
                )}
              </svg>
            </div>
            <p className="mt-2.5 text-xs font-medium text-slate-800 text-center">
              Raya: {mineral.physicalProperties.streak}
            </p>
          </div>

          {/* Cleavage / Fracture Diagram */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between h-full">
            <span className="text-xs font-mono text-slate-500 mb-2">Exfoliación y Fractura</span>
            <div className="flex items-center justify-center my-1">
              <svg viewBox="0 0 140 84" className="w-36 h-20">
                {opt.hasCleavageLines === '3 direcciones (cúbica)' ? (
                  <g stroke="#1e40af" strokeWidth="1.5" fill="#eff6ff">
                    <rect x="28" y="16" width="44" height="44" />
                    <polygon points="28,16 46,6 90,6 72,16" />
                    <polygon points="72,16 90,6 90,50 72,60" />
                    <text x="100" y="38" className="fill-slate-700 text-[10px] font-mono">90°</text>
                  </g>
                ) : opt.hasCleavageLines === '3 direcciones (romboédrica)' ? (
                  <g stroke="#1e40af" strokeWidth="1.5" fill="#eff6ff">
                    <polygon points="44,16 92,16 78,64 30,64" />
                    <polygon points="44,16 62,6 110,6 92,16" />
                    <polygon points="92,16 110,6 96,54 78,64" />
                    <text x="104" y="42" className="fill-slate-700 text-[10px] font-mono">75°</text>
                  </g>
                ) : opt.hasCleavageLines === '2 direcciones (87°)' ? (
                  <g stroke="#1e40af" strokeWidth="1.5">
                    <line x1="30" y1="22" x2="108" y2="22" />
                    <line x1="30" y1="54" x2="108" y2="54" />
                    <line x1="48" y1="10" x2="54" y2="70" />
                    <line x1="84" y1="10" x2="90" y2="70" />
                    <text x="98" y="42" className="fill-slate-700 text-[10px] font-mono">~87°</text>
                  </g>
                ) : opt.hasCleavageLines === '1 dirección' ? (
                  <g stroke="#1e40af" strokeWidth="1.5">
                    <line x1="24" y1="20" x2="116" y2="20" />
                    <line x1="24" y1="36" x2="116" y2="36" />
                    <line x1="24" y1="52" x2="116" y2="52" />
                    <line x1="24" y1="68" x2="116" y2="68" />
                  </g>
                ) : (
                  <g stroke="#b45309" strokeWidth="1.5" fill="none">
                    <path d="M24 58 Q56 18 82 44 T118 22" />
                    <path d="M32 66 Q60 36 90 54" strokeOpacity="0.5" />
                    <text x="70" y="76" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
                      Fractura concoidea / irregular
                    </text>
                  </g>
                )}
              </svg>
            </div>
            <p className="text-xs text-slate-700 leading-snug">{mineral.physicalProperties.cleavageFracture}</p>
          </div>
        </div>

        {/* Mohs Hardness Bar */}
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-slate-800">Escala de Dureza de Mohs</span>
            <span className="font-mono font-semibold text-blue-700 tabular-nums">
              {mineral.physicalProperties.mohsHardness} · PE: {mineral.physicalProperties.specificGravity}
            </span>
          </div>
          <div className="relative h-3 bg-slate-100 rounded-full border border-slate-200">
            <div
              className="absolute top-0 bottom-0 left-0 bg-blue-700 rounded-full transition-all duration-200"
              style={{ width: `${Math.min(100, Math.max(8, mohsPercent))}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
            <span>1 Talco</span>
            <span>2.5 Uña</span>
            <span>3.5 Moneda</span>
            <span>5.5 Navaja</span>
            <span>7.0 Cuarzo</span>
            <span>10 Diamante</span>
          </div>
        </div>
      </div>
    );
  };

  const renderOpticalMicroscopeOcular = () => {
    const scaleFactor = zoomLevel === '200x' ? 1.18 : 0.92;
    const activeXplColorA = opt.xplColors[0] || '#1e293b';
    const activeXplColorB = opt.xplColors[1] || '#475569';
    const activeXplColorC = opt.xplColors[2] || '#64748b';

    // Twinkling effect for calcite in PPL
    const isTwinkling = mineral.id === 'calcita' && !isXplMode;
    const strokeOpacity = isTwinkling ? 0.2 + 0.7 * Math.abs(sin2Theta) : opt.pplRelief === 'Muy Alto' ? 0.95 : opt.pplRelief === 'Alto' ? 0.72 : 0.35;

    return (
      <div className="w-full h-full bg-slate-950 p-5 flex flex-col items-center justify-between text-slate-100 select-none">
        {/* Top Microscope Telemetry Controls */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 font-mono text-slate-300">
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>{isXplMode ? 'XPL · Nicoles Cruzados' : 'PPL · Luz Normal'}</span>
            <span aria-hidden="true">·</span>
            <span>{opt.sectionType === 'polished-section' ? 'Sección Pulida' : 'Sección Delgada'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomLevel(zoomLevel === '100x' ? '200x' : '100x')}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Objetivo: {zoomLevel}
            </button>
          </div>
        </div>

        {/* Circular Petrographic Ocular */}
        <div className="relative my-3 w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-slate-800 shadow-inner flex items-center justify-center bg-black">
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full transition-transform duration-150"
            style={{
              backgroundColor: isXplMode
                ? '#0a0b0e'
                : opt.sectionType === 'polished-section'
                  ? '#1a1d24'
                  : '#f8fafc',
            }}
          >
            {/* Rotating Stage Group */}
            <g transform={`translate(120, 120) rotate(${stageAngle}) scale(${scaleFactor}) translate(-120, -120)`}>
              {/* Background Matrix Grains */}
              {!isXplMode ? (
                <>
                  <circle cx="120" cy="120" r="118" fill={opt.sectionType === 'polished-section' ? '#20242c' : '#f1f5f9'} />
                  {/* Neighboring host grains */}
                  <polygon points="10,30 85,15 95,88 18,95" fill={opt.sectionType === 'polished-section' ? '#2b303a' : '#e2e8f0'} stroke="#475569" strokeOpacity={0.3} />
                  <polygon points="145,18 228,35 215,112 140,98" fill={opt.sectionType === 'polished-section' ? '#2d323e' : '#e2e8f0'} stroke="#475569" strokeOpacity={0.3} />
                  <polygon points="22,148 98,142 92,222 18,205" fill={opt.sectionType === 'polished-section' ? '#262a33' : '#e2e8f0'} stroke="#475569" strokeOpacity={0.3} />
                </>
              ) : (
                <>
                  <circle cx="120" cy="120" r="118" fill="#090a0d" />
                  <polygon points="10,30 85,15 95,88 18,95" fill="#181b22" stroke="#334155" strokeOpacity={0.35} />
                  <polygon points="145,18 228,35 215,112 140,98" fill="#161920" stroke="#334155" strokeOpacity={0.35} />
                </>
              )}

              {/* Target Mineral Crystal Grains */}
              {opt.hasZonedGrowth ? (
                // Concentric zoned dodecahedral garnet crystals
                <g>
                  {[
                    { cx: 112, cy: 114, r: 52 },
                    { cx: 168, cy: 76, r: 28 },
                    { cx: 68, cy: 162, r: 30 },
                  ].map((g, idx) => (
                    <g key={idx} transform={`translate(${g.cx}, ${g.cy})`}>
                      <polygon
                        points={`0,${-g.r} ${g.r * 0.86},${-g.r * 0.5} ${g.r * 0.86},${g.r * 0.5} 0,${g.r} ${-g.r * 0.86},${g.r * 0.5} ${-g.r * 0.86},${-g.r * 0.5}`}
                        fill={isXplMode ? '#0f1014' : opt.pplBaseColor}
                        stroke={isXplMode ? '#52525b' : '#1e293b'}
                        strokeWidth={isXplMode ? 1.5 : 2.6}
                      />
                      <polygon
                        points={`0,${-g.r * 0.65} ${g.r * 0.56},${-g.r * 0.32} ${g.r * 0.56},${g.r * 0.32} 0,${g.r * 0.65} ${-g.r * 0.56},${g.r * 0.32} ${-g.r * 0.56},${-g.r * 0.32}`}
                        fill="none"
                        stroke={isXplMode ? '#3f3f46' : opt.pplSecondaryColor}
                        strokeWidth="1.2"
                      />
                      {/* Irregular fractures */}
                      <path d={`M${-g.r * 0.5} -6 L6 8 L${g.r * 0.55} 18`} fill="none" stroke="#0f172a" strokeWidth="1" opacity="0.65" />
                    </g>
                  ))}
                </g>
              ) : opt.hasCubicHabit ? (
                // Cubic habit (Pyrite or Galena)
                <g>
                  <rect
                    x="62"
                    y="64"
                    width="74"
                    height="74"
                    fill={isXplMode ? activeXplColorA : opt.pplBaseColor}
                    stroke="#09090b"
                    strokeWidth="2"
                  />
                  <rect
                    x="128"
                    y="122"
                    width="48"
                    height="48"
                    fill={isXplMode ? activeXplColorB : opt.pplSecondaryColor}
                    stroke="#09090b"
                    strokeWidth="2"
                  />
                  {mineral.id === 'galena' && !isXplMode && (
                    // Triangular cleavage pits
                    <g fill="#09090b">
                      <polygon points="82,84 94,88 86,98" />
                      <polygon points="108,108 120,112 112,122" />
                      <polygon points="146,138 156,142 148,150" />
                    </g>
                  )}
                </g>
              ) : opt.hasFibrousHabit ? (
                // Acicular / Lamellar blades (Molybdenite, Bismuthinite, Wollastonite)
                <g>
                  {[
                    { x: 52, y: 78, w: 120, h: 16, rot: -18, c: activeXplColorA },
                    { x: 46, y: 112, w: 142, h: 18, rot: 12, c: activeXplColorB },
                    { x: 64, y: 142, w: 112, h: 14, rot: -6, c: activeXplColorC },
                    { x: 74, y: 54, w: 96, h: 12, rot: 26, c: activeXplColorA },
                  ].map((blade, idx) => (
                    <rect
                      key={idx}
                      x={blade.x}
                      y={blade.y}
                      width={blade.w}
                      height={blade.h}
                      rx="2"
                      transform={`rotate(${blade.rot} ${blade.x + blade.w / 2} ${blade.y + blade.h / 2})`}
                      fill={
                        isXplMode
                          ? blade.c
                          : pleochroicMix > 0.5 && opt.pplPleochroismColor
                            ? opt.pplPleochroismColor
                            : opt.pplBaseColor
                      }
                      fillOpacity={isXplMode ? interferenceIntensity : 0.92}
                      stroke="#0f172a"
                      strokeOpacity={strokeOpacity}
                      strokeWidth="1.2"
                    />
                  ))}
                </g>
              ) : (
                // Polygonal / Intergrown Grains with optional Exsolution Blebs & Twinning
                <g>
                  <polygon
                    points="48,72 112,48 164,84 144,158 76,166 44,122"
                    fill={
                      isXplMode
                        ? activeXplColorA
                        : pleochroicMix > 0.5 && opt.pplPleochroismColor
                          ? opt.pplPleochroismColor
                          : opt.pplBaseColor
                    }
                    fillOpacity={isXplMode ? interferenceIntensity : 0.92}
                    stroke="#0f172a"
                    strokeOpacity={strokeOpacity}
                    strokeWidth={opt.pplRelief === 'Alto' ? 2.2 : 1.3}
                  />
                  <polygon
                    points="112,48 186,62 196,126 144,158 164,84"
                    fill={isXplMode ? activeXplColorB : opt.pplSecondaryColor}
                    fillOpacity={isXplMode ? Math.max(0.2, 1 - interferenceIntensity * 0.7) : 0.88}
                    stroke="#0f172a"
                    strokeOpacity={strokeOpacity}
                    strokeWidth={opt.pplRelief === 'Alto' ? 2.2 : 1.3}
                  />

                  {/* Polysynthetic Twinning Lamellae */}
                  {opt.hasPolysyntheticTwinning && isXplMode && (
                    <g stroke={activeXplColorC} strokeWidth="2.5" strokeOpacity={0.75 * interferenceIntensity}>
                      <line x1="62" y1="86" x2="148" y2="122" />
                      <line x1="56" y1="100" x2="142" y2="136" />
                      <line x1="50" y1="114" x2="136" y2="150" />
                    </g>
                  )}

                  {/* Exsolution Blebs ("Chalcopyrite Disease" or Bornite lamellae) */}
                  {opt.hasExsolutionBlebs && !isXplMode && (
                    <g fill="#eab308">
                      <circle cx="86" cy="96" r="2.6" />
                      <circle cx="102" cy="108" r="2" />
                      <circle cx="118" cy="92" r="2.8" />
                      <circle cx="94" cy="126" r="2.2" />
                      <circle cx="128" cy="122" r="1.9" />
                      <circle cx="110" cy="142" r="2.5" />
                      <circle cx="72" cy="116" r="1.8" />
                    </g>
                  )}

                  {/* Internal Reflections for Sphalerite / Tetrahedrite under XPL */}
                  {isXplMode && opt.internalReflectionsColor && (
                    <g fill={opt.internalReflectionsColor} opacity="0.82">
                      <ellipse cx="96" cy="108" rx="14" ry="7" transform="rotate(-24 96 108)" />
                      <ellipse cx="132" cy="134" rx="9" ry="5" transform="rotate(18 132 134)" />
                    </g>
                  )}

                  {/* Cleavage Lines */}
                  {opt.hasCleavageLines === '2 direcciones (87°)' && (
                    <g stroke="#0f172a" strokeOpacity={strokeOpacity * 0.7} strokeWidth="1">
                      <line x1="56" y1="88" x2="148" y2="92" />
                      <line x1="56" y1="114" x2="148" y2="118" />
                      <line x1="88" y1="62" x2="84" y2="154" />
                      <line x1="118" y1="62" x2="114" y2="154" />
                    </g>
                  )}
                  {opt.hasCleavageLines === '3 direcciones (romboédrica)' && (
                    <g stroke="#0f172a" strokeOpacity={strokeOpacity} strokeWidth="0.9">
                      <line x1="52" y1="90" x2="152" y2="112" />
                      <line x1="48" y1="118" x2="148" y2="140" />
                      <line x1="78" y1="58" x2="122" y2="156" />
                      <line x1="104" y1="54" x2="146" y2="146" />
                    </g>
                  )}
                </g>
              )}
            </g>

            {/* Fixed Ocular Reticle Crosshairs */}
            <line x1="120" y1="8" x2="120" y2="232" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="8" y1="120" x2="232" y2="120" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="0.8" strokeDasharray="3 3" />

            {/* Scale Bar inside Ocular */}
            <g transform="translate(158, 208)">
              <line x1="0" y1="0" x2="46" y2="0" stroke={isXplMode || opt.sectionType === 'polished-section' ? '#f8fafc' : '#0f172a'} strokeWidth="2" />
              <text
                x="23"
                y="-5"
                textAnchor="middle"
                className="text-[9px] font-mono"
                fill={isXplMode || opt.sectionType === 'polished-section' ? '#f8fafc' : '#0f172a'}
              >
                {zoomLevel === '200x' ? '100 µm' : '200 µm'}
              </text>
            </g>
          </svg>
        </div>

        {/* Interactive Rotating Stage Slider */}
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStageAngle((prev) => (prev + 45) % 360)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Rotar platina 45°"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>+45°</span>
          </button>
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1 tabular-nums">
              <span>Platina giratoria</span>
              <span className="text-slate-200">{stageAngle}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={stageAngle}
              onChange={(e) => setStageAngle(Number(e.target.value))}
              aria-label="Ángulo de rotación de la platina del microscopio"
              className="w-full accent-blue-500 cursor-pointer h-1.5"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderParagenesisPlate = () => {
    const stageColorMap: Record<string, string> = {
      'Pórfido / Endoskarn': 'bg-slate-800 text-white',
      'Skarn Progrado': 'bg-amber-800 text-white',
      'Skarn Retrógrado': 'bg-blue-800 text-white',
      'Vetas Tardías': 'bg-slate-700 text-white',
    };

    return (
      <div className="w-full h-full bg-slate-50 p-6 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono text-slate-500">Ambiente Paragenético en Antamina</span>
          <span className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap ${stageColorMap[mineral.paragenesisContext.stage]}`}>
            {mineral.paragenesisContext.stage}
          </span>
        </div>

        {/* Paragenetic Sequence Schematic */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 flex-1 flex flex-col justify-center">
          <svg viewBox="0 0 360 120" className="w-full h-auto" aria-label="Secuencia paragenética en Antamina">
            {/* Timeline axis */}
            <line x1="20" y1="92" x2="340" y2="92" stroke="#cbd5e1" strokeWidth="1.5" />
            {[
              { x: 55, label: 'Pórfido (~500 °C)', active: mineral.paragenesisContext.stage === 'Pórfido / Endoskarn' },
              { x: 145, label: 'Skarn Progrado', active: mineral.paragenesisContext.stage === 'Skarn Progrado' },
              { x: 235, label: 'Skarn Retrógrado', active: mineral.paragenesisContext.stage === 'Skarn Retrógrado' },
              { x: 315, label: 'Vetas Tardías', active: mineral.paragenesisContext.stage === 'Vetas Tardías' },
            ].map((node, i) => (
              <g key={i}>
                <circle
                  cx={node.x}
                  cy="92"
                  r={node.active ? 7 : 4.5}
                  fill={node.active ? '#1d4ed8' : '#94a3b8'}
                />
                <text
                  x={node.x}
                  y="110"
                  textAnchor="middle"
                  className={`text-[9px] font-mono ${node.active ? 'fill-blue-700 font-semibold' : 'fill-slate-500'}`}
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Association nodes */}
            <rect x="26" y="14" width="308" height="52" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="40" y="34" className="fill-slate-800 text-[11px] font-semibold">
              {mineral.name} ({mineral.formula})
            </text>
            <text x="40" y="52" className="fill-slate-600 text-[10px]">
              Asociado a: {mineral.paragenesisContext.associatedMinerals.join(' · ')}
            </text>
          </svg>
          <p className="mt-2 text-xs text-slate-700 leading-relaxed">
            {mineral.paragenesisContext.textureDescription}
          </p>
        </div>

        <div className="text-xs text-slate-600">
          <span className="font-medium text-slate-800">Ocurrencia en mina: </span>
          {mineral.occurrenceInAntamina}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-3">
      {/* 5-Plate Selector Tabs */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Cinco placas visuales del mineral">
        {mineral.plates.map((plate, index) => {
          const isSelected = index === activePlateIndex;
          return (
            <button
              key={plate.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectPlate(index)}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {plate.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Main Visual Stage */}
      <div className="relative rounded-xl border border-slate-200 overflow-hidden bg-slate-100 min-h-[340px] flex flex-col">
        {/* Toggle between Real Photomicrograph & Interactive Stage when a real photo is attached */}
        {hasRealPhoto && (
          <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-slate-200 text-xs">
            <span className="font-mono text-slate-500 truncate">{activePlate.sourceAttribution}</span>
            <button
              type="button"
              onClick={() => setShowPhotoOverlay((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showPhotoOverlay ? (
                <>
                  <Layers className="w-3.5 h-3.5 text-blue-700" />
                  <span>{isMicroscopePlate ? 'Abrir Simulador Giratorio' : 'Ver Esquema Cristalográfico'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                  <span>Ver Fotografía Macro/Óptica</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="flex-1 min-h-[310px] flex">
          {hasRealPhoto && showPhotoOverlay ? (
            <div className="relative w-full h-[330px] bg-slate-900">
              <img
                src={activePlate.photoUrl}
                alt={`${mineral.name} — ${activePlate.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 text-white">
                <p className="text-sm font-medium">{activePlate.title}</p>
                <p className="text-xs text-slate-200 mt-0.5">{activePlate.caption}</p>
              </div>
            </div>
          ) : isMicroscopePlate ? (
            renderOpticalMicroscopeOcular()
          ) : activePlate.id === 'streak-cleavage' ? (
            renderStreakAndMohsPlate()
          ) : activePlate.id === 'paragenesis' ? (
            renderParagenesisPlate()
          ) : (
            renderHandSpecimenSvg()
          )}
        </div>

        {/* Plate Caption Bar (when schematic/simulator is active) */}
        {(!hasRealPhoto || !showPhotoOverlay) && (
          <div className="px-4 py-3 bg-white border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-900">{activePlate.title}</p>
              <span className="text-[11px] font-mono text-slate-500">{activePlate.sourceAttribution}</span>
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{activePlate.caption}</p>
          </div>
        )}
      </div>

      {/* External Simulator Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-600">
        <span className="font-medium text-slate-700">Simuladores y bases de referencia:</span>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mineral.references.mindatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium whitespace-nowrap"
          >
            <span>MINDAT.org</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={mineral.references.virtualMicroscopeEarthUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium whitespace-nowrap"
          >
            <span>Virtual Microscope</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={mineral.references.ncBioNetworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium whitespace-nowrap"
          >
            <span>NC BioNetwork</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={mineral.references.virtualMicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium whitespace-nowrap"
          >
            <span>VirtualMic (Toronto)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
