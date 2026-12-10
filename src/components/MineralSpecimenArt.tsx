import React from 'react';
import { MineralSpecies } from '../types/geology';

interface MineralSpecimenArtProps {
  mineral: MineralSpecies;
  compact?: boolean;
}

export const MineralSpecimenArt: React.FC<MineralSpecimenArtProps> = ({ mineral, compact = false }) => {
  const opt = mineral.microscopy.opticalProfile;
  const uid = `${mineral.id}-${compact ? 'sm' : 'lg'}`;

  const renderSpecificMineralBody = () => {
    switch (mineral.id) {
      case 'calcosina':
        // Dark lead-blue-grey compact metallic chalcocite with conchoidal facets
        return (
          <g transform="translate(88, 38)">
            <path
              d="M32 118 L18 76 L58 26 L124 18 L172 52 L164 116 L112 138 Z"
              fill={`url(#spec-${uid})`}
              stroke="#1e293b"
              strokeWidth="1.4"
            />
            <polygon points="58,26 124,18 112,72 48,74" fill="#64748b" opacity="0.55" />
            <polygon points="124,18 172,52 146,104 112,72" fill="#334155" opacity="0.7" />
            <path d="M48 74 Q88 58 112 72 Q132 86 146 104" fill="none" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M68 42 Q96 34 118 46" fill="none" stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth="1.2" />
          </g>
        );

      case 'bismutinita':
        // Bright tin-white radiating striated acicular blades
        return (
          <g transform="translate(65, 36)">
            <path d="M40 132 L85 96 L195 104 L224 138 L175 154 L58 152 Z" fill="#475569" stroke="#1e293b" strokeWidth="1.2" />
            {[-42, -26, -12, 2, 16, 30, 44].map((deg, idx) => (
              <g key={idx} transform={`translate(125, 118) rotate(${deg})`}>
                <polygon
                  points="-5,0 -3,-88 0,-98 3,-88 5,0"
                  fill={`url(#spec-${uid})`}
                  stroke="#334155"
                  strokeWidth="0.9"
                />
                <line x1="-1" y1="-6" x2="-1" y2="-90" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
                <line x1="2" y1="-6" x2="2" y2="-84" stroke="#64748b" strokeOpacity="0.5" strokeWidth="0.7" />
              </g>
            ))}
          </g>
        );

      case 'tetraedrita':
        // Steel-grey metallic tetrahedral crystals
        return (
          <g transform="translate(76, 36)">
            <path d="M24 134 L68 102 L182 104 L214 138 L168 156 L42 152 Z" fill="#52525b" stroke="#27272a" strokeWidth="1.2" />
            {/* Main Tetrahedron */}
            <polygon points="104,16 54,116 118,128" fill="#71717a" stroke="#18181b" strokeWidth="1.3" />
            <polygon points="104,16 118,128 168,104" fill="#3f3f46" stroke="#18181b" strokeWidth="1.3" />
            <polygon points="104,16 74,78 118,128" fill="#a1a1aa" opacity="0.45" />
            {/* Secondary Tetrahedron */}
            <polygon points="56,56 26,120 74,126" fill="#52525b" stroke="#18181b" strokeWidth="1.2" />
            <polygon points="56,56 74,126 98,104" fill="#27272a" stroke="#18181b" strokeWidth="1.2" />
            {/* Edge highlight */}
            <line x1="104" y1="16" x2="118" y2="128" stroke="#e4e4e7" strokeOpacity="0.65" strokeWidth="1.2" />
          </g>
        );

      case 'calcita':
        // Translucent pearly-white rhombohedral crystals (75/105 deg)
        return (
          <g transform="translate(76, 34)">
            <path d="M28 134 L72 104 L184 106 L210 138 L166 154 L46 152 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="1.2" />
            {/* Large Rhombohedron */}
            <polygon points="74,26 152,26 128,68 50,68" fill="#ffffff" fillOpacity="0.92" stroke="#64748b" strokeWidth="1.3" />
            <polygon points="50,68 128,68 112,126 34,126" fill="#e2e8f0" fillOpacity="0.88" stroke="#64748b" strokeWidth="1.3" />
            <polygon points="152,26 128,68 112,126 136,84" fill="#cbd5e1" fillOpacity="0.9" stroke="#64748b" strokeWidth="1.3" />
            {/* Internal cleavage lines */}
            <line x1="68" y1="54" x2="132" y2="54" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="88" y1="34" x2="72" y2="114" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
            {/* Secondary Rhombohedron */}
            <polygon points="134,58 184,58 168,90 118,90" fill="#f8fafc" fillOpacity="0.9" stroke="#64748b" strokeWidth="1.1" />
            <polygon points="118,90 168,90 156,126 106,126" fill="#e2e8f0" fillOpacity="0.85" stroke="#64748b" strokeWidth="1.1" />
          </g>
        );

      case 'diopsido':
        // Olive-green monoclinic diopside prisms on pale marble-skarn matrix
        return (
          <g transform="translate(72, 34)">
            <path d="M24 134 L70 98 L190 100 L220 136 L172 156 L42 152 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
            {[
              { x: 96, y: 24, w: 34, h: 98, rot: -8, fill: '#4d7c0f', side: '#365314' },
              { x: 132, y: 42, w: 28, h: 82, rot: 14, fill: '#65a30d', side: '#3f6212' },
              { x: 64, y: 54, w: 26, h: 72, rot: -22, fill: '#84cc16', side: '#4d7c0f' },
            ].map((p, idx) => (
              <g key={idx} transform={`rotate(${p.rot} ${p.x + p.w / 2} ${p.y + p.h / 2})`}>
                <polygon
                  points={`${p.x},${p.y + 10} ${p.x + p.w * 0.55},${p.y} ${p.x + p.w},${p.y + 12} ${p.x + p.w},${p.y + p.h} ${p.x},${p.y + p.h}`}
                  fill={p.fill}
                  stroke="#1a2e05"
                  strokeWidth="1.2"
                />
                <polygon
                  points={`${p.x + p.w * 0.55},${p.y} ${p.x + p.w},${p.y + 12} ${p.x + p.w},${p.y + p.h} ${p.x + p.w * 0.55},${p.y + p.h}`}
                  fill={p.side}
                  opacity="0.8"
                />
                <line x1={p.x + p.w * 0.28} y1={p.y + 14} x2={p.x + p.w * 0.28} y2={p.y + p.h - 4} stroke="#ecfccb" strokeOpacity="0.45" strokeWidth="1" />
              </g>
            ))}
          </g>
        );

      case 'magnetita':
        // Jet-black metallic octahedral crystals
        return (
          <g transform="translate(74, 34)">
            <path d="M26 136 L74 102 L182 104 L212 138 L166 154 L46 152 Z" fill="#3f3f46" stroke="#18181b" strokeWidth="1.2" />
            {/* Main Octahedron */}
            <polygon points="106,16 54,82 106,102" fill="#27272a" stroke="#09090b" strokeWidth="1.4" />
            <polygon points="106,16 106,102 158,80" fill="#52525b" stroke="#09090b" strokeWidth="1.4" />
            <polygon points="54,82 106,102 106,140" fill="#18181b" stroke="#09090b" strokeWidth="1.4" />
            <polygon points="106,102 158,80 106,140" fill="#09090b" stroke="#09090b" strokeWidth="1.4" />
            {/* Metallic specular highlight */}
            <polygon points="106,24 106,96 146,78" fill="#a1a1aa" opacity="0.28" />
            {/* Secondary Octahedron */}
            <polygon points="154,54 128,96 156,108" fill="#3f3f46" stroke="#09090b" strokeWidth="1.2" />
            <polygon points="154,54 156,108 184,92" fill="#18181b" stroke="#09090b" strokeWidth="1.2" />
          </g>
        );

      case 'wollastonita':
      default:
        // Snow-white silky fibrous radiating wollastonite blades
        return (
          <g transform="translate(68, 36)">
            <path d="M30 134 L76 102 L188 104 L218 136 L172 154 L48 152 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="1.2" />
            {[-38, -28, -18, -8, 2, 12, 22, 32, 42].map((deg, idx) => (
              <g key={idx} transform={`translate(124, 122) rotate(${deg})`}>
                <polygon
                  points="-6,0 -3,-82 0,-92 4,-82 5,0"
                  fill={idx % 2 === 0 ? '#ffffff' : '#f1f5f9'}
                  stroke="#94a3b8"
                  strokeWidth="0.9"
                />
                <line x1="0" y1="-6" x2="0" y2="-86" stroke="#cbd5e1" strokeWidth="0.8" />
              </g>
            ))}
          </g>
        );
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#d1d5db] select-none overflow-hidden">
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full max-h-[330px]"
        aria-label={`Muestra cristalográfica de ${mineral.name}`}
      >
        <defs>
          <radialGradient id={`bg-${uid}`} cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#e5e7eb" />
            <stop offset="100%" stopColor="#b8bec7" />
          </radialGradient>
          <linearGradient id={`spec-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={opt.pplBaseColor} />
            <stop offset="55%" stopColor={opt.pplSecondaryColor} />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="360" height="220" fill={`url(#bg-${uid})`} />
        <ellipse cx="185" cy="186" rx="110" ry="18" fill={`url(#shadow-${uid})`} />

        {renderSpecificMineralBody()}

        {!compact && (
          <g transform="translate(272, 198)">
            <line x1="0" y1="0" x2="58" y2="0" stroke="#1e293b" strokeWidth="2" />
            <line x1="0" y1="-4" x2="0" y2="4" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="58" y1="-4" x2="58" y2="4" stroke="#1e293b" strokeWidth="1.5" />
            <text x="29" y="-6" textAnchor="middle" className="fill-slate-800 text-[10px] font-mono">
              1.0 cm
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
