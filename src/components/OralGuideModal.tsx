import React, { useEffect, useState } from 'react';
import { X, Play, Pause, RotateCcw } from 'lucide-react';
import { ORAL_CUE_CARDS } from '../data/antaminaProfile';

interface OralGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OralGuideModal: React.FC<OralGuideModalProps> = ({ isOpen, onClose }) => {
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen || !isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isOpen, isRunning]);

  if (!isOpen) return null;

  const mins = Math.floor(secondsElapsed / 60);
  const secs = secondsElapsed % 60;
  const formattedTime = `${mins}:${secs.toString().padStart(2, '0')}`;
  const isOverRecommended = secondsElapsed > 300; // > 5 min

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oral-guide-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-blue-700">Evaluación Final 2026-20 · Exposición Oral</p>
            <h2 id="oral-guide-title" className="text-xl font-semibold text-slate-900">
              Guía Estructurada para Exposición (3 a 5 minutos)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Cerrar guía de exposición"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Speaker Stopwatch Bar */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600">Cronómetro de ensayo:</span>
            <span
              className={`font-mono text-lg font-semibold tabular-nums ${
                isOverRecommended ? 'text-amber-700' : 'text-slate-900'
              }`}
            >
              {formattedTime} / 5:00
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setSecondsElapsed(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-medium hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Cue Cards Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {ORAL_CUE_CARDS.map((card) => (
            <div key={card.id} className="p-4 rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-base font-semibold text-slate-900">{card.title}</h3>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                  <span>{card.pillarLink}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-blue-700">{card.timeWindow}</span>
                </div>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {card.talkingPoints.map((pt, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
          <span>Sugerencia: proyecta la Sección B y gira la platina XPL en vivo durante el minuto 3.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 cursor-pointer"
          >
            Volver al Atlas
          </button>
        </div>
      </div>
    </div>
  );
};
