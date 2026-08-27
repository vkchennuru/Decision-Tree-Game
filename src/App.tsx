import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { LearnMode } from './components/LearnMode';
import { StudentGame } from './components/game/StudentGame';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { AssessmentHub } from './components/assessment/AssessmentHub';
import { ReportsAndEvidence } from './components/reports/ReportsAndEvidence';
import { PedagogicalGuideModal } from './components/PedagogicalGuideModal';

const MainContent: React.FC = () => {
  const { mode, setMode } = useGame();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      <div>
        <Header onOpenGuide={() => setIsGuideOpen(true)} />
        <main>
          {mode === 'home' && (
            <HomeScreen onOpenGuide={() => setIsGuideOpen(true)} />
          )}
          {mode === 'learn' && <LearnMode />}
          {mode === 'game' && <StudentGame />}
          {mode === 'teacher' && <TeacherDashboard />}
          {mode === 'assessment' && <AssessmentHub />}
          {mode === 'reports' && <ReportsAndEvidence />}
        </main>
      </div>

      {/* Pedagogical Guide Modal */}
      <PedagogicalGuideModal 
        isOpen={isGuideOpen} 
        onClose={() => setIsGuideOpen(false)} 
      />

      {/* Global Academic Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 text-center text-xs text-slate-600 no-print mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-emerald-800">🌳 DECISION TREE QUEST</span>
            <span className="text-slate-400">•</span>
            <span>Supervised Learning Educational System</span>
          </div>
          <div className="text-slate-500 text-[11px] sm:text-xs">
            SKR & SKR Government College for Women (Autonomous), Kadapa • Dept. of Computer Science
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <MainContent />
    </GameProvider>
  );
}
