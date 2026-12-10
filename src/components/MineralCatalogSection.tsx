import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Microscope } from 'lucide-react';
import { MINERALS_CATALOG } from '../data/minerals';
import { MineralClassification, MineralSpecies } from '../types/geology';
import { PetrographicMicroscopeViewer } from './PetrographicMicroscopeViewer';
import { MineralSpecimenArt } from './MineralSpecimenArt';

export const MineralCatalogSection: React.FC = () => {
  const [classFilter, setClassFilter] = useState<'Todos' | MineralClassification>('Todos');
  const [stageFilter, setStageFilter] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(MINERALS_CATALOG[0].id);
  const [activePlateIndex, setActivePlateIndex] = useState<number>(0);

  const detailRef = useRef<HTMLDivElement>(null);

  const filteredMinerals = useMemo(() => {
    return MINERALS_CATALOG.filter((m) => {
      const matchesClass = classFilter === 'Todos' || m.classification === classFilter;
      const matchesStage = stageFilter === 'Todas' || m.paragenesisContext.stage === stageFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q.length === 0 ||
        m.name.toLowerCase().includes(q) ||
        m.formula.toLowerCase().includes(q) ||
        m.mainMetal.toLowerCase().includes(q) ||
        m.chemicalGroup.toLowerCase().includes(q);
      return matchesClass && matchesStage && matchesSearch;
    });
  }, [classFilter, stageFilter, searchQuery]);

  const selectedMineral: MineralSpecies = useMemo(() => {
    const found = MINERALS_CATALOG.find((m) => m.id === selectedId);
    return found ?? MINERALS_CATALOG[0];
  }, [selectedId]);

  const currentFilteredIndex = filteredMinerals.findIndex((m) => m.id === selectedMineral.id);

  const handleSelectMineral = (id: string, scrollIntoView = false) => {
    setSelectedId(id);
    setActivePlateIndex(0);
    if (scrollIntoView && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStepMineral = (direction: -1 | 1) => {
    if (filteredMinerals.length === 0) return;
    const baseIdx = currentFilteredIndex >= 0 ? currentFilteredIndex : 0;
    const nextIdx = (baseIdx + direction + filteredMinerals.length) % filteredMinerals.length;
    handleSelectMineral(filteredMinerals[nextIdx].id, false);
  };

  return (
    <section id="catalogo" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-mono tracking-wider text-blue-700 uppercase">
            Sección B · Catálogo Interactivo de Minerales
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
            16 Especies Minerales del Yacimiento Antamina
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Colección equilibrada de 8 minerales de mena económica y 8 minerales de ganga silicatada, carbonatada y
            sulfurada. Cada ficha integra propiedades macroscópicas, 5 placas visuales y simulación óptica PPL/XPL.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            {/* Classification Segmented Control */}
            <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg" role="group" aria-label="Filtrar por clasificación">
              {(['Todos', 'Mena', 'Ganga'] as const).map((option) => {
                const count =
                  option === 'Todos'
                    ? MINERALS_CATALOG.length
                    : MINERALS_CATALOG.filter((m) => m.classification === option).length;
                const active = classFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setClassFilter(option)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option} ({count})
                  </button>
                );
              })}
            </div>

            {/* Stage Filter */}
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              aria-label="Filtrar por etapa paragenética"
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
            >
              <option value="Todas">Etapa: Todas</option>
              <option value="Pórfido / Endoskarn">Pórfido / Endoskarn</option>
              <option value="Skarn Progrado">Skarn Progrado</option>
              <option value="Skarn Retrógrado">Skarn Retrógrado</option>
              <option value="Vetas Tardías">Vetas Tardías</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar mineral, fórmula o metal..."
              aria-label="Buscar mineral, fórmula o metal"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Active Specimen Dossier (Featured Master Inspector) */}
        <div
          ref={detailRef}
          className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden scroll-mt-24"
        >
          {/* Dossier Top Header */}
          <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                <span>{selectedMineral.catalogCode}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    selectedMineral.classification === 'Mena'
                      ? 'font-semibold text-amber-800'
                      : 'font-semibold text-blue-800'
                  }
                >
                  {selectedMineral.classification === 'Mena' ? 'MENA ECONÓMICA' : 'MINERAL DE GANGA'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedMineral.chemicalGroup}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedMineral.paragenesisContext.stage}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                  {selectedMineral.name}
                </h3>
                <span className="font-mono text-base text-slate-600">{selectedMineral.formula}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleStepMineral(-1)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                aria-label="Mineral anterior"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => handleStepMineral(1)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                aria-label="Siguiente mineral"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Two-Column Dossier Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6">
            {/* Left Column: 5-Plate Interactive Visual & Optical Simulator */}
            <div className="lg:col-span-7">
              <PetrographicMicroscopeViewer
                mineral={selectedMineral}
                activePlateIndex={activePlateIndex}
                onSelectPlate={setActivePlateIndex}
              />
            </div>

            {/* Right Column: Uniform Mineralogical Data Sheet */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Block 1: Identificación Básica */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200">
                  01. Identificación Básica
                </h4>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Clasificación</dt>
                    <dd className="font-medium text-slate-900">
                      {selectedMineral.classification === 'Mena' ? 'Mena (Valor Económico)' : 'Ganga (Sin Valor Comercial)'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Metal / Elemento Principal</dt>
                    <dd className="font-medium text-slate-900 tabular-nums">{selectedMineral.mainMetal}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs text-slate-500">Presencia en Antamina</dt>
                    <dd className="text-slate-700 leading-snug mt-0.5">{selectedMineral.occurrenceInAntamina}</dd>
                  </div>
                </dl>
              </div>

              {/* Block 2: Propiedades Físicas (Muestra de Mano) */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200">
                  02. Propiedades Físicas (Muestra de Mano)
                </h4>
                <dl className="mt-3 divide-y divide-slate-100 text-sm">
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Sistema cristalino</dt>
                    <dd className="font-medium text-slate-900 text-right">{selectedMineral.physicalProperties.crystalSystem}</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Color</dt>
                    <dd className="font-medium text-slate-900 text-right">{selectedMineral.physicalProperties.color}</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Raya</dt>
                    <dd className="font-medium text-slate-900 text-right flex items-center gap-2">
                      <span
                        className="inline-block w-3 h-3 rounded-sm border border-slate-300 shrink-0"
                        style={{ backgroundColor: selectedMineral.physicalProperties.streakHex }}
                        aria-hidden="true"
                      />
                      <span>{selectedMineral.physicalProperties.streak}</span>
                    </dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Brillo</dt>
                    <dd className="font-medium text-slate-900 text-right">{selectedMineral.physicalProperties.luster}</dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Dureza (Mohs)</dt>
                    <dd className="font-mono font-medium text-slate-900 text-right tabular-nums">
                      {selectedMineral.physicalProperties.mohsHardness}
                    </dd>
                  </div>
                  <div className="py-1.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">Peso específico</dt>
                    <dd className="font-mono font-medium text-slate-900 text-right tabular-nums">
                      {selectedMineral.physicalProperties.specificGravity}
                    </dd>
                  </div>
                  <div className="py-1.5 flex flex-col gap-0.5">
                    <dt className="text-slate-500">Exfoliación / Fractura</dt>
                    <dd className="text-slate-800 text-xs leading-relaxed">
                      {selectedMineral.physicalProperties.cleavageFracture}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Block 3: Observación al Microscopio */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Microscope className="w-3.5 h-3.5 text-blue-700" />
                    <span>03. Microscopía ({selectedMineral.microscopy.sectionLabel})</span>
                  </h4>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActivePlateIndex(2)}
                      className={`px-2 py-0.5 text-[11px] font-mono rounded cursor-pointer transition-colors ${
                        activePlateIndex === 2 ? 'bg-blue-700 text-white' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Ver PPL
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePlateIndex(3)}
                      className={`px-2 py-0.5 text-[11px] font-mono rounded cursor-pointer transition-colors ${
                        activePlateIndex === 3 ? 'bg-blue-700 text-white' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Ver XPL
                    </button>
                  </div>
                </div>
                <div className="mt-3 space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <p>
                    <span className="font-semibold text-slate-900">Luz Normal (PPL): </span>
                    {selectedMineral.microscopy.pplDescription}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Luz Polarizada (XPL): </span>
                    {selectedMineral.microscopy.xplDescription}
                  </p>
                  <p className="pt-1 border-t border-slate-200 text-slate-800">
                    <span className="font-semibold text-blue-800">Clave diagnóstica: </span>
                    {selectedMineral.microscopy.diagnosticKey}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 16-Species Selection Grid */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-700 tabular-nums">
              Mostrando {filteredMinerals.length} de {MINERALS_CATALOG.length} especies minerales · Haz clic para inspeccionar sus 5 placas
            </h3>
          </div>

          {filteredMinerals.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-sm text-slate-600">
                No se encontraron minerales que coincidan con "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setClassFilter('Todos');
                  setStageFilter('Todas');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredMinerals.map((mineral) => {
                const isActive = mineral.id === selectedMineral.id;
                const specimenPhoto = mineral.plates[0]?.photoUrl;
                return (
                  <button
                    key={mineral.id}
                    type="button"
                    onClick={() => handleSelectMineral(mineral.id, true)}
                    className={`text-left rounded-xl border transition-all cursor-pointer flex flex-col justify-between overflow-hidden ${
                      isActive
                        ? 'bg-white border-blue-700 ring-2 ring-blue-700/15 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="w-full h-36 bg-slate-100 border-b border-slate-100 overflow-hidden">
                      {specimenPhoto ? (
                        <img
                          src={specimenPhoto}
                          alt={`Muestra de mano de ${mineral.name}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <MineralSpecimenArt mineral={mineral} compact />
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
                          <span>{mineral.catalogCode}</span>
                          <span
                            className={
                              mineral.classification === 'Mena'
                                ? 'font-semibold text-amber-800'
                                : 'font-semibold text-blue-800'
                            }
                          >
                            {mineral.classification}
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center gap-2">
                          <h4 className="text-base font-semibold text-slate-900 leading-tight truncate">
                            {mineral.name}
                          </h4>
                        </div>

                        <p className="mt-0.5 font-mono text-xs text-slate-600">{mineral.formula}</p>
                        <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{mineral.mainMetal}</p>
                      </div>

                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                        <span>Mohs {mineral.physicalProperties.mohsHardness}</span>
                        <span>{mineral.physicalProperties.crystalSystem.split(' ')[0]}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
