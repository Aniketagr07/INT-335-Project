import { useState, useEffect } from 'react';
import TopBar from './components/TopBar';
import LandingView from './components/LandingView';
import ChecklistWizard from './components/ChecklistWizard';
import LiveSummarySidebar from './components/LiveSummarySidebar';
import SavedChecksDrawer from './components/SavedChecksDrawer';
import WarningSignsDrawer from './components/WarningSignsDrawer';
import Footer from './components/Footer';
import { createEmptyEvaluation } from './data/checklistData';
import {
  loadSavedChecks,
  saveCheckToHistory,
  deleteCheckFromHistory,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'checklist'
  const [currentStep, setCurrentStep] = useState(1);
  const [evaluation, setEvaluation] = useState(() => createEmptyEvaluation());
  const [savedChecks, setSavedChecks] = useState(() => loadSavedChecks());
  const [savedOpen, setSavedOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setSavedSuccess(false);
  }, [evaluation.id]);

  const handleStartNew = () => {
    setEvaluation(createEmptyEvaluation());
    setCurrentStep(1);
    setView('checklist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadPreset = (preset) => {
    setEvaluation({
      ...createEmptyEvaluation(),
      ...preset.data,
    });
    setCurrentStep(1);
    setView('checklist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCheck = () => {
    const next = saveCheckToHistory(evaluation);
    setSavedChecks(next);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleLoadSavedCheck = (item) => {
    setEvaluation(item);
    setCurrentStep(4);
    setView('checklist');
    setSavedOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSavedCheck = (id) => {
    const next = deleteCheckFromHistory(id);
    setSavedChecks(next);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F2544]">
      <TopBar
        savedCount={savedChecks.length}
        onNewCheck={handleStartNew}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
        onGoHome={() => setView('landing')}
      />

      <div className="flex-1">
        {view === 'landing' ? (
          <LandingView
            onStartNew={handleStartNew}
            onLoadPreset={handleLoadPreset}
            onOpenGuide={() => setGuideOpen(true)}
          />
        ) : (
          <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <ChecklistWizard
                  evaluation={evaluation}
                  currentStep={currentStep}
                  onStepChange={(step) => {
                    setCurrentStep(step);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onChangeEvaluation={setEvaluation}
                  onSaveCheck={handleSaveCheck}
                  savedSuccess={savedSuccess}
                />
              </div>

              <div className="lg:col-span-4">
                <LiveSummarySidebar
                  evaluation={evaluation}
                  currentStep={currentStep}
                  onJumpStep={(step) => {
                    setCurrentStep(step);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            </div>
          </main>
        )}
      </div>

      <Footer />

      <SavedChecksDrawer
        open={savedOpen}
        onClose={() => setSavedOpen(false)}
        savedChecks={savedChecks}
        onLoadCheck={handleLoadSavedCheck}
        onDeleteCheck={handleDeleteSavedCheck}
      />

      <WarningSignsDrawer open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
