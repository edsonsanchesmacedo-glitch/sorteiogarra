import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  BookOpen,
  Share2,
  Trash2,
  Check,
  Search,
  History,
  Users,
  Star,
  Sparkles,
} from 'lucide-react';
import { SavedMeetingDraw } from '../types';
import { formatResultsForShare } from '../data/clubData';

interface SavedHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedDraws: SavedMeetingDraw[];
  onDeleteDraw: (id: string) => void;
  onClearAll: () => void;
}

export const SavedHistoryModal: React.FC<SavedHistoryModalProps> = ({
  isOpen,
  onClose,
  savedDraws,
  onDeleteDraw,
  onClearAll,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    savedDraws.length > 0 ? savedDraws[0].id : null
  );

  const formatDateDisplay = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const year = parts[0];
        const month = parts[1];
        const day = parts[2];
        return `${day}/${month}/${year}`;
      }
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  const handleCopyMeeting = async (draw: SavedMeetingDraw) => {
    const formattedDate = formatDateDisplay(draw.meetingDate);
    const text = formatResultsForShare(draw.results, formattedDate, draw.bookTitle);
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
      setCopiedId(draw.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // Fallback
    }
  };

  const filteredDraws = savedDraws.filter((draw) => {
    const term = searchTerm.toLowerCase();
    const matchesDate = draw.meetingDate.toLowerCase().includes(term);
    const matchesBook = draw.bookTitle?.toLowerCase().includes(term);
    const matchesParticipant = draw.results.some(
      (r) =>
        r.participant.name.toLowerCase().includes(term) ||
        r.role.title.toLowerCase().includes(term)
    );
    return matchesDate || matchesBook || matchesParticipant;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="saved-history-modal"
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
            className="relative w-full max-w-4xl bg-white border-4 border-black shadow-2xl z-10 my-8 overflow-hidden flex flex-col max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-black text-white border-b-4 border-black shrink-0">
              <div className="flex items-center gap-2.5">
                <History className="w-6 h-6 text-[#E63B12]" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#E63B12] block">
                    MEMÓRIA DO CLUBE ({savedDraws.length} REGISTROS)
                  </span>
                  <h3 className="font-garra font-black text-2xl sm:text-4xl uppercase tracking-tight leading-none text-white mt-0.5">
                    HISTÓRICO DE ENCONTROS SALVOS
                  </h3>
                </div>
              </div>
              <button
                id="btn-close-history-modal"
                onClick={onClose}
                type="button"
                className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#E63B12] text-black hover:text-white transition-all cursor-pointer border-2 border-black"
              >
                <X className="w-6 h-6 stroke-[3]" />
              </button>
            </div>

            {/* Filter Bar */}
            {savedDraws.length > 0 && (
              <div className="p-4 bg-zinc-100 border-b-2 border-black flex flex-col sm:flex-row gap-3 items-center justify-between shrink-0">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filtrar por data, livro ou membro..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border-2 border-black text-xs font-bold text-black placeholder:text-zinc-400 focus:outline-none focus:border-[#E63B12]"
                  />
                </div>

                <button
                  onClick={() => {
                    if (window.confirm('Tem certeza que deseja apagar todos os sorteios salvos?')) {
                      onClearAll();
                    }
                  }}
                  type="button"
                  className="text-[11px] font-black uppercase tracking-wider text-zinc-600 hover:text-[#E63B12] underline cursor-pointer self-end sm:self-auto"
                >
                  Limpar todo histórico
                </button>
              </div>
            )}

            {/* Body / List */}
            <div className="p-6 overflow-y-auto space-y-4 bg-zinc-50 text-black flex-1">
              {savedDraws.length === 0 ? (
                <div className="text-center py-12 px-4 border-2 border-dashed border-zinc-300">
                  <History className="w-12 h-12 text-zinc-400 mx-auto mb-3" />
                  <h4 className="font-garra font-black text-2xl uppercase tracking-wide text-zinc-700">
                    NENHUM ENCONTRO SALVO AINDA
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-500 max-w-md mx-auto mt-1">
                    Após realizar um sorteio na tela principal, clique no botão{' '}
                    <strong className="text-[#E63B12]">"SALVAR SORTEIO DESSE ENCONTRO"</strong> para registrar a data e as funções sorteadas.
                  </p>
                </div>
              ) : filteredDraws.length === 0 ? (
                <div className="text-center py-8 text-xs font-bold uppercase text-zinc-500">
                  Nenhum encontro encontrado para a busca "{searchTerm}".
                </div>
              ) : (
                filteredDraws.map((draw) => {
                  const isExpanded = expandedId === draw.id;
                  const formattedDate = formatDateDisplay(draw.meetingDate);
                  const isCopied = copiedId === draw.id;
                  const mandatoryCount = draw.results.filter((r) => r.role.isMandatory).length;

                  return (
                    <div
                      key={draw.id}
                      className="bg-white border-2 border-black overflow-hidden shadow-sm transition-all"
                    >
                      {/* Meeting Header Row */}
                      <div
                        onClick={() => setExpandedId(isExpanded ? null : draw.id)}
                        className="p-4 sm:p-5 bg-white hover:bg-zinc-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer border-b border-zinc-200"
                      >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <div className="p-2.5 bg-[#E63B12] text-white shrink-0">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-garra font-black text-2xl sm:text-3xl text-black uppercase tracking-tight leading-none">
                                ENCONTRO DE {formattedDate}
                              </span>
                              {draw.bookTitle && (
                                <span className="px-2 py-0.5 bg-black text-white text-[10px] font-black uppercase tracking-widest">
                                  📖 {draw.bookTitle}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-semibold text-zinc-500 mt-1 flex items-center gap-2">
                              <span>{draw.results.length} participantes</span>
                              <span>•</span>
                              <span>{mandatoryCount} funções obrigatórias</span>
                            </p>
                          </div>
                        </div>

                        {/* Quick action buttons */}
                        <div
                          className="flex items-center gap-2 self-end sm:self-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => handleCopyMeeting(draw)}
                            type="button"
                            className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-black border border-black text-xs font-black uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 active:scale-95"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#E63B12] stroke-[3]" />
                                <span className="text-[#E63B12]">COPIADO!</span>
                              </>
                            ) : (
                              <>
                                <Share2 className="w-3.5 h-3.5 text-black" />
                                <span>COPIAR</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => {
                              if (window.confirm(`Excluir o registro do encontro de ${formattedDate}?`)) {
                                onDeleteDraw(draw.id);
                              }
                            }}
                            type="button"
                            title="Excluir este sorteio gravado"
                            className="p-1.5 text-zinc-400 hover:text-[#E63B12] hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Expanded Grid of Roles */}
                      {isExpanded && (
                        <div className="p-4 sm:p-5 bg-zinc-50 border-t-2 border-black">
                          {draw.notes && (
                            <div className="mb-4 p-2.5 bg-white border border-zinc-300 text-xs text-zinc-700 italic">
                              "{draw.notes}"
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {draw.results.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-white border-2 border-black relative overflow-hidden"
                              >
                                <div
                                  className={`absolute top-0 left-0 bottom-0 w-1 ${
                                    item.role.isMandatory ? 'bg-[#E63B12]' : 'bg-black'
                                  }`}
                                />
                                <div className="pl-2">
                                  <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 block">
                                    {item.participant.name}
                                  </span>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xl select-none">{item.role.emoji}</span>
                                    <span className="font-garra font-black text-lg text-black uppercase leading-tight truncate">
                                      {item.role.title}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-white border-t-4 border-black flex justify-end shrink-0">
              <button
                id="btn-close-history"
                onClick={onClose}
                type="button"
                className="px-6 py-2.5 bg-black hover:bg-[#E63B12] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                FECHAR
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
