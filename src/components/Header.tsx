import React from 'react';
import { 
  Trees, 
  GraduationCap, 
  Gamepad2, 
  BookOpen, 
  ClipboardCheck, 
  BarChart3, 
  HelpCircle, 
  Flame, 
  Heart, 
  Sparkles, 
  Printer 
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { AppMode } from '../types';

interface HeaderProps {
  onOpenGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenGuide }) => {
  const { mode, setMode, gameState, sessionConfig } = useGame();

  const navItems: Array<{ id: AppMode; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'teacher', label: 'Teacher Mode', icon: GraduationCap },
    { id: 'game', label: 'Student Game', icon: Gamepad2 },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'assessment', label: 'Assessment', icon: ClipboardCheck },
    { id: 'reports', label: 'Reports & Evidence', icon: BarChart3 },
  ];

  return (
    <header className="bg-emerald-900 text-white border-b border-emerald-800 shadow-md sticky top-0 z-40 no-print">
      {/* Top Banner with University / Session Info */}
      <div className="bg-emerald-950/70 border-b border-emerald-800/50 px-4 sm:px-6 py-1.5 text-xs text-emerald-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold bg-emerald-800/90 text-emerald-200 border border-emerald-700/80">
            ID: {sessionConfig.sessionId}
          </span>
          <span className="hidden sm:inline font-medium text-emerald-200">
            {sessionConfig.institution}
          </span>
          <span className="hidden md:inline text-emerald-300/80">• {sessionConfig.facultyName}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden lg:inline text-emerald-300/80">Topic: {sessionConfig.topic}</span>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-[11px] font-semibold bg-emerald-800 hover:bg-emerald-700 px-2.5 py-1 rounded-lg transition text-white border border-emerald-700/70 cursor-pointer shadow-xs"
            title="Print Classroom / Evidence Report"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main Header Brand & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Taglines */}
          <div 
            onClick={() => setMode('home')}
            className="flex items-center gap-3 cursor-pointer group select-none text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-950/30 group-hover:scale-105 transition transform text-white">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-200 transition font-mono">
                  DECISION TREE QUEST
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-800 text-emerald-200 border border-emerald-700 uppercase tracking-wide">
                  ML LAB
                </span>
              </div>
              <p className="text-xs text-emerald-200/90 italic">
                &ldquo;Can You Build the Right Tree?&rdquo;
              </p>
            </div>
          </div>

          {/* Gamification Stats Banner */}
          <div className="flex items-center gap-3 sm:gap-4 bg-emerald-800/90 border border-emerald-700/80 px-4 py-2 rounded-2xl shadow-inner text-white">
            {/* XP */}
            <div className="flex items-center gap-1.5" title="Experience Points">
              <div className="w-6 h-6 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">XP</div>
                <div className="text-sm font-bold text-amber-300 font-mono leading-none">
                  {gameState.xp}
                </div>
              </div>
            </div>

            <div className="h-6 w-px bg-emerald-700/80" />

            {/* Lives */}
            <div className="flex items-center gap-1.5" title="Active Lives">
              <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-300">
                <Heart className="w-3.5 h-3.5 fill-rose-500/40 text-rose-300" />
              </div>
              <div>
                <div className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Lives</div>
                <div className="flex items-center gap-0.5">
                  {[...Array(gameState.maxLives)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`text-xs ${i < gameState.lives ? 'text-rose-300' : 'text-emerald-950/60'}`}
                    >
                      ❤
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-6 w-px bg-emerald-700/80" />

            {/* Streak */}
            <div className="flex items-center gap-1.5" title="Answer Streak">
              <div className="w-6 h-6 rounded-full bg-orange-400/20 flex items-center justify-center text-orange-300">
                <Flame className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Streak</div>
                <div className="text-sm font-bold text-orange-200 font-mono leading-none">
                  {gameState.streak} 🔥
                </div>
              </div>
            </div>
          </div>

          {/* Quick Guide Button */}
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-100 hover:text-white bg-emerald-800 hover:bg-emerald-700 px-3.5 py-2 rounded-xl border border-emerald-700/90 transition cursor-pointer shadow-xs"
          >
            <HelpCircle className="w-4 h-4 text-emerald-300" />
            <span>How to Play</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 mt-3 pt-2.5 border-t border-emerald-800/80 overflow-x-auto pb-1">
          <button
            onClick={() => setMode('home')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              mode === 'home'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-emerald-100 hover:text-white hover:bg-emerald-800/80'
            }`}
          >
            🏠 Home
          </button>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = mode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:text-white hover:bg-emerald-800/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-700' : 'text-emerald-300'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
