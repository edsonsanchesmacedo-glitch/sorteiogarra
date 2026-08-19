import React, { useState } from 'react';
import { Participant } from '../types';
import { Check, UserPlus, Users, RotateCcw, AlertTriangle, Shuffle, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ParticipantSelectorProps {
  participants: Participant[];
  onTogglePresence: (id: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onResetDefault: () => void;
  onAddGuest: (name: string) => void;
  onRemoveGuest: (id: string) => void;
  onDraw: () => void;
  isDrawing: boolean;
  savedMeetingsCount: number;
}

export const ParticipantSelector: React.FC<ParticipantSelectorProps> = ({
  participants,
  onTogglePresence,
  onSelectAll,
  onDeselectAll,
  onResetDefault,
  onAddGuest,
  onRemoveGuest,
  onDraw,
  isDrawing,
  savedMeetingsCount,
}) => {
  const [newGuestName, setNewGuestName] = useState('');
  const [showAddGuest, setShowAddGuest] = useState(false);

  const presentCount = participants.filter((p) => p.present).length;
  const totalCount = participants.length;
  const canDraw = presentCount > 0 && presentCount <= 9;

  const handleAddGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGuestName.trim()) {
      onAddGuest(newGuestName.trim());
      setNewGuestName('');
      setShowAddGuest(false);
    }
  };

  const mandatoryCount = Math.min(presentCount, 4);
  const optionalCount = Math.max(0, presentCount - 4);

  return (
    <section id="participant-selector-section" className="w-full max-w-4xl mx-auto px-4 py-4">
      {/* Dark Graphite High-Contrast Card */}
      <div className="bg-[#121212] text-white border-4 border-black p-6 sm:p-8 shadow-2xl">
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-zinc-800">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 bg-[#E63B12] inline-block"></span>
              <h2 className="font-garra font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
                PARTICIPANTES DO ENCONTRO
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-medium text-zinc-400 mt-1">
              Desmarque quem <span className="text-[#E63B12] font-bold">NÃO ESTIVER PRESENTE</span> hoje
            </p>
          </div>

          {/* Quick Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              id="btn-select-all"
              onClick={onSelectAll}
              type="button"
              className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-white border border-zinc-700 transition-all cursor-pointer"
            >
              MARCAR TODOS
            </button>
            <button
              id="btn-deselect-all"
              onClick={onDeselectAll}
              type="button"
              className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-white border border-zinc-700 transition-all cursor-pointer"
            >
              DESMARCAR TODOS
            </button>
            <button
              id="btn-toggle-add-guest"
              onClick={() => setShowAddGuest(!showAddGuest)}
              type="button"
              className="text-xs font-bold uppercase tracking-wider px-3 py-2 bg-[#E63B12] hover:bg-[#cf330e] active:scale-95 text-white transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ CONVIDADO</span>
            </button>
          </div>
        </div>

        {/* Guest Input */}
        <AnimatePresence>
          {showAddGuest && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleAddGuestSubmit}
              className="overflow-hidden pt-4 pb-2 border-b border-zinc-800"
            >
              <div className="flex flex-col sm:flex-row gap-2 bg-zinc-900 p-3 border border-zinc-700">
                <input
                  id="input-guest-name"
                  type="text"
                  placeholder="NOME DO PARTICIPANTE CONVIDADO..."
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 bg-black border border-zinc-700 text-sm text-white placeholder:text-zinc-500 font-semibold focus:outline-none focus:border-[#E63B12]"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    id="btn-submit-guest"
                    type="submit"
                    className="px-4 py-2.5 bg-[#E63B12] hover:bg-[#cf330e] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    ADICIONAR
                  </button>
                  <button
                    id="btn-cancel-guest"
                    type="button"
                    onClick={() => setShowAddGuest(false)}
                    className="px-3 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    CANCELAR
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Participants Grid */}
        <div id="participants-list" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 my-6">
          {participants.map((participant) => {
            const isPresent = participant.present;

            return (
              <div
                key={participant.id}
                onClick={() => onTogglePresence(participant.id)}
                id={`participant-card-${participant.id}`}
                className={`relative flex items-center justify-between p-4 border-2 transition-all cursor-pointer select-none ${
                  isPresent
                    ? 'bg-black border-[#E63B12] text-white'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-500 opacity-60 hover:opacity-90'
                }`}
              >
                {/* Left side accent indicator */}
                {isPresent && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#E63B12]"></div>
                )}

                <div className="flex items-center gap-3 min-w-0 pl-1.5">
                  <div className="truncate">
                    <span
                      className={`font-garra font-black text-lg sm:text-xl uppercase tracking-wide truncate block ${
                        isPresent ? 'text-white' : 'text-zinc-500 line-through'
                      }`}
                    >
                      {participant.name}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest block">
                      {isPresent ? (
                        <span className="text-[#E63B12]">PRESENTE</span>
                      ) : (
                        <span className="text-zinc-600">AUSENTE</span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Checkbox box */}
                <div className="flex items-center gap-2 shrink-0">
                  {participant.isCustom && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveGuest(participant.id);
                      }}
                      title="Remover convidado"
                      className="text-zinc-500 hover:text-[#E63B12] text-xs px-1 font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  )}

                  <div
                    className={`w-6 h-6 flex items-center justify-center border-2 transition-all ${
                      isPresent
                        ? 'bg-[#E63B12] border-[#E63B12] text-white'
                        : 'bg-transparent border-zinc-700 text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[4]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Presence Summary Box */}
        <div className="bg-black border-2 border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-garra font-bold text-lg uppercase tracking-wide text-white">
                {presentCount} DE {totalCount} PRESENTES
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-300 font-medium">
                {presentCount === 0 ? 'Ninguém selecionado' : `${presentCount} funções a sortear`}
              </span>
            </div>

            {presentCount > 0 && presentCount <= 9 && (
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider flex-wrap">
                <span className="inline-flex items-center gap-1 text-[#E63B12]">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {mandatoryCount} OBRIGATÓRIAS
                </span>
                {optionalCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-white">
                    <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                    {optionalCount} COMPLEMENTARES
                  </span>
                )}
                <span className="text-zinc-600">•</span>
                <span className="inline-flex items-center gap-1 text-zinc-300 text-[11px]">
                  <span className="text-[#E63B12]">⚡</span>
                  <span>
                    ANTI-REPETIÇÃO ATIVA {savedMeetingsCount > 0 ? `(${savedMeetingsCount} ENCONTROS GRAVADOS)` : '(PRIMEIRO SORTEIO)'}
                  </span>
                </span>
              </div>
            )}
          </div>

          {participants.some((p) => p.isCustom) && (
            <button
              onClick={onResetDefault}
              type="button"
              className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white underline cursor-pointer inline-flex items-center gap-1 self-start sm:self-center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar lista original
            </button>
          )}
        </div>

        {/* Warnings */}
        {presentCount === 0 && (
          <div className="mt-4 p-3 bg-red-950/80 border-2 border-[#E63B12] text-white text-xs sm:text-sm font-bold uppercase tracking-wide flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#E63B12] shrink-0" />
            <span>Selecione ao menos um participante presente para realizar o sorteio.</span>
          </div>
        )}

        {presentCount > 9 && (
          <div className="mt-4 p-3 bg-zinc-900 border-2 border-yellow-500 text-yellow-300 text-xs sm:text-sm font-bold uppercase tracking-wide flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0" />
            <span>Há {presentCount} participantes, mas apenas 9 funções disponíveis. Desmarque alguns.</span>
          </div>
        )}

        {/* Primary Draw Button */}
        <div className="mt-6 pt-2 text-center">
          <button
            id="btn-sortear-funcoes"
            onClick={onDraw}
            disabled={!canDraw || isDrawing}
            type="button"
            className={`w-full py-5 px-8 font-garra font-black text-2xl sm:text-3xl tracking-wide uppercase transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-3 border-4 ${
              canDraw && !isDrawing
                ? 'bg-[#E63B12] hover:bg-[#d0310c] active:scale-[0.99] text-white border-white'
                : 'bg-zinc-800 text-zinc-600 border-zinc-700 cursor-not-allowed'
            }`}
          >
            <Shuffle className={`w-6 h-6 stroke-[3] ${isDrawing ? 'animate-spin' : ''}`} />
            <span>{isDrawing ? 'SORTEANDO PAPÉIS...' : 'SORTEAR FUNÇÕES'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
