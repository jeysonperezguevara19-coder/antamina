/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GeologicalProfileSection } from './components/GeologicalProfileSection';
import { MineralCatalogSection } from './components/MineralCatalogSection';
import { OralGuideModal } from './components/OralGuideModal';

export default function App() {
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: [Brand title, one line] — [4 nav links] — [1 primary action] */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#perfil"
            className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Antamina · Atlas
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Navegación principal">
            <a
              href="#perfil"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Perfil Minero
            </a>
            <a
              href="#litologia"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Marco Litológico
            </a>
            <a
              href="#alteracion"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Alteración y Mena
            </a>
            <a
              href="#catalogo"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Catálogo (16)
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className="px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Guía de Exposición
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <GeologicalProfileSection />
        <MineralCatalogSection />
      </main>

      {/* Clean Academic & Technical Sources Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-slate-900">
              Atlas Geológico y Mineralógico — Unidad Minera Antamina
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Universidad Continental · Evaluación Final 2026-20 · Asignatura de Mineralogía y Petrología
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
            <a
              href="https://www.antamina.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              Antamina S.A.
            </a>
            <a
              href="https://www.gob.pe/ingemmet"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              INGEMMET Perú
            </a>
            <a
              href="https://www.mindat.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              MINDAT.org
            </a>
            <a
              href="https://www.virtualmicroscope.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              The Virtual Microscope
            </a>
            <a
              href="https://www.ncbionetwork.org/educational-resources/elearning/interactive-elearning-tools/virtual-microscope"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 hover:underline"
            >
              NC BioNetwork
            </a>
          </div>
        </div>
      </footer>

      <OralGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}
