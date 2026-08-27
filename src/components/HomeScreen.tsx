import React from 'react';
import { 
  GraduationCap, 
  Gamepad2, 
  BookOpen, 
  ClipboardCheck, 
  BarChart3, 
  HelpCircle, 
  Trees, 
  ArrowRight, 
  Target,
  Sparkles,
  CheckCircle2,
  Award
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { LEARNING_OBJECTIVES, BADGES } from '../data/curriculumData';

interface HomeScreenProps {
  onOpenGuide: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenGuide }) => {
  const { setMode, gameState } = useGame();

  const pedagogicalSteps = [
    { label: 'TEACH', desc: 'Core Concepts & Pipeline' },
    { label: 'DEMONSTRATE', desc: 'Anatomy & Path Tracing' },
    { label: 'PLAY', desc: '5-Level Quest Challenge' },
    { label: 'PRACTICE', desc: 'Splitting & Entropy Sliders' },
    { label: 'COLLABORATE', desc: 'Team Battle Arena' },
    { label: 'ASSESS', desc: 'Diagnostic & Formative Tests' },
    { label: 'REFLECT', desc: 'Exit Ticket & Feedback' },
    { label: 'DOCUMENT', desc: 'IQAC Evidence Generation' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Hero Section - Geometric Balance Emerald Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-emerald-900 text-white p-8 sm:p-12 shadow-md border border-emerald-800">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800 border border-emerald-700 text-emerald-200 text-xs font-semibold uppercase tracking-wider">
              <Trees className="w-4 h-4 text-emerald-400" />
              <span>Computer Science • Supervised Machine Learning</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-mono">
              🌳 DECISION TREE QUEST
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-emerald-200 italic">
              &ldquo;Can You Build the Right Tree?&rdquo;
            </p>

            {/* Tagline */}
            <div className="inline-block bg-emerald-950/70 border border-emerald-800 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-emerald-100 shadow-inner">
              <span className="text-emerald-300">Learn</span> →{' '}
              <span className="text-teal-300">Explore</span> →{' '}
              <span className="text-cyan-300">Build</span> →{' '}
              <span className="text-sky-300">Predict</span> →{' '}
              <span className="text-indigo-300">Challenge</span> →{' '}
              <span className="text-amber-300">Assess</span> →{' '}
              <span className="text-rose-300">Reflect</span>
            </div>

            <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl mx-auto leading-relaxed">
              An interactive, classroom-tested educational application designed for teaching{' '}
              <strong className="text-white">Decision Tree Classification</strong> through live simulations, entropy calculators, competitive team challenges, diagnostic pre/post tests, and formal academic evidence generation.
            </p>

            {/* Main Action Buttons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 text-left">
              
              {/* Teacher Mode Button */}
              <button
                id="btn-teacher-mode"
                onClick={() => setMode('teacher')}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Lecturer Hub
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition">
                    👩‍🏫 TEACHER MODE
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Anatomy demonstration, live path simulator, class activities, and Group Battle.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-700 group-hover:translate-x-1 transition">
                  <span>Open Teaching Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Student Game Button */}
              <button
                id="btn-student-game"
                onClick={() => setMode('game')}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center group-hover:scale-110 transition">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                    5 Levels
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition">
                    🎮 STUDENT GAME
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Play 5 progressive quest levels: Tree Explorer, Follow Path, Split Choice, and Tree Master.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-teal-700 group-hover:translate-x-1 transition">
                  <span>Start Student Quest</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Learn Button */}
              <button
                id="btn-learn"
                onClick={() => setMode('learn')}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center group-hover:scale-110 transition">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    Interactive Theory
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition">
                    📚 LEARN
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Entropy equations, Information Gain breakdown, tree terminology, and formula derivations.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-700 group-hover:translate-x-1 transition">
                  <span>Explore Concepts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Assessment Button */}
              <button
                id="btn-assessment"
                onClick={() => setMode('assessment')}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:scale-110 transition">
                    <ClipboardCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    Pre/Post & Exit
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition">
                    📝 ASSESSMENT
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Diagnostic Pre-Test, 10-Question Formative Quick Check, Post-Test, and Exit Ticket.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-amber-700 group-hover:translate-x-1 transition">
                  <span>Take Assessments</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* Reports & Evidence Button */}
              <button
                id="btn-reports"
                onClick={() => setMode('reports')}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-purple-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center group-hover:scale-110 transition">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-800 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                    Institutional
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-700 transition">
                    📊 REPORTS & EVIDENCE
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    IQAC Activity Evidence Report, Evidence Index (DT-01 to DT-11), and Print/CSV Export.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-purple-700 group-hover:translate-x-1 transition">
                  <span>Generate Evidence</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

              {/* How To Play Button */}
              <button
                id="btn-how-to-play"
                onClick={onOpenGuide}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition duration-200 cursor-pointer flex flex-col justify-between text-slate-800"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:scale-110 transition">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                    Rules & Guide
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition">
                    ❓ HOW TO PLAY
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    60-minute pedagogical flow, scoring rules, lives, streak bonuses, and teacher instructions.
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-slate-700 group-hover:translate-x-1 transition">
                  <span>View Pedagogical Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>

            </div>
          </div>
        </div>

        {/* Pedagogical Pipeline Overview */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span>Classroom Pedagogical Sequence</span>
              </h2>
              <p className="text-xs text-slate-500">
                A structured learning progression designed for real Computer Science classroom engagement
              </p>
            </div>
            <div className="text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-auto">
              Suggested 60-Minute Lesson
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
            {pedagogicalSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 flex flex-col justify-between hover:border-emerald-400 hover:bg-emerald-50/40 transition shadow-xs"
              >
                <div className="text-[10px] font-mono text-emerald-700 font-bold mb-1">
                  0{idx + 1}
                </div>
                <div className="font-bold text-xs text-slate-900 tracking-wide">
                  {step.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 leading-tight">
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Objectives Section */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                <span>Course Learning Objectives (LO1 – LO10)</span>
              </h2>
              <p className="text-xs text-slate-500">
                After completing this learning experience, students should be able to:
              </p>
            </div>
            <span className="text-xs font-mono font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-xl border border-slate-200">
              10 Competencies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEARNING_OBJECTIVES.map((lo) => (
              <div 
                key={lo.id}
                className="p-4.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-400 hover:bg-emerald-50/20 transition flex items-start gap-3.5 shadow-xs"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center font-mono font-bold text-xs text-emerald-800 shrink-0 mt-0.5">
                  {lo.id}
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">
                    {lo.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lo.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {lo.mappedActivities.map((act, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] bg-white text-emerald-800 font-semibold px-2 py-0.5 rounded-md border border-slate-200"
                      >
                        ✓ {act}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Badges Showcase */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Gamified Achievement Badges</span>
              </h2>
              <p className="text-xs text-slate-500">
                Unlock mastery badges as you advance through the 5 quest levels
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
              {gameState.badges.filter((b) => b.unlocked).length} / {BADGES.length} Unlocked
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {gameState.badges.map((badge) => {
              const isUnlocked = badge.unlocked;
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl border transition text-center flex flex-col items-center justify-between ${
                    isUnlocked
                      ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-400 opacity-75'
                  }`}
                >
                  <div className="text-3xl mb-2">{badge.name.split(' ')[0]}</div>
                  <div className="font-bold text-xs text-slate-900 mb-1">
                    {badge.name.substring(badge.name.indexOf(' ') + 1)}
                  </div>
                  <p className="text-[11px] text-slate-600 mb-2 leading-tight">
                    {badge.description}
                  </p>
                  <div className="text-[10px] font-mono mt-auto">
                    {isUnlocked ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-slate-400">Locked</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
