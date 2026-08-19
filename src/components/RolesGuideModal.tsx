import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Sparkles, BookOpen } from 'lucide-react';
import { CLUB_ROLES } from '../data/clubData';

interface RolesGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RolesGuideModal: React.FC<RolesGuideModalProps> = ({ isOpen, onClose }) => {
  const mandatoryRoles = CLUB_ROLES.filter((r) => r.isMandatory);
  const optionalRoles = CLUB_ROLES.filter((r) => !r.isMandatory);

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="roles-guide-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl bg-white border-4 border-black shadow-2xl overflow-hidden z-10 my-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-black text-white border-b-4 border-black">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#E63B12] block">
                  REFERÊNCIA COMPLETA
                </span>
                <h3 className="font-garra font-black text-3xl sm:text-4xl uppercase tracking-tight leading-none text-white mt-0.5">
                  GUIA DAS 9 FUNÇÕES
                </h3>
              </div>
              <button
                id="btn-close-roles-modal"
                onClick={onClose}
                type="button"
                className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#E63B12] text-black hover:text-white transition-all cursor-pointer border-2 border-black"
              >
                <X className="w-6 h-6 stroke-[3]" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6 bg-zinc-50 text-black">
              {/* Mandatory */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-[#E63B12] text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    4 FUNÇÕES OBRIGATÓRIAS
                  </span>
                  <span className="text-xs font-bold text-zinc-600 uppercase tracking-wide">
                    (Prioridade Máxima)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mandatoryRoles.map((role) => (
                    <div
                      key={role.id}
                      className="p-4 bg-white border-2 border-black relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#E63B12]"></div>
                      <div className="flex items-start gap-3 pl-1">
                        <span className="text-3xl select-none">{role.emoji}</span>
                        <div>
                          <h4 className="font-garra font-black text-xl uppercase tracking-wide text-black leading-tight">
                            {role.title}
                          </h4>
                          <p className="text-xs font-semibold text-zinc-700 mt-1 leading-snug">
                            {role.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E63B12]" />
                    5 FUNÇÕES COMPLEMENTARES
                  </span>
                  <span className="text-xs font-bold text-zinc-600 uppercase tracking-wide">
                    (Aprofundamento)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {optionalRoles.map((role) => (
                    <div
                      key={role.id}
                      className="p-4 bg-white border-2 border-black relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-black"></div>
                      <div className="flex items-start gap-3 pl-1">
                        <span className="text-3xl select-none">{role.emoji}</span>
                        <div>
                          <h4 className="font-garra font-black text-xl uppercase tracking-wide text-black leading-tight">
                            {role.title}
                          </h4>
                          <p className="text-xs font-semibold text-zinc-700 mt-1 leading-snug">
                            {role.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logic Box */}
              <div className="p-4 bg-black text-white border-2 border-black text-xs leading-relaxed">
                <p className="font-garra font-black text-base uppercase text-[#E63B12] mb-1 flex items-center gap-1.5 tracking-wide">
                  <BookOpen className="w-4 h-4 text-[#E63B12]" />
                  REGRA DE DISTRIBUIÇÃO
                </p>
                <p className="font-medium text-zinc-300">
                  As 4 funções obrigatórias (Maestro, Contador de Histórias, Provocador e Experimentador) são sempre atribuídas prioritariamente entre os presentes. Havendo mais de 4 pessoas, os papéis complementares são sorteados aleatoriamente para os demais.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-white border-t-4 border-black flex justify-end">
              <button
                id="btn-understand-roles"
                onClick={onClose}
                type="button"
                className="px-6 py-2.5 bg-black hover:bg-[#E63B12] text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                ENTENDI
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
