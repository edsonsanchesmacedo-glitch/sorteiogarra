import React, { useState } from 'react';
import { DrawResultItem } from '../types';
import { formatResultsForShare } from '../data/clubData';
import { motion } from 'motion/react';
import {
  RotateCcw,
  Check,
  Share2,
  Users,
  Star,
  Sparkles,
  ArrowLeft,
  Flame,
  BookmarkCheck,
  History,
} from 'lucide-react';

interface DrawResultsViewProps {
  results: DrawResultItem[];
  onRedraw: () => void;
  onBackToSelection: () => void;
  onOpenSaveModal: () => void;
  onOpenHistory: () => void;
  isCurrentDrawSaved: boolean;
  savedMeetingDate?: string;
  isDrawing: boolean;
  savedMeetingsCount?: number;
}

export const DrawResultsView: React.FC<DrawResultsViewProps> = ({
  results,
  onRedraw,
  onBackToSelection,
  onOpenSaveModal,
  onOpenHistory,
  isCurrentDrawSaved,
  savedMeetingDate,
  isDrawing,
  savedMeetingsCount = 0,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyResults = async () => {
    const formattedDate = savedMeetingDate
      ? savedMeetingDate.split('-').reverse().join('/')
      : undefined;
    const text = formatResultsForShare(results, formattedDate);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const mandatoryCount = results.filter((r) => r.role.isMandatory).length;
  const optionalCount = results.filter((r) => !r.role.isMandatory).length;

  return (
    <section id="draw-results-section" className="w-full max-w-5xl mx-auto px-4 py-4">
      {/* Top Banner - Solid Black / Graphite */}
      <div className="bg-[#121212] text-white border-4 border-black p-5 sm:p-6 mb-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#E63B12] text-white">
                <Flame className="w-5 h-5 fill-current" />
              </span>
              <div>
                <h2 className="font-garra font-black text-3xl sm:text-4xl uppercase tracking-tight text-white leading-none">
                  RESULTADO DO SORTEIO
                </h2>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-400 mt-1">
                  {results.length} PAPÉIS DEFINIDOS PARA O ENCONTRO
                </p>
              </div>
            </div>

            {/* Stat chips */}
            <div className="flex items-center gap-2 mt-4 flex-wrap text-xs font-bold uppercase tracking-wider">
              <span className="px-3 py-1 bg-black border border-zinc-700 text-white flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#E63B12]" />
                {results.length} PRESENTES
              </span>
              <span className="px-3 py-1 bg-[#E63B12] text-white flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-current" />
                {mandatoryCount} OBRIGATÓRIAS
              </span>
              {optionalCount > 0 && (
                <span className="px-3 py-1 bg-zinc-800 text-zinc-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                  {optionalCount} COMPLEMENTARES
                </span>
              )}
              {savedMeetingsCount > 0 && (
                <span className="px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 flex items-center gap-1.5 text-[11px]">
                  <span className="text-[#E63B12]">⚡</span>
                  ANTI-REPETIÇÃO APLICADA
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Save Draw Button */}
            <button
              id="btn-salvar-sorteio"
              onClick={onOpenSaveModal}
              type="button"
              className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer border-2 ${
                isCurrentDrawSaved
                  ? 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-600'
                  : 'bg-[#E63B12] hover:bg-[#cf330e] text-white border-white active:scale-98 animate-pulse hover:animate-none'
              }`}
            >
              <BookmarkCheck className="w-4 h-4 text-white stroke-[2.5]" />
              <span>{isCurrentDrawSaved ? 'ENCONTRO SALVO ✓' : 'SALVAR SORTEIO DESSE ENCONTRO'}</span>
            </button>

            {/* Copy Button */}
            <button
              id="btn-copy-results"
              onClick={handleCopyResults}
              type="button"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-zinc-200 active:scale-98 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-white"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#E63B12] stroke-[3]" />
                  <span className="text-[#E63B12]">COPIADO!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-black" />
                  <span>COPIAR WHATSAPP</span>
                </>
              )}
            </button>

            {/* Redraw Button */}
            <button
              id="btn-sortear-novamente"
              onClick={onRedraw}
              disabled={isDrawing}
              type="button"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 bg-black hover:bg-zinc-900 active:scale-98 text-white font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer border-2 border-zinc-700"
            >
              <RotateCcw className={`w-4 h-4 stroke-[3] ${isDrawing ? 'animate-spin' : ''}`} />
              <span>SORTEAR NOVAMENTE</span>
            </button>
          </div>
        </div>
      </div>

      {/* Result Cards Grid */}
      <div
        id="results-grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
      >
        {results.map((item, index) => {
          const { participant, role } = item;

          return (
            <motion.div
              key={`${participant.id}-${role.id}-${index}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: index * 0.04,
                ease: 'easeOut',
              }}
              id={`result-card-${participant.id}`}
              className="relative overflow-hidden bg-white text-black border-4 border-black p-5 sm:p-6 flex flex-col justify-between shadow-xl"
            >
              {/* Top Accent Stripe */}
              <div
                className={`absolute top-0 left-0 right-0 h-2 ${
                  role.isMandatory ? 'bg-[#E63B12]' : 'bg-black'
                }`}
              />

              <div>
                {/* Participant Row */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b-2 border-black/10">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 block">
                      PARTICIPANTE
                    </span>
                    <h4 className="font-garra font-black text-2xl sm:text-3xl text-black uppercase tracking-tight leading-none mt-0.5">
                      {participant.name}
                    </h4>
                  </div>

                  {/* Badge */}
                  <span
                    className={`shrink-0 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${
                      role.isMandatory
                        ? 'bg-[#E63B12] text-white'
                        : 'bg-black text-white'
                    }`}
                  >
                    {role.isMandatory ? 'OBRIGATÓRIA' : 'ESPECIAL'}
                  </span>
                </div>

                {/* Role Emoji + Title */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-4xl sm:text-5xl select-none shrink-0">
                    {role.emoji}
                  </span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#E63B12] block">
                      FUNÇÃO ATRIBUÍDA
                    </span>
                    <h3 className="font-garra font-black text-2xl sm:text-3xl uppercase tracking-tight text-black leading-none mt-0.5">
                      {role.title.replace(/^[^\s]+\s+/, '')}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-4 text-xs sm:text-sm font-semibold text-zinc-700 leading-snug">
                  {role.description}
                </p>
              </div>

              {/* Bottom Footer Info */}
              <div className="mt-5 pt-3 border-t-2 border-black/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                <span>PAPEL #{role.number}</span>
                <span className="text-black font-extrabold">CLUBE DE LEITURA</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t-2 border-black/20 text-center sm:text-left">
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
          <button
            id="btn-back-to-presence"
            onClick={onBackToSelection}
            type="button"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:text-black bg-black hover:bg-white px-5 py-2.5 transition-all cursor-pointer border-2 border-black"
          >
            <ArrowLeft className="w-4 h-4 stroke-[3]" />
            <span>AJUSTAR LISTA DE PRESENÇA</span>
          </button>

          <button
            id="btn-view-history-from-results"
            onClick={onOpenHistory}
            type="button"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-black hover:text-white bg-white hover:bg-black px-4 py-2.5 transition-all cursor-pointer border-2 border-black"
          >
            <History className="w-4 h-4" />
            <span>VER HISTÓRICO</span>
          </button>
        </div>

        <p className="text-xs font-bold uppercase tracking-wider text-white/90">
          CLIQUE EM <span className="underline">SALVAR SORTEIO DESSE ENCONTRO</span> PARA GRAVAR O HISTÓRICO.
        </p>
      </div>
    </section>
  );
};
