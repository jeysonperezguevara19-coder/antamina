import React, { useState } from 'react';
import {
  ANTAMINA_GENERAL_DATA,
  LITHOLOGY_UNITS,
  MINERALIZATION_MODES,
  ALTERATION_ZONES,
  PROCESSING_STAGES,
} from '../data/antaminaProfile';

export const GeologicalProfileSection: React.FC = () => {
  const [selectedRockId, setSelectedRockId] = useState<string>(LITHOLOGY_UNITS[2].id);
  const [selectedAlterationId, setSelectedAlterationId] = useState<string>(ALTERATION_ZONES[0].id);
  const [selectedProcessIdx, setSelectedProcessIdx] = useState<number>(1);

  const selectedRock = LITHOLOGY_UNITS.find((r) => r.id === selectedRockId) ?? LITHOLOGY_UNITS[0];
  const selectedAlteration =
    ALTERATION_ZONES.find((a) => a.id === selectedAlterationId) ?? ALTERATION_ZONES[0];
  const selectedProcess = PROCESSING_STAGES[selectedProcessIdx] ?? PROCESSING_STAGES[0];

  return (
    <div className="bg-white">
      {/* HERO SECTION + PILAR 1 */}
      <section id="perfil" className="pt-10 pb-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Hero Text Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-mono tracking-wider text-blue-700 uppercase">
                  Universidad Continental · Mineralogía y Petrología 2026-20
                </p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1] text-balance">
                  Unidad Minera Antamina: Skarn Polimetálico de Cu-Zn en los Andes
                </h1>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Investigación geológica y mineralógica aplicada sobre uno de los mayores depósitos tipo skarn de
                  cobre y zinc del mundo. Explora cómo la interacción entre rocas ígneas, sedimentarias y
                  metamórficas controla la extracción y flotación selectiva del mineral.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#catalogo"
                  className="px-5 py-2.5 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Explorar Catálogo (16 Minerales)
                </a>
                <a
                  href="#litologia"
                  className="px-5 py-2.5 text-sm font-medium bg-slate-100 text-slate-800 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                >
                  Ver Perfil Geológico
                </a>
              </div>
            </div>

            {/* Hero Image Column */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-88 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={ANTAMINA_GENERAL_DATA.heroImage}
                  alt="Vista panorámica del tajo abierto de la Unidad Minera Antamina en Áncash a 4,300 m s.n.m."
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                  <p className="text-xs font-mono text-slate-200">
                    San Marcos, Huari, Áncash · 4,300 m s.n.m. · {ANTAMINA_GENERAL_DATA.coordinates}
                  </p>
                  <p className="text-sm font-medium mt-0.5">
                    Tajo abierto exponiendo el contacto entre calizas cretácicas, skarn marrón y pórfido intrusivo
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pilar 1: 4-Column Operational KPI Strip below Hero Split */}
          <div className="mt-10 pt-8 border-t border-slate-200">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                01. Datos de la Mina y Operación
              </h2>
              <span className="text-xs font-mono text-slate-500">
                {ANTAMINA_GENERAL_DATA.company}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-mono text-slate-500">Ubicación y Altitud</p>
                <p className="mt-1.5 text-lg font-semibold text-slate-900 tabular-nums">
                  Áncash · 4,300 m s.n.m.
                </p>
                <p className="mt-1 text-xs text-slate-600">{ANTAMINA_GENERAL_DATA.location}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-mono text-slate-500">Tipo de Minado</p>
                <p className="mt-1.5 text-lg font-semibold text-slate-900">Tajo Abierto (Open Pit)</p>
                <p className="mt-1 text-xs text-slate-600">
                  Explotación en bancos de 15 m con segregación geometalúrgica de mena Cu-Bi y Cu-Zn.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-mono text-slate-500">Metales Producidos</p>
                <p className="mt-1.5 text-lg font-semibold text-slate-900">Cobre (Cu) y Zinc (Zn)</p>
                <p className="mt-1 text-xs text-slate-600">
                  Subproductos estratégicos: Plata (Ag), Molibdeno (Mo) y Bismuto (Bi).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-mono text-slate-500">Recuperación Metalúrgica</p>
                <p className="mt-1.5 text-lg font-semibold text-slate-900">Flotación Diferencial</p>
                <p className="mt-1 text-xs text-slate-600">
                  Chancado, molienda SAG/bolas y mineroducto de 302 km hacia Punta Lobitos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILAR 2: ROCAS HUÉSPED (MARCO LITOLÓGICO) */}
      <section id="litologia" className="py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700">
              Sección A · Pilar 2 · Marco Litológico
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900 tracking-tight text-balance">
              Rocas Huésped y Control Estructural de los Fluidos
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Antamina reúne las tres grandes familias de rocas en un mismo sistema geológico. Selecciona cada unidad
              para examinar cómo su dureza, fracturamiento o reactividad permitió el ingreso y precipitación del mineral.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Geological Cross-Section + Rock Selector */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Rock Family Selector Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {LITHOLOGY_UNITS.map((unit) => {
                  const active = unit.id === selectedRock.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedRockId(unit.id)}
                      className={`p-3.5 text-left rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className={`text-[11px] font-mono ${active ? 'text-blue-300' : 'text-blue-700'}`}>
                        Roca {unit.rockCategory}
                      </span>
                      <p className="mt-1 text-sm font-semibold leading-snug">{unit.name}</p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Lithology Detail Card */}
              <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-xs font-mono text-slate-500">
                      {selectedRock.rockCategory} · {selectedRock.formationOrAge}
                    </span>
                    <h3 className="text-xl font-semibold text-slate-900 mt-0.5">{selectedRock.name}</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 text-sm">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Mineralogía Principal
                    </h4>
                    <p className="mt-1 text-slate-700 leading-relaxed">{selectedRock.mineralogy}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Dureza, Fracturamiento y Permeabilidad
                    </h4>
                    <p className="mt-1 text-slate-700 leading-relaxed">{selectedRock.hardnessAndFracturing}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Rol en la Mineralización de Antamina
                    </h4>
                    <p className="mt-1 text-slate-900 font-medium leading-relaxed">
                      {selectedRock.roleInMineralization}
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Schematic Cross-Section Diagram */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <p className="text-xs font-mono text-slate-500 mb-3">
                  Perfil geológico esquemático del contacto intrusivo-caliza (haz clic en una zona)
                </p>
                <svg viewBox="0 0 600 170" className="w-full h-auto" aria-label="Sección transversal del skarn de Antamina">
                  {/* Sedimentary Limestone */}
                  <g
                    onClick={() => setSelectedRockId('sedimentary-limestone')}
                    className="cursor-pointer"
                  >
                    <polygon
                      points="370,20 590,20 590,150 420,150"
                      fill={selectedRock.id === 'sedimentary-limestone' ? '#dbeafe' : '#e2e8f0'}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <line x1="400" y1="55" x2="585" y2="55" stroke="#94a3b8" strokeDasharray="6 4" />
                    <line x1="410" y1="95" x2="585" y2="95" stroke="#94a3b8" strokeDasharray="6 4" />
                    <text x="500" y="78" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
                      Calizas Jumasha/Celendín
                    </text>
                    <text x="500" y="92" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
                      (Sedimentaria · Trampa CaCO₃)
                    </text>
                  </g>

                  {/* Metamorphic Marble + Exoskarn */}
                  <g
                    onClick={() => setSelectedRockId('metamorphic-skarn')}
                    className="cursor-pointer"
                  >
                    <polygon
                      points="210,20 370,20 420,150 225,150"
                      fill={selectedRock.id === 'metamorphic-skarn' ? '#fed7aa' : '#e7d5c3'}
                      stroke="#78350f"
                      strokeWidth="1.8"
                    />
                    {/* Fluid infiltration arrows */}
                    <path d="M185 85 L255 72 M185 110 L270 105" stroke="#b45309" strokeWidth="2" markerEnd="url(#arrow)" />
                    <text x="305" y="78" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                      Exoskarn + Mármol
                    </text>
                    <text x="305" y="92" textAnchor="middle" className="fill-amber-900 text-[9px] font-mono">
                      (Metamórfica · Mena Cu-Zn)
                    </text>
                  </g>

                  {/* Igneous Porphyry */}
                  <g
                    onClick={() => setSelectedRockId('igneous-porphyry')}
                    className="cursor-pointer"
                  >
                    <polygon
                      points="10,20 210,20 225,150 10,150"
                      fill={selectedRock.id === 'igneous-porphyry' ? '#cbd5e1' : '#f1f5f9'}
                      stroke="#1e293b"
                      strokeWidth="1.5"
                    />
                    {/* Stockwork fracture lines */}
                    <path d="M40 45 L140 90 M60 120 L170 60 M90 35 L165 130" stroke="#1d4ed8" strokeWidth="1" strokeOpacity="0.5" />
                    <text x="115" y="78" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                      Pórfido Cuarzomonzonítico
                    </text>
                    <text x="115" y="92" textAnchor="middle" className="fill-blue-800 text-[9px] font-mono">
                      (Ígnea · Stockwork y Fluidos)
                    </text>
                  </g>

                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Right Column: Real Contact Hand Specimen Photo */}
            <div className="lg:col-span-5">
              <figure className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={ANTAMINA_GENERAL_DATA.skarnContactImage}
                  alt="Muestra de mano del contacto entre mármol blanco, exoskarn marrón de andradita y calcopirita dorada"
                  referrerPolicy="no-referrer"
                  className="w-full h-72 object-cover"
                />
                <figcaption className="p-5 bg-white border-t border-slate-200">
                  <p className="text-xs font-mono text-slate-500">Muestra Litológica de Contacto · Antamina</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Frente de Reemplazamiento: Mármol → Skarn de Granate → Calcopirita
                  </p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    A la izquierda se observa mármol blanco recristalizado (calcita); al centro, la zona marrón de
                    granate andradita formada por fluidos ricos en sílice y hierro; y a la derecha, vetas y masas
                    doradas de calcopirita alojadas en el granate fracturado.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* PILAR 3: MINERALES DE MENA Y GANGA + MODOS DE OCURRENCIA */}
      <section id="mena-ganga" className="py-16 border-b border-slate-200 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700">
              Sección A · Pilar 3 · Mineralización
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900 tracking-tight text-balance">
              Minerales de Mena, Ganga y Estilos de Presentación
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Separar la mena económica de la ganga silicatada y sulfurada define la rentabilidad de la planta. En
              Antamina estos minerales coexisten en tres texturas de yacimiento bien diferenciadas.
            </p>
          </div>

          {/* Mena vs Ganga Comparison + Real Macro Photos */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
              <img
                src={ANTAMINA_GENERAL_DATA.oreCuImage}
                alt="Muestra de mano de bornita iridiscente y calcopirita con pirita cúbica y cuarzo"
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-amber-800">
                    MINERALES DE MENA (CON VALOR ECONÓMICO)
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900">
                    Sulfuros y Sulfosales de Cu, Zn, Pb, Mo y Bi
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Constituyen la fracción recuperable por flotación selectiva. Destacan la{' '}
                    <strong className="text-slate-900">calcopirita</strong> (CuFeS₂) y{' '}
                    <strong className="text-slate-900">bornita</strong> (Cu₅FeS₄) en zonas proximales de cobre;{' '}
                    <strong className="text-slate-900">esfalerita</strong> ((Zn,Fe)S) y{' '}
                    <strong className="text-slate-900">galena</strong> (PbS) en halos externos; junto a{' '}
                    <strong className="text-slate-900">molibdenita</strong>,{' '}
                    <strong className="text-slate-900">calcosina</strong>,{' '}
                    <strong className="text-slate-900">bismutinita</strong> y{' '}
                    <strong className="text-slate-900">tetraedrita</strong> (portadora de plata).
                  </p>
                </div>
                <a
                  href="#catalogo"
                  className="mt-4 inline-block text-xs font-medium text-blue-700 hover:underline"
                >
                  Ver las 8 fichas de mena en Sección B →
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
              <img
                src={ANTAMINA_GENERAL_DATA.oreZnImage}
                alt="Muestra de esfalerita oscura resinosa, galena cúbica y calcita blanca de ganga"
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-blue-800">
                    MINERALES DE GANGA (SIN VALOR COMERCIAL)
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900">
                    Silicatos de Skarn, Carbonatos y Sulfuros Estériles
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Acompañan a la mena formando la matriz rocosa que debe triturarse y descartarse como relave.
                    Incluyen <strong className="text-slate-900">granate andradita</strong>,{' '}
                    <strong className="text-slate-900">diópsido-hedenbergita</strong>,{' '}
                    <strong className="text-slate-900">wollastonita</strong> y{' '}
                    <strong className="text-slate-900">epidota</strong> del skarn;{' '}
                    <strong className="text-slate-900">cuarzo</strong> en vetillas;{' '}
                    <strong className="text-slate-900">calcita</strong> de mármol;{' '}
                    <strong className="text-slate-900">magnetita</strong> y{' '}
                    <strong className="text-slate-900">pirita</strong> (FeS₂, sulfuro sin valor que se deprime en planta).
                  </p>
                </div>
                <a
                  href="#catalogo"
                  className="mt-4 inline-block text-xs font-medium text-blue-700 hover:underline"
                >
                  Ver las 8 fichas de ganga en Sección B →
                </a>
              </div>
            </div>
          </div>

          {/* 3 Modes of Presentation */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {MINERALIZATION_MODES.map((mode, idx) => (
              <div key={mode.title} className="p-5 bg-white border border-slate-200 rounded-xl">
                <p className="text-xs font-mono text-slate-500">Modo 0{idx + 1}</p>
                <h4 className="mt-1 text-base font-semibold text-slate-900">{mode.title}</h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">{mode.description}</p>
                <p className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-mono text-slate-700">
                  {mode.keyMinerals}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILAR 4: ALTERACIÓN HIDROTERMAL Y TIPO DE DEPÓSITO */}
      <section id="alteracion" className="py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-700">
                Sección A · Pilar 4 · Alteración Hidrotermal y Clasificación
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900 tracking-tight text-balance">
                Zonación Térmica y Tipo de Depósito: Skarn Polimetálico de Cu-Zn
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Los fluidos hidrotermales modificaron químicamente tanto al intrusivo (endoskarn, alteración potásica y
                sericitización) como a las calizas vecinas (skarn progrado de granate-piroxeno, alteración retrógrada
                con epidota-silicificación y halo propilítico distal).
              </p>

              {/* Interactive Alteration Zone Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {ALTERATION_ZONES.map((zone) => {
                  const active = zone.id === selectedAlteration.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedAlterationId(zone.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {zone.zoneName.split(' (')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">{selectedAlteration.zoneName}</h3>
                  <span className="font-mono text-xs font-semibold text-amber-800 tabular-nums">
                    Rango térmico: {selectedAlteration.temperatureRange}
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-600">
                  Minerales diagnóstico: {selectedAlteration.diagnosticMinerals}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Cambio visible en la roca: </strong>
                  {selectedAlteration.visualAppearance}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">Importancia económica: </strong>
                  {selectedAlteration.economicSignificance}
                </p>
              </div>
            </div>

            {/* Right Column: Real XPL Thin Section Micrograph */}
            <div className="lg:col-span-5">
              <figure className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-950">
                <img
                  src={ANTAMINA_GENERAL_DATA.xplSkarnImage}
                  alt="Sección delgada de skarn bajo luz polarizada cruzada XPL mostrando granate andradita isotrópico y piroxeno diópsido birrefringente"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 object-cover"
                />
                <figcaption className="p-5 bg-white border-t border-slate-200">
                  <p className="text-xs font-mono text-slate-500">Sección Delgada · Luz Polarizada Cruzada (XPL · 100x)</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Evidencia Microscópica de Alteración Prograda y Retrógrada
                  </p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Los cristales dodecaédricos oscuros con zonación concéntrica corresponden a{' '}
                    <strong>granate andradita</strong> (isotrópico en XPL), rodeados por prismas de{' '}
                    <strong>diópsido</strong> y <strong>epidota</strong> con vivos colores de interferencia de segundo
                    orden.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* PILAR 5: EXTRACCIÓN Y PROCESAMIENTO MINERALÚRGICO */}
      <section id="procesamiento" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-700">
              Sección A · Pilar 5 · De la Mineralogía a la Planta
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900 tracking-tight text-balance">
              Cómo la Mineralogía Guía la Extracción y Flotación Selectiva
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Las propiedades físicas estudiadas en muestra de mano y microscopio —dureza de Mohs, textura de
              intercrecimiento y peso específico— determinan directamente cada etapa operativa en Antamina.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Step List */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {PROCESSING_STAGES.map((stage, idx) => {
                const active = idx === selectedProcessIdx;
                return (
                  <button
                    key={stage.stepNumber}
                    type="button"
                    onClick={() => setSelectedProcessIdx(idx)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-mono ${active ? 'text-blue-300' : 'text-blue-700'}`}>
                        Etapa {stage.stepNumber}
                      </span>
                      <span className={`text-[11px] font-mono ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                        {stage.keyParameter.split(' · ')[0]}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold">{stage.title}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail + Polished Sulfide Photo */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-blue-700">
                      Etapa {selectedProcess.stepNumber} · Fundamento Mineralógico
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">{selectedProcess.title}</h3>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed">{selectedProcess.description}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-1.5 text-xs">
                    <p className="text-slate-800">
                      <span className="font-semibold">Propiedad clave aplicada: </span>
                      {selectedProcess.mineralogicalLink}
                    </p>
                    <p className="font-mono text-slate-600 tabular-nums">{selectedProcess.keyParameter}</p>
                  </div>
                </div>

                <div className="sm:col-span-5 bg-slate-900 relative min-h-[220px]">
                  <img
                    src={ANTAMINA_GENERAL_DATA.pplSulfidesImage}
                    alt="Sección pulida bajo luz reflejada mostrando calcopirita, esfalerita con micro-inclusiones y pirita"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 text-white">
                    <p className="text-[11px] font-mono">Sección pulida · 50 µm</p>
                    <p className="text-xs text-slate-200">
                      Inclusiones de calcopirita en esfalerita guían el tamaño de molienda (P80).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
