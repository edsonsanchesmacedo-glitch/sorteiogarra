import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, BookOpen, Check, BookmarkCheck } from 'lucide-react';
import { DrawResultItem } from '../types';

interface SaveDrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSave: (meetingDate: string, bookTitle?: string, notes?: string) => void;
  results: DrawResultItem[];
}

export const SaveDrawModal: React.FC<SaveDrawModalProps> = ({
  isOpen,
  onClose,
  onConfirmSave,
  results,
}) => {
  // Default to today's date in YYYY-MM-DD
  const getTodayDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [date, setDate] = useState(getTodayDate);
  const [bookTitle, setBookTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Por favor, informe a data do encontro.');
      return;
    }
    setError(null);
    onConfirmSave(date, bookTitle.trim() || undefined, notes.trim() || undefined);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="save-draw-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-lg bg-white border-4 border-black shadow-2xl z-10 my-8 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-black text-white border-b-4 border-black">
              <div className="flex items-center gap-2.5">
                <BookmarkCheck className="w-6 h-6 text-[#E63B12]" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#E63B12] block">
                    REGISTRO HISTÓRICO
                  </span>
                  <h3 className="font-garra font-black text-2xl sm:text-3xl uppercase tracking-tight leading-none text-white mt-0.5">
                    SALVAR SORTEIO DESSE ENCONTRO
                  </h3>
                </div>
              </div>
              <button
                id="btn-close-save-modal"
                onClick={onClose}
                type="button"
                className="w-9 h-9 flex items-center justify-center bg-white hover:bg-[#E63B12] text-black hover:text-white transition-all cursor-pointer border-2 border-black"
              >
                <X className="w-5 h-5 stroke-[3]" />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-zinc-50 text-black">
              {/* Summary Pill */}
              <div className="p-3 bg-zinc-100 border-2 border-black text-xs font-bold uppercase tracking-wider flex items-center justify-between">
                <span>{results.length} PARTICIPANTES SORTEADOS</span>
                <span className="text-[#E63B12]">PRONTO P/ GRAVAR</span>
              </div>

              {/* Date Input */}
              <div>
                <label
                  htmlFor="input-meeting-date"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5 flex items-center gap-1.5"
                >
                  <Calendar className="w-4 h-4 text-[#E63B12]" />
                  <span>DATA DO ENCONTRO *</span>
                </label>
                <input
                  id="input-meeting-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-black font-bold text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#E63B12]"
                />
              </div>

              {/* Book / Topic Title (Optional) */}
              <div>
                <label
                  htmlFor="input-book-title"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5 flex items-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4 text-[#E63B12]" />
                  <span>LIVRO OU TEMA DISCUTIDO (OPCIONAL)</span>
                </label>
                <input
                  id="input-book-title"
                  type="text"
                  placeholder="Ex: Garra — Angela Duckworth"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-black text-sm font-semibold text-black placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E63B12]"
                />
              </div>

              {/* Notes (Optional) */}
              <div>
                <label
                  htmlFor="input-meeting-notes"
                  className="block text-xs font-black uppercase tracking-wider text-black mb-1.5"
                >
                  OBSERVAÇÕES ADICIONAIS (OPCIONAL)
                </label>
                <textarea
                  id="input-meeting-notes"
                  rows={2}
                  placeholder="Ex: Encontro no café central / 3 novos convidados..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border-2 border-black text-xs font-medium text-black placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E63B12]"
                />
              </div>

              {error && (
                <div className="p-2.5 bg-red-100 border border-[#E63B12] text-[#E63B12] text-xs font-bold uppercase">
                  {error}
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 border-t-2 border-zinc-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-zinc-200 hover:bg-zinc-300 text-black text-xs font-black uppercase tracking-wider cursor-pointer border-2 border-black"
                >
                  CANCELAR
                </button>
                <button
                  id="btn-confirm-save-draw"
                  type="submit"
                  className="px-6 py-2.5 bg-[#E63B12] hover:bg-[#cf330e] text-white text-xs font-black uppercase tracking-wider cursor-pointer border-2 border-black flex items-center gap-1.5 shadow-sm active:scale-98"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>GRAVAR ENCONTRO</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
