import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  TrendingUp, 
  MessageSquare, 
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AssessmentTab, Question } from '../../types';
import { 
  PRE_TEST_QUESTIONS, 
  FORMATIVE_QUICK_CHECK, 
  POST_TEST_QUESTIONS 
} from '../../data/curriculumData';

export const AssessmentHub: React.FC = () => {
  const {
    preTestResult,
    setPreTestResult,
    quickCheckResult,
    setQuickCheckResult,
    postTestResult,
    setPostTestResult,
    exitTicket,
    setExitTicket,
    studentFeedback,
    setStudentFeedback,
    learningImprovement,
    recordAnswer,
    recordMisconception,
    triggerCelebration
  } = useGame();

  const [activeTab, setActiveTab] = useState<AssessmentTab>('pre_test');

  // Pre-test local state
  const [preAnswers, setPreAnswers] = useState<Record<string, number>>({});
  const [preSubmitted, setPreSubmitted] = useState<boolean>(preTestResult.completed);

  // Quick check local state
  const [qcAnswers, setQcAnswers] = useState<Record<string, number>>({});
  const [qcSubmitted, setQcSubmitted] = useState<boolean>(quickCheckResult.completed);

  // Post-test local state
  const [postAnswers, setPostAnswers] = useState<Record<string, number>>({});
  const [postSubmitted, setPostSubmitted] = useState<boolean>(postTestResult.completed);

  // Submit Pre-Test
  const handleSubmitPreTest = () => {
    let correct = 0;
    PRE_TEST_QUESTIONS.forEach((q) => {
      if (preAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    const percentage = Math.round((correct / PRE_TEST_QUESTIONS.length) * 100);
    setPreTestResult({
      completed: true,
      totalQuestions: PRE_TEST_QUESTIONS.length,
      correctAnswers: correct,
      percentage,
      answers: preAnswers,
      timestamp: new Date().toLocaleTimeString(),
    });
    setPreSubmitted(true);
    triggerCelebration();
  };

  // Submit Quick Check
  const handleSubmitQuickCheck = () => {
    let correct = 0;
    FORMATIVE_QUICK_CHECK.forEach((q) => {
      if (qcAnswers[q.id] === q.correctIndex) {
        correct++;
        recordAnswer(true, 10);
      } else {
        recordAnswer(false);
        if (q.misconceptionAlert) {
          recordMisconception(q.misconceptionAlert);
        }
      }
    });
    const percentage = Math.round((correct / FORMATIVE_QUICK_CHECK.length) * 100);
    setQuickCheckResult({
      completed: true,
      totalQuestions: FORMATIVE_QUICK_CHECK.length,
      correctAnswers: correct,
      percentage,
      answers: qcAnswers,
      timestamp: new Date().toLocaleTimeString(),
    });
    setQcSubmitted(true);
    triggerCelebration();
  };

  // Submit Post-Test
  const handleSubmitPostTest = () => {
    let correct = 0;
    POST_TEST_QUESTIONS.forEach((q) => {
      if (postAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    const percentage = Math.round((correct / POST_TEST_QUESTIONS.length) * 100);
    setPostTestResult({
      completed: true,
      totalQuestions: POST_TEST_QUESTIONS.length,
      correctAnswers: correct,
      percentage,
      answers: postAnswers,
      timestamp: new Date().toLocaleTimeString(),
    });
    setPostSubmitted(true);
    triggerCelebration();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Assessment Hub Header */}
        <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Assessment & Evaluation Suite</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Formative & Diagnostic Assessments
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-normal">
              Diagnostic Pre-Test, 10-Question Formative Quick Check, Post-Test, and Anonymous Reflection.
            </p>
          </div>

          {/* Quick Learning Improvement Badge */}
          {learningImprovement !== null && (
            <div className="bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl text-right shrink-0 shadow-sm">
              <div className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Classroom Learning Indicator</div>
              <div className="text-xl font-extrabold text-emerald-800 font-mono">
                {learningImprovement >= 0 ? `+${learningImprovement}` : learningImprovement} percentage points
              </div>
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/80">
          {[
            { id: 'pre_test', label: '1. Diagnostic Pre-Test (5 Qs)' },
            { id: 'quick_check', label: '2. Formative Quick Check (10 Qs)' },
            { id: 'post_test', label: '3. Post-Test & Learning Gain (5 Qs)' },
            { id: 'exit_ticket', label: '4. Exit Ticket' },
            { id: 'student_feedback', label: '5. Anonymous Feedback' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AssessmentTab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white border border-slate-200/80 text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ================= TAB 1: PRE-TEST ================= */}
        {activeTab === 'pre_test' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Diagnostic Pre-Test (5 Questions)</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Assess baseline student familiarity with supervised learning before classroom activities. No names collected.
                </p>
              </div>
              {preSubmitted && (
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
                  Score: {preTestResult.percentage}% ({preTestResult.correctAnswers}/5)
                </span>
              )}
            </div>

            <div className="space-y-6">
              {PRE_TEST_QUESTIONS.map((q, idx) => {
                const isSelected = preAnswers[q.id];
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        <span className="text-emerald-700 font-mono mr-2 font-black">Q{idx + 1}.</span>
                        {q.question}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-slate-600 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200 shadow-xs">
                        {q.learningObjective}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isOptSelected = isSelected === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;
                        return (
                          <button
                            key={optIdx}
                            disabled={preSubmitted}
                            onClick={() => setPreAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`w-full text-left p-3.5 rounded-xl text-xs font-mono transition-all cursor-pointer border flex items-center justify-between ${
                              preSubmitted
                                ? isCorrectOpt
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                                  : isOptSelected
                                  ? 'bg-rose-50 border-rose-400 text-rose-900 font-semibold'
                                  : 'bg-white/60 border-slate-200 text-slate-400'
                                : isOptSelected
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-xs'
                                : 'bg-white hover:bg-slate-100/70 border-slate-200 text-slate-700 shadow-xs'
                            }`}
                          >
                            <span>{opt}</span>
                            {preSubmitted && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />}
                            {preSubmitted && isOptSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-600 shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>

                    {preSubmitted && (
                      <div className="p-3.5 bg-white rounded-xl text-xs text-slate-700 border border-slate-200/90 shadow-xs">
                        <strong className="text-slate-900">Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!preSubmitted ? (
              <button
                onClick={handleSubmitPreTest}
                disabled={Object.keys(preAnswers).length < PRE_TEST_QUESTIONS.length}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Submit Diagnostic Pre-Test
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-xs font-mono font-bold text-emerald-800">
                ✓ Pre-Test Baseline Recorded ({preTestResult.percentage}%). Proceed to Classroom Activities and Student Game!
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: FORMATIVE QUICK CHECK ================= */}
        {activeTab === 'quick_check' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Formative Quick Check (10 Questions)</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comprehensive formative test covering all 10 Learning Objectives (LO1–LO10). Provides instant feedback.
                </p>
              </div>
              {qcSubmitted && (
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
                  Score: {quickCheckResult.percentage}% ({quickCheckResult.correctAnswers}/10)
                </span>
              )}
            </div>

            <div className="space-y-6">
              {FORMATIVE_QUICK_CHECK.map((q, idx) => {
                const isSelected = qcAnswers[q.id];
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        <span className="text-emerald-700 font-mono mr-2 font-black">Q{idx + 1}.</span>
                        {q.question}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 shadow-xs">
                        {q.learningObjective}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isOptSelected = isSelected === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;
                        return (
                          <button
                            key={optIdx}
                            disabled={qcSubmitted}
                            onClick={() => setQcAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`w-full text-left p-3.5 rounded-xl text-xs font-mono transition-all cursor-pointer border flex items-center justify-between ${
                              qcSubmitted
                                ? isCorrectOpt
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                                  : isOptSelected
                                  ? 'bg-rose-50 border-rose-400 text-rose-900 font-semibold'
                                  : 'bg-white/60 border-slate-200 text-slate-400'
                                : isOptSelected
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-xs'
                                : 'bg-white hover:bg-slate-100/70 border-slate-200 text-slate-700 shadow-xs'
                            }`}
                          >
                            <span>{opt}</span>
                            {qcSubmitted && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />}
                            {qcSubmitted && isOptSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-600 shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>

                    {qcSubmitted && (
                      <div className="p-3.5 bg-white rounded-xl text-xs text-slate-700 border border-slate-200/90 shadow-xs space-y-1">
                        <div><strong className="text-slate-900">Explanation:</strong> {q.explanation}</div>
                        <div className="text-emerald-700 font-mono text-[11px] font-semibold">Mapped Competency: {q.learningObjective}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!qcSubmitted ? (
              <button
                onClick={handleSubmitQuickCheck}
                disabled={Object.keys(qcAnswers).length < FORMATIVE_QUICK_CHECK.length}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Submit Formative Quick Check (+10 XP per correct)
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-xs font-mono font-bold text-emerald-800">
                ✓ Formative Quick Check Completed! Score: {quickCheckResult.percentage}% ({quickCheckResult.correctAnswers}/10).
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 3: POST-TEST & LEARNING IMPROVEMENT ================= */}
        {activeTab === 'post_test' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Summative Post-Test & Learning Gain (5 Questions)</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Measures learning attainment post-activities to calculate the Classroom Learning Indicator.
                </p>
              </div>
              {postSubmitted && (
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
                  Score: {postTestResult.percentage}% ({postTestResult.correctAnswers}/5)
                </span>
              )}
            </div>

            {/* Learning Improvement Metric Banner */}
            {postSubmitted && (
              <div className="p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase text-emerald-700 tracking-wider">Classroom Learning Indicator:</div>
                  <div className="text-2xl font-black font-mono text-slate-900 mt-1">
                    Improvement: {learningImprovement !== null ? `+${learningImprovement}` : '0'} percentage points
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Pre-Test ({preTestResult.percentage}%) ➔ Post-Test ({postTestResult.percentage}%)
                  </p>
                </div>
                <div className="text-xs font-mono text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs text-center">
                  <div className="font-semibold text-slate-800">Formula: Post-Test % – Pre-Test %</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">(Descriptive classroom indicator)</div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {POST_TEST_QUESTIONS.map((q, idx) => {
                const isSelected = postAnswers[q.id];
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        <span className="text-emerald-700 font-mono mr-2 font-black">Q{idx + 1}.</span>
                        {q.question}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 shadow-xs">
                        {q.learningObjective}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isOptSelected = isSelected === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;
                        return (
                          <button
                            key={optIdx}
                            disabled={postSubmitted}
                            onClick={() => setPostAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`w-full text-left p-3.5 rounded-xl text-xs font-mono transition-all cursor-pointer border flex items-center justify-between ${
                              postSubmitted
                                ? isCorrectOpt
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                                  : isOptSelected
                                  ? 'bg-rose-50 border-rose-400 text-rose-900 font-semibold'
                                  : 'bg-white/60 border-slate-200 text-slate-400'
                                : isOptSelected
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-xs'
                                : 'bg-white hover:bg-slate-100/70 border-slate-200 text-slate-700 shadow-xs'
                            }`}
                          >
                            <span>{opt}</span>
                            {postSubmitted && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />}
                            {postSubmitted && isOptSelected && !isCorrectOpt && <XCircle className="w-4 h-4 text-rose-600 shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>

                    {postSubmitted && (
                      <div className="p-3.5 bg-white rounded-xl text-xs text-slate-700 border border-slate-200/90 shadow-xs">
                        <strong className="text-slate-900">Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!postSubmitted ? (
              <button
                onClick={handleSubmitPostTest}
                disabled={Object.keys(postAnswers).length < POST_TEST_QUESTIONS.length}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Submit Summative Post-Test
              </button>
            ) : (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-xs font-mono font-bold text-emerald-800">
                ✓ Post-Test Complete! Classroom Evidence Metrics Updated.
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 4: EXIT TICKET ================= */}
        {activeTab === 'exit_ticket' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Student Exit Ticket (Reflection & Confidence)</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Anonymous 3-question reflection to consolidate key concepts.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  1. What is the purpose of the root node?
                </label>
                <textarea
                  value={exitTicket.purposeOfRootNode}
                  onChange={(e) => setExitTicket((prev) => ({ ...prev, purposeOfRootNode: e.target.value }))}
                  placeholder="e.g. To perform the initial split on the feature with highest Information Gain..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  2. What does a leaf represent?
                </label>
                <textarea
                  value={exitTicket.leafRepresentation}
                  onChange={(e) => setExitTicket((prev) => ({ ...prev, leafRepresentation: e.target.value }))}
                  placeholder="e.g. The terminal prediction category (e.g. PASS or FAIL)..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  3. How does a decision tree classify a new observation?
                </label>
                <textarea
                  value={exitTicket.classificationMethod}
                  onChange={(e) => setExitTicket((prev) => ({ ...prev, classificationMethod: e.target.value }))}
                  placeholder="e.g. By testing features along branch conditions from root to leaf..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              {/* Confidence Rating 1 to 4 */}
              <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <label className="text-xs font-bold text-slate-900 block">
                  Overall Confidence Rating:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { val: 1, label: '1 – Not confident' },
                    { val: 2, label: '2 – Slightly confident' },
                    { val: 3, label: '3 – Confident' },
                    { val: 4, label: '4 – Very confident' },
                  ].map((lvl) => (
                    <button
                      key={lvl.val}
                      onClick={() => setExitTicket((prev) => ({ ...prev, confidenceRating: lvl.val }))}
                      className={`p-3 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                        exitTicket.confidenceRating === lvl.val
                          ? 'bg-emerald-600 border-emerald-600 text-white font-bold shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  triggerCelebration();
                  alert('Exit ticket saved to session in-memory log!');
                }}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Save Exit Ticket Response
              </button>
            </div>
          </div>
        )}

        {/* ================= TAB 5: ANONYMOUS STUDENT FEEDBACK ================= */}
        {activeTab === 'student_feedback' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Student Anonymous Feedback Survey</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Rate on a 1–5 scale. No personally identifiable data is stored.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { key: 'gameHelpedRating', label: '"The game helped me understand decision trees."' },
                { key: 'activitiesEngagingRating', label: '"The activities made the topic more engaging."' },
                { key: 'visualizationRating', label: '"The visualization helped me understand classification."' },
                { key: 'confidenceRating', label: '"I feel more confident about decision trees."' },
              ].map((item) => (
                <div key={item.key} className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-2.5">
                  <div className="text-xs font-bold text-slate-800">{item.label}</div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setStudentFeedback((prev) => ({ ...prev, [item.key]: star }))}
                        className={`w-9 h-9 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer border ${
                          (studentFeedback as any)[item.key] === star
                            ? 'bg-amber-500 border-amber-500 text-white font-black shadow-xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {star}★
                      </button>
                    ))}
                    <span className="text-[11px] font-mono font-medium text-slate-500 ml-2">
                      {(studentFeedback as any)[item.key]} / 5 (Strongly Agree)
                    </span>
                  </div>
                </div>
              ))}

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  What was most useful?
                </label>
                <textarea
                  value={studentFeedback.mostUseful}
                  onChange={(e) => setStudentFeedback((prev) => ({ ...prev, mostUseful: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  What should be improved?
                </label>
                <textarea
                  value={studentFeedback.shouldImprove}
                  onChange={(e) => setStudentFeedback((prev) => ({ ...prev, shouldImprove: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <button
                onClick={() => {
                  triggerCelebration();
                  alert('Student feedback submitted anonymously to current session record!');
                }}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Submit Anonymous Feedback
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
