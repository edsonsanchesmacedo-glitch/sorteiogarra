import React from 'react';
import { HelpCircle, BookOpen, History } from 'lucide-react';

interface HeaderProps {
  onOpenGuide: () => void;
  onOpenHistory: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGuide,
  onOpenHistory,
  savedCount,
}) => {
  return (
    <header id="app-header" className="w-full pt-10 pb-6 text-center">
      <div className="max-w-4xl mx-auto px-4">
        {/* Subtitle / Context tag with lower prominence */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black text-white text-xs sm:text-sm font-black tracking-widest uppercase mb-4 border border-black">
          <BookOpen className="w-4 h-4 text-[#E63B12]" />
          <span>SORTEIO DO CLUBE DE LEITURA</span>
        </div>

        {/* Main Highlight Title: "DESCUBRA SEU PAPEL NO ENCONTRO DE HOJE" */}
        <h1
          id="app-main-title"
          className="font-garra font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter text-white uppercase leading-[0.9] drop-shadow-sm select-none"
        >
          DESCUBRA SEU PAPEL
        </h1>
        <div className="font-garra font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight text-black uppercase leading-none mt-2">
          NO ENCONTRO DE HOJE
        </div>

        {/* Supporting descriptive text */}
        <p className="mt-4 text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-white/90 max-w-xl mx-auto">
          DISTRIBUIÇÃO DINÂMICA DE FUNÇÕES COM PRIORIDADE PARA OS PAPÉIS OBRIGATÓRIOS
        </p>

        {/* Quick Action Buttons: Guide & History */}
        <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
          <button
            id="btn-open-roles-guide"
            onClick={onOpenGuide}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-black hover:bg-zinc-900 active:scale-98 text-white text-xs sm:text-sm font-black tracking-wider uppercase transition-all cursor-pointer border-2 border-black"
          >
            <HelpCircle className="w-4 h-4 text-[#E63B12]" />
            <span>GUIA DAS 9 FUNÇÕES</span>
          </button>

          <button
            id="btn-open-history"
            onClick={onOpenHistory}
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-zinc-200 active:scale-98 text-black text-xs sm:text-sm font-black tracking-wider uppercase transition-all cursor-pointer border-2 border-white shadow-sm"
          >
            <History className="w-4 h-4 text-[#E63B12]" />
            <span>ENCONTROS SALVOS {savedCount > 0 ? `(${savedCount})` : ''}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
