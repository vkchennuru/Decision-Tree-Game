import React, { useState } from 'react';
import { 
  Gamepad2, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Play
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { STUDENT_OBSERVATIONS } from '../../data/curriculumData';

export const StudentGame: React.FC = () => {
  const {
    gameState,
    recordAnswer,
    completeLevel,
    unlockBadge,
    recordMisconception,
    triggerCelebration
  } = useGame();

  const [activeLevel, setActiveLevel] = useState<number>(gameState.currentLevel);

  // Level 1 State: Component Identification
  const [l1Identified, setL1Identified] = useState<Record<string, boolean>>({});
  const [l1Feedback, setL1Feedback] = useState<string | null>(null);

  // Level 2 State: Follow the Path
  const [l2SampleIndex, setL2SampleIndex] = useState<number>(0);
  const [l2Step, setL2Step] = useState<number>(1); // 1 = root question, 2 = internal question, 3 = finished
  const [l2PathAnswers, setL2PathAnswers] = useState<string[]>([]);
  const [l2Result, setL2Result] = useState<'correct' | 'wrong' | null>(null);

  // Level 3 State: Best Split
  const [l3Choice, setL3Choice] = useState<string | null>(null);

  // Level 4 State: Interactive Tree Builder
  const [l4RootFeature, setL4RootFeature] = useState<string>('Attendance');
  const [l4RootThreshold, setL4RootThreshold] = useState<number>(75);
  const [l4LeftPred, setL4LeftPred] = useState<'PASS' | 'FAIL'>('PASS');
  const [l4RightPred, setL4RightPred] = useState<'PASS' | 'FAIL'>('FAIL');
  const [l4TestAccuracy, setL4TestAccuracy] = useState<number | null>(null);

  // Level 5 State: Tree Master 8-step Challenge
  const [l5Step, setL5Step] = useState<number>(1);

  // Level 1 item definitions
  const level1Items = [
    { id: 'root', label: 'Root Node', target: 'The very top decision question in the tree' },
    { id: 'internal', label: 'Internal Node', target: 'A sub-decision node along a branch' },
    { id: 'branch', label: 'Branch', target: 'The outcome line connecting two decisions' },
    { id: 'leaf', label: 'Leaf Node', target: 'The terminal box holding final prediction' },
    { id: 'feature', label: 'Feature', target: 'Input attribute used for splitting (e.g. Study Hours)' },
    { id: 'prediction', label: 'Prediction', target: 'The target classification output (e.g. PASS)' },
  ];

  const handleL1Click = (id: string) => {
    if (!l1Identified[id]) {
      setL1Identified((prev) => ({ ...prev, [id]: true }));
      recordAnswer(true, 10);
      setL1Feedback(`Correct! You identified the ${id.toUpperCase()}. (+10 XP)`);

      const totalIdentified = Object.keys(l1Identified).length + 1;
      if (totalIdentified >= level1Items.length) {
        completeLevel(1);
        unlockBadge('badge-1');
      }
    }
  };

  // Level 2 Logic: Path Tracing
  const currentL2Sample = STUDENT_OBSERVATIONS[l2SampleIndex % STUDENT_OBSERVATIONS.length];

  const handleL2Choice = (choice: 'YES' | 'NO') => {
    if (l2Step === 1) {
      const correctChoice = currentL2Sample.attendance > 75 ? 'YES' : 'NO';
      if (choice === correctChoice) {
        setL2PathAnswers(['Attendance > 75: ' + choice]);
        recordAnswer(true, 10);
        if (choice === 'NO') {
          // Reached FAIL leaf directly
          setL2Result('correct');
          setL2Step(3);
        } else {
          // Go to Study Hours step
          setL2Step(2);
        }
      } else {
        recordAnswer(false);
        setL2Result('wrong');
        recordMisconception('MISC-02');
      }
    } else if (l2Step === 2) {
      const correctChoice = currentL2Sample.studyHours > 5 ? 'YES' : 'NO';
      if (choice === correctChoice) {
        setL2PathAnswers((prev) => [...prev, 'Study Hours > 5: ' + choice]);
        recordAnswer(true, 10);
        setL2Result('correct');
        setL2Step(3);
        completeLevel(2);
        unlockBadge('badge-3');
      } else {
        recordAnswer(false);
        setL2Result('wrong');
      }
    }
  };

  const nextL2Sample = () => {
    setL2SampleIndex((prev) => prev + 1);
    setL2Step(1);
    setL2PathAnswers([]);
    setL2Result(null);
  };

  // Level 4 Logic: Test Builder Accuracy
  const evaluateL4Tree = () => {
    let correct = 0;
    STUDENT_OBSERVATIONS.forEach((obs) => {
      let pred: 'PASS' | 'FAIL' = 'FAIL';
      if (l4RootFeature === 'Attendance') {
        pred = obs.attendance > l4RootThreshold ? l4LeftPred : l4RightPred;
      } else if (l4RootFeature === 'Study Hours') {
        pred = obs.studyHours > (l4RootThreshold === 75 ? 5 : l4RootThreshold) ? l4LeftPred : l4RightPred;
      } else {
        pred = obs.assignmentsDone > 6 ? l4LeftPred : l4RightPred;
      }

      if (pred === obs.actualStatus) {
        correct++;
      }
    });

    const acc = Math.round((correct / STUDENT_OBSERVATIONS.length) * 100);
    setL4TestAccuracy(acc);
    if (acc >= 80) {
      recordAnswer(true, 25);
      completeLevel(4);
      unlockBadge('badge-2');
    } else {
      recordAnswer(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Game Header Bar with HUD */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Student Quest Arena</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
              🌳 Become a Tree Master (5 Levels)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Complete progressive hands-on tasks, earn XP, protect your lives, and unlock mastery badges.
            </p>
          </div>

          {/* Gamification HUD */}
          <div className="flex items-center gap-4 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Total XP</div>
              <div className="text-lg font-extrabold font-mono text-emerald-800">
                {gameState.xp} ⭐
              </div>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Lives</div>
              <div className="text-sm font-bold text-rose-600 font-mono">
                {'❤'.repeat(gameState.lives)}{'🤍'.repeat(Math.max(0, gameState.maxLives - gameState.lives))}
              </div>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Streak</div>
              <div className="text-sm font-bold text-amber-600 font-mono">
                {gameState.streak} 🔥
              </div>
            </div>
          </div>
        </div>

        {/* Level Progression Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
          {[
            { num: 1, title: 'Level 1: Tree Explorer', badge: '🌱' },
            { num: 2, title: 'Level 2: Follow Path', badge: '🌳' },
            { num: 3, title: 'Level 3: Best Split', badge: '💡' },
            { num: 4, title: 'Level 4: Tree Builder', badge: '🌿' },
            { num: 5, title: 'Level 5: Tree Master', badge: '👑' },
          ].map((lvl) => {
            const isCompleted = gameState.levelProgress[lvl.num];
            const isActive = activeLevel === lvl.num;
            return (
              <button
                key={lvl.num}
                onClick={() => setActiveLevel(lvl.num)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>{lvl.badge}</span>
                <span>{lvl.title}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 ml-1" />}
              </button>
            );
          })}
        </div>

        {/* ================= LEVEL 1: TREE EXPLORER ================= */}
        {activeLevel === 1 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>🌱 LEVEL 1 – TREE EXPLORER</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Click and match the 6 essential anatomical components of a Decision Tree. (+10 XP per correct item)
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                {Object.keys(l1Identified).length} / {level1Items.length} Found
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {level1Items.map((item) => {
                const isMatched = l1Identified[item.id];
                return (
                  <button
                    key={item.id}
                    onClick={() => handleL1Click(item.id)}
                    disabled={isMatched}
                    className={`p-5 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-xs'
                        : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-emerald-300 text-slate-800 shadow-xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm text-slate-900 font-mono">{item.label}</span>
                        {isMatched ? (
                          <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> +10 XP
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400 font-mono">[ Click to Identify ]</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.target}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {l1Feedback && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-800 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{l1Feedback}</span>
              </div>
            )}
          </div>
        )}

        {/* ================= LEVEL 2: FOLLOW THE PATH ================= */}
        {activeLevel === 2 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>🌳 LEVEL 2 – FOLLOW THE PATH</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Trace the observation through each decision branch. Pick YES or NO at each node.
                </p>
              </div>
              <button
                onClick={nextL2Sample}
                className="text-xs font-bold bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 cursor-pointer shadow-xs"
              >
                Next Student Observation ➔
              </button>
            </div>

            {/* Observation Card */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-500 uppercase">Current Observation:</div>
                <div className="text-lg font-bold text-slate-900 font-mono">{currentL2Sample.name}</div>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  Attendance: <strong className="text-emerald-700">{currentL2Sample.attendance}%</strong>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  Study Hours: <strong className="text-sky-700">{currentL2Sample.studyHours} hrs</strong>
                </div>
              </div>
            </div>

            {/* Current Decision Node Step */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="text-xs font-bold text-slate-500 uppercase">
                {l2Step === 1 && 'Decision Step 1 (Root Node):'}
                {l2Step === 2 && 'Decision Step 2 (Internal Node):'}
                {l2Step === 3 && 'Classification Completed!'}
              </div>

              <div className="text-base font-bold text-slate-900 font-mono">
                {l2Step === 1 && `Is Attendance (${currentL2Sample.attendance}%) > 75%?`}
                {l2Step === 2 && `Is Study Hours (${currentL2Sample.studyHours} hrs) > 5?`}
                {l2Step === 3 && `Reached Leaf Node: ${currentL2Sample.actualStatus}`}
              </div>

              {l2Step < 3 && (
                <div className="flex gap-4 pt-2">
                  <button
                    onClick={() => handleL2Choice('YES')}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs font-mono transition cursor-pointer shadow-xs"
                  >
                    YES ➔
                  </button>
                  <button
                    onClick={() => handleL2Choice('NO')}
                    className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl text-xs font-mono transition cursor-pointer shadow-xs"
                  >
                    NO ➔
                  </button>
                </div>
              )}

              {/* Path History */}
              {l2PathAnswers.length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-1 font-mono text-xs text-slate-700">
                  <div className="font-semibold text-slate-500">Traced Branch History:</div>
                  {l2PathAnswers.map((ans, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-white border border-slate-200 text-emerald-800">
                      ✓ {ans}
                    </div>
                  ))}
                </div>
              )}

              {l2Result === 'correct' && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-xs">
                  <span>🎉 Correct Path! Reached final prediction: {currentL2Sample.actualStatus}</span>
                  <button
                    onClick={nextL2Sample}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-mono cursor-pointer"
                  >
                    Next Instance
                  </button>
                </div>
              )}

              {l2Result === 'wrong' && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2 shadow-xs">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Incorrect branch! You lost 1 life. Check the numerical threshold condition.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= LEVEL 3: CHOOSE THE BEST SPLIT ================= */}
        {activeLevel === 3 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>💡 LEVEL 3 – CHOOSE THE BEST SPLIT</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Evaluate 3 candidate splits and select the one that produces the maximum Information Gain.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: 'split-1', name: 'Feature A: Humidity', entropyAfter: 0.85, ig: 0.15, desc: 'Leaves 2 heavily mixed branches (60/40)' },
                { id: 'split-2', name: 'Feature B: Outlook', entropyAfter: 0.28, ig: 0.72, desc: 'Produces 1 completely pure branch and 2 near-pure branches' },
                { id: 'split-3', name: 'Feature C: Wind', entropyAfter: 0.92, ig: 0.08, desc: 'Nearly identical distribution on both sides' },
              ].map((feat) => {
                const isSelected = l3Choice === feat.id;
                const isCorrect = feat.id === 'split-2';
                return (
                  <div
                    key={feat.id}
                    className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 transition shadow-xs ${
                      isSelected
                        ? isCorrect
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-rose-50 border-rose-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900 font-mono">{feat.name}</div>
                      <div className="text-xs text-slate-600 mt-1">{feat.desc}</div>
                      <div className="mt-3 p-3 rounded-xl bg-white border border-slate-200 font-mono text-xs space-y-1">
                        <div className="text-slate-700">Remaining Entropy: <span className="text-amber-700 font-bold">{feat.entropyAfter}</span></div>
                        <div className="text-slate-700">Information Gain: <span className="text-emerald-700 font-bold">{feat.ig}</span></div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setL3Choice(feat.id);
                        if (isCorrect) {
                          recordAnswer(true, 15);
                          completeLevel(3);
                          unlockBadge('badge-4');
                        } else {
                          recordAnswer(false);
                          recordMisconception('MISC-03');
                        }
                      }}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition cursor-pointer shadow-xs"
                    >
                      Select {feat.name.split(':')[0]}
                    </button>
                  </div>
                );
              })}
            </div>

            {l3Choice === 'split-2' && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>🎉 Excellent! Outlook maximizes Information Gain (IG = 0.72) and drastically eliminates uncertainty. Level 3 Mastered!</span>
              </div>
            )}
          </div>
        )}

        {/* ================= LEVEL 4: TREE BUILDER ================= */}
        {activeLevel === 4 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>🌿 LEVEL 4 – TREE BUILDER</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Construct your own decision tree rules, then test your model on unseen student observations to calculate test accuracy.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Construction Form */}
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 font-mono">1. Configure Root Splitting Rule:</h3>

                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">Select Root Feature:</label>
                  <select
                    value={l4RootFeature}
                    onChange={(e) => setL4RootFeature(e.target.value)}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-xl p-2.5 font-mono shadow-xs"
                  >
                    <option value="Attendance">Attendance (40% - 100%)</option>
                    <option value="Study Hours">Study Hours (0 - 12 hrs)</option>
                    <option value="Assignments">Assignments Done (0 - 10)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">Splitting Threshold Condition (&gt;):</label>
                  <input
                    type="number"
                    value={l4RootThreshold}
                    onChange={(e) => setL4RootThreshold(parseInt(e.target.value) || 0)}
                    className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-xl p-2.5 font-mono shadow-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="text-xs text-emerald-800 font-bold block mb-1">If Condition is YES:</label>
                    <select
                      value={l4LeftPred}
                      onChange={(e) => setL4LeftPred(e.target.value as 'PASS' | 'FAIL')}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-xl p-2.5 font-mono shadow-xs"
                    >
                      <option value="PASS">Predict PASS</option>
                      <option value="FAIL">Predict FAIL</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-rose-800 font-bold block mb-1">If Condition is NO:</label>
                    <select
                      value={l4RightPred}
                      onChange={(e) => setL4RightPred(e.target.value as 'PASS' | 'FAIL')}
                      className="w-full bg-white border border-slate-300 text-slate-900 text-xs rounded-xl p-2.5 font-mono shadow-xs"
                    >
                      <option value="FAIL">Predict FAIL</option>
                      <option value="PASS">Predict PASS</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={evaluateL4Tree}
                  className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs font-mono transition cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                >
                  <Play className="w-4 h-4" />
                  <span>Test Tree Model on Dataset</span>
                </button>
              </div>

              {/* Visualized Constructed Tree & Evaluation */}
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500 uppercase">Tree Topology:</div>
                  
                  <div className="p-5 bg-white rounded-2xl border border-slate-200 text-center space-y-3 font-mono text-xs shadow-xs">
                    <div className="inline-block px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 font-bold">
                      [Root]: {l4RootFeature} &gt; {l4RootThreshold}?
                    </div>
                    <div className="flex justify-around text-slate-400">
                      <span>↙ YES</span>
                      <span>NO ↘</span>
                    </div>
                    <div className="flex justify-around">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-200 font-bold">
                        Leaf: {l4LeftPred}
                      </span>
                      <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-lg border border-rose-200 font-bold">
                        Leaf: {l4RightPred}
                      </span>
                    </div>
                  </div>
                </div>

                {l4TestAccuracy !== null && (
                  <div className={`p-4 rounded-2xl border shadow-xs ${
                    l4TestAccuracy >= 80
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs uppercase">Model Accuracy:</span>
                      <span className="text-2xl font-black font-mono">{l4TestAccuracy}%</span>
                    </div>
                    <p className="text-xs mt-1">
                      {l4TestAccuracy >= 80
                        ? '🎉 High accuracy achieved! Your decision boundaries successfully separated Pass/Fail students.'
                        : '⚠️ Low accuracy. Try adjusting your splitting feature or threshold condition.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= LEVEL 5: TREE MASTER CHALLENGE ================= */}
        {activeLevel === 5 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <span>👑 LEVEL 5 – TREE MASTER CHALLENGE</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Comprehensive capstone: Target ID, Feature selection, Root split, Test classification, and Error review.
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
                Step {l5Step} / 4
              </span>
            </div>

            {/* 8-Step Progressive Form */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-6 shadow-xs">
              {l5Step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Step 1: Identify the Target Variable</h3>
                  <p className="text-xs text-slate-600">
                    In a dataset predicting student academic performance with columns [Student_ID, Attendance, Study_Hours, Final_Result], which column is the Target Variable?
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {['Student_ID', 'Attendance', 'Study_Hours', 'Final_Result'].map((col) => (
                      <button
                        key={col}
                        onClick={() => {
                          if (col === 'Final_Result') {
                            recordAnswer(true, 10);
                            setL5Step(2);
                          } else {
                            recordAnswer(false);
                          }
                        }}
                        className="p-3 bg-white hover:bg-slate-100 text-slate-800 font-mono text-xs rounded-xl border border-slate-200 cursor-pointer text-left shadow-xs"
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {l5Step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Step 2: Identify Candidate Features</h3>
                  <p className="text-xs text-slate-600">
                    Which features should the algorithm evaluate as candidate splitting attributes?
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      onClick={() => {
                        recordAnswer(true, 10);
                        setL5Step(3);
                      }}
                      className="p-3 bg-white hover:bg-slate-100 text-slate-800 font-mono text-xs rounded-xl border border-slate-200 cursor-pointer text-left shadow-xs"
                    >
                      ✓ Attendance and Study_Hours (Excluding arbitrary Student_ID)
                    </button>
                    <button
                      onClick={() => recordAnswer(false)}
                      className="p-3 bg-white hover:bg-slate-100 text-slate-800 font-mono text-xs rounded-xl border border-slate-200 cursor-pointer text-left shadow-xs"
                    >
                      ✗ Student_ID only
                    </button>
                  </div>
                </div>
              )}

              {l5Step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Step 3: Select Root Feature</h3>
                  <p className="text-xs text-slate-600">
                    Attendance gives IG = 0.65; Study Hours gives IG = 0.42. Which feature MUST be selected as Root Node?
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        recordAnswer(true, 10);
                        setL5Step(4);
                      }}
                      className="flex-1 p-3 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs rounded-xl cursor-pointer shadow-xs font-bold"
                    >
                      Attendance (Highest Information Gain)
                    </button>
                    <button
                      onClick={() => recordAnswer(false)}
                      className="flex-1 p-3 bg-white hover:bg-slate-100 text-slate-800 font-mono text-xs rounded-xl cursor-pointer border border-slate-200 shadow-xs"
                    >
                      Study Hours
                    </button>
                  </div>
                </div>
              )}

              {l5Step >= 4 && (
                <div className="space-y-4 text-center py-4">
                  <div className="text-4xl">👑</div>
                  <h3 className="text-lg font-bold text-slate-900">Decision Tree Master Challenge Completed!</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    You have mastered end-to-end Decision Tree Classification in Supervised Learning, tracing paths, evaluating entropy, and validating model predictions.
                  </p>
                  <button
                    onClick={() => {
                      completeLevel(5);
                      unlockBadge('badge-5');
                      triggerCelebration();
                    }}
                    className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl text-xs uppercase tracking-wider font-mono cursor-pointer shadow-xs"
                  >
                    Claim Master Crown & Badge 👑
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
