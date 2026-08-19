import React, { useState, useEffect } from 'react';
import { Participant, DrawResultItem, SavedMeetingDraw } from './types';
import { INITIAL_PARTICIPANTS, performSmartRoleDraw } from './data/clubData';
import { playSoftChime } from './utils/audio';
import {
  subscribeToSavedDraws,
  saveMeetingDrawToFirebase,
  deleteMeetingDrawFromFirebase,
  testFirestoreConnection,
} from './firebase';
import { Header } from './components/Header';
import { ParticipantSelector } from './components/ParticipantSelector';
import { DrawResultsView } from './components/DrawResultsView';
import { RolesGuideModal } from './components/RolesGuideModal';
import { SaveDrawModal } from './components/SaveDrawModal';
import { SavedHistoryModal } from './components/SavedHistoryModal';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Cloud } from 'lucide-react';

const STORAGE_KEY_PARTICIPANTS = 'sorteio_clube_leitura_participants_garra';
const STORAGE_KEY_DRAWS = 'sorteio_clube_leitura_saved_draws';

export default function App() {
  const [participants, setParticipants] = useState<Participant[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PARTICIPANTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return INITIAL_PARTICIPANTS;
  });

  const [savedDraws, setSavedDraws] = useState<SavedMeetingDraw[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DRAWS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return [];
  });

  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [drawResults, setDrawResults] = useState<DrawResultItem[]>([]);
  const [currentView, setCurrentView] = useState<'selection' | 'results'>('selection');
  const [isDrawing, setIsDrawing] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [currentSavedMeetingDate, setCurrentSavedMeetingDate] = useState<string | undefined>();
  const [isCurrentDrawSaved, setIsCurrentDrawSaved] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Test Firestore connection on boot and subscribe to real-time updates
  useEffect(() => {
    testFirestoreConnection().then((connected) => {
      setIsFirebaseConnected(connected);
    });

    const unsubscribe = subscribeToSavedDraws(
      (firestoreDraws) => {
        setSavedDraws(firestoreDraws);
        setIsFirebaseConnected(true);
        try {
          localStorage.setItem(STORAGE_KEY_DRAWS, JSON.stringify(firestoreDraws));
        } catch {
          // Ignore
        }
      },
      (error) => {
        console.warn('Using local storage fallback for draws:', error.message);
      }
    );

    return () => unsubscribe();
  }, []);

  // Sync participants to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PARTICIPANTS, JSON.stringify(participants));
    } catch {
      // Ignore
    }
  }, [participants]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleTogglePresence = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, present: !p.present } : p))
    );
    setErrorMessage(null);
  };

  const handleSelectAll = () => {
    setParticipants((prev) => prev.map((p) => ({ ...p, present: true })));
    setErrorMessage(null);
  };

  const handleDeselectAll = () => {
    setParticipants((prev) => prev.map((p) => ({ ...p, present: false })));
    setErrorMessage(null);
  };

  const handleResetDefault = () => {
    setParticipants(INITIAL_PARTICIPANTS);
    setErrorMessage(null);
  };

  const handleAddGuest = (name: string) => {
    const newGuest: Participant = {
      id: `guest-${Date.now()}`,
      name,
      present: true,
      isCustom: true,
    };
    setParticipants((prev) => [...prev, newGuest]);
    setErrorMessage(null);
  };

  const handleRemoveGuest = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    setErrorMessage(null);
  };

  const executeDraw = (isRedraw = false) => {
    setIsDrawing(true);
    setErrorMessage(null);
    setIsCurrentDrawSaved(false);
    setCurrentSavedMeetingDate(undefined);

    setTimeout(() => {
      // Smart Draw with historical memory to minimize consecutive role repeats
      const outcome = performSmartRoleDraw(participants, savedDraws);
      if (outcome.success) {
        setDrawResults(outcome.results);
        setCurrentView('results');
        playSoftChime();
      } else {
        setErrorMessage(outcome.error || 'Erro ao realizar sorteio.');
      }
      setIsDrawing(false);
    }, isRedraw ? 200 : 350);
  };

  const handleConfirmSave = async (
    meetingDate: string,
    bookTitle?: string,
    notes?: string
  ) => {
    if (drawResults.length === 0) return;

    const newSavedMeeting: SavedMeetingDraw = {
      id: `meeting-${Date.now()}`,
      meetingDate,
      bookTitle,
      notes,
      createdAt: Date.now(),
      results: drawResults,
    };

    // Optimistic local update
    setSavedDraws((prev) => [newSavedMeeting, ...prev.filter((d) => d.id !== newSavedMeeting.id)]);
    setIsCurrentDrawSaved(true);
    setCurrentSavedMeetingDate(meetingDate);

    try {
      await saveMeetingDrawToFirebase(newSavedMeeting);
      const formattedDate = meetingDate.split('-').reverse().join('/');
      showToast(`Sorteio de ${formattedDate} gravado no Firebase com sucesso! ☁️`);
    } catch (error) {
      console.error('Failed to write to Firebase, stored locally:', error);
      const formattedDate = meetingDate.split('-').reverse().join('/');
      showToast(`Sorteio de ${formattedDate} salvo localmente.`);
    }
  };

  const handleDeleteSavedDraw = async (id: string) => {
    setSavedDraws((prev) => prev.filter((d) => d.id !== id));
    try {
      await deleteMeetingDrawFromFirebase(id);
      showToast('Registro de encontro excluído do Firebase.');
    } catch (error) {
      console.error('Error deleting from Firebase:', error);
      showToast('Registro de encontro excluído.');
    }
  };

  const handleClearAllHistory = async () => {
    const currentList = [...savedDraws];
    setSavedDraws([]);
    try {
      await Promise.all(currentList.map((d) => deleteMeetingDrawFromFirebase(d.id)));
      showToast('Todo o histórico foi limpo no Firebase.');
    } catch (error) {
      console.error('Error clearing history:', error);
      showToast('Histórico limpo.');
    }
  };

  return (
    <div className="min-h-screen bg-[#E63B12] text-white flex flex-col justify-between selection:bg-black selection:text-white">
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <Header
          onOpenGuide={() => setIsGuideOpen(true)}
          onOpenHistory={() => setIsHistoryModalOpen(true)}
          savedCount={savedDraws.length}
        />

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 bg-black text-white border-2 border-white shadow-2xl font-black text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2.5 max-w-md w-[90%]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#E63B12] shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error banner if any */}
        {errorMessage && (
          <div className="max-w-4xl mx-auto px-4 mb-4 w-full">
            <div className="p-4 bg-black border-2 border-white text-white font-bold uppercase text-xs sm:text-sm">
              {errorMessage}
            </div>
          </div>
        )}

        {/* Main View Area */}
        <main className="flex-1 pb-12">
          <AnimatePresence mode="wait">
            {currentView === 'selection' ? (
              <motion.div
                key="selection-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.18 }}
              >
                <ParticipantSelector
                  participants={participants}
                  onTogglePresence={handleTogglePresence}
                  onSelectAll={handleSelectAll}
                  onDeselectAll={handleDeselectAll}
                  onResetDefault={handleResetDefault}
                  onAddGuest={handleAddGuest}
                  onRemoveGuest={handleRemoveGuest}
                  onDraw={() => executeDraw(false)}
                  isDrawing={isDrawing}
                  savedMeetingsCount={savedDraws.length}
                />
              </motion.div>
            ) : (
              <motion.div
                key="results-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.18 }}
              >
                <DrawResultsView
                  results={drawResults}
                  onRedraw={() => executeDraw(true)}
                  onBackToSelection={() => setCurrentView('selection')}
                  onOpenSaveModal={() => setIsSaveModalOpen(true)}
                  onOpenHistory={() => setIsHistoryModalOpen(true)}
                  isCurrentDrawSaved={isCurrentDrawSaved}
                  savedMeetingDate={currentSavedMeetingDate}
                  isDrawing={isDrawing}
                  savedMeetingsCount={savedDraws.length}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Solid Black Footer with Firebase status */}
      <footer className="relative z-10 bg-black text-white py-6 text-center text-xs font-bold uppercase tracking-wider border-t-4 border-black">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#E63B12] inline-block"></span>
            <span className="font-garra text-base tracking-wide uppercase">
              SORTEIO DO CLUBE DE LEITURA
            </span>
          </div>

          <div className="flex items-center gap-2 text-zinc-400 text-[11px]">
            <Cloud className={`w-3.5 h-3.5 ${isFirebaseConnected ? 'text-[#E63B12]' : 'text-zinc-500'}`} />
            <span>{isFirebaseConnected ? 'FIREBASE FIRESTORE CONECTADO' : 'SINCRONIZAÇÃO EM NUVEM'}</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RolesGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      
      <SaveDrawModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onConfirmSave={handleConfirmSave}
        results={drawResults}
      />

      <SavedHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        savedDraws={savedDraws}
        onDeleteDraw={handleDeleteSavedDraw}
        onClearAll={handleClearAllHistory}
      />
    </div>
  );
}
