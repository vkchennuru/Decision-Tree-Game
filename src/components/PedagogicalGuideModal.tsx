import React from 'react';
import { 
  X, 
  HelpCircle, 
  Clock, 
  Flame, 
  Heart, 
  Sparkles, 
  Award, 
  GraduationCap, 
  BookOpen, 
  CheckCircle2,
  Trees
} from 'lucide-react';

interface PedagogicalGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PedagogicalGuideModal: React.FC<PedagogicalGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto no-print">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-emerald-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-mono">Pedagogical Guide & Rules</h2>
              <p className="text-xs text-emerald-200">Decision Tree Quest • 60-Minute Classroom Framework</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-emerald-800 hover:bg-emerald-700 text-emerald-100 flex items-center justify-center transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto text-slate-700 text-sm">
          
          {/* Section 1: 60-Minute Lesson Timeline */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Recommended 60-Minute Classroom Timeline</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">00–05 Min:</span> <strong>Diagnostic Pre-Test</strong> (Assessment Hub)
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">05–15 Min:</span> <strong>Concept & Anatomy Demo</strong> (Teacher Mode)
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">15–30 Min:</span> <strong>Student 5-Level Quest</strong> (Student Game)
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">30–42 Min:</span> <strong>Entropy Explorer & Battle</strong> (Teacher Arena)
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">42–52 Min:</span> <strong>Quick Check & Post-Test</strong> (Assessment Hub)
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="font-bold text-emerald-700 font-mono">52–60 Min:</span> <strong>Exit Ticket & Evidence Print</strong> (Reports Hub)
              </div>
            </div>
          </div>

          {/* Section 2: Gamification Mechanics */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Gamification Mechanics & Rules</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>XP System</span>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  Earn +10 XP per correct question, +30 XP for level completions, and bonus XP for high accuracy.
                </p>
              </div>

              <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-rose-900">
                  <Heart className="w-3.5 h-3.5 text-rose-600" />
                  <span>Lives & Health</span>
                </div>
                <p className="text-rose-800 leading-relaxed">
                  Start with 3 Lives (❤️). Incorrect answers deduct 1 life. Lives can be replenished via perfect streaks.
                </p>
              </div>

              <div className="bg-orange-50/60 border border-orange-200 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-orange-900">
                  <Flame className="w-3.5 h-3.5 text-orange-600" />
                  <span>Streak Multiplier</span>
                </div>
                <p className="text-orange-800 leading-relaxed">
                  Consecutive correct answers trigger flame multipliers and unlock special achievement badges.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Teacher Instructions */}
          <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 text-xs space-y-2 text-emerald-950">
            <div className="font-bold flex items-center gap-1.5 text-emerald-900 text-sm">
              <GraduationCap className="w-4 h-4 text-emerald-700" />
              <span>For the Lecturer / Faculty:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-emerald-900/90 leading-relaxed">
              <li>Project the <strong>Teacher Mode</strong> on the classroom smartboard / projector for the live path simulator.</li>
              <li>Use the <strong>Group Tree Builder Battle</strong> to divide the class into 4 color-coded teams (Alpha, Beta, Gamma, Delta).</li>
              <li>Track common student misconceptions automatically flagged during the Formative Quick Check.</li>
              <li>Export or print the <strong>IQAC Activity Evidence Report</strong> with full metadata for NAAC/NBA documentation.</li>
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition cursor-pointer"
          >
            Got It, Let's Play!
          </button>
        </div>

      </div>
    </div>
  );
};
