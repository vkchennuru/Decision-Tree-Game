import React, { useState } from 'react';
import { 
  GraduationCap, 
  Layers, 
  Binary, 
  Sparkles, 
  Trophy, 
  ClipboardCheck, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Plus, 
  Minus, 
  RotateCcw, 
  Sliders, 
  Table, 
  Clock,
  ArrowRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { TeacherTab } from '../../types';
import { WEATHER_DATASET } from '../../data/curriculumData';
import { 
  calculateBinaryEntropy, 
  calculateInformationGain, 
  traceStudentDecisionTree 
} from '../../utils/mathUtils';

export const TeacherDashboard: React.FC = () => {
  const { 
    sessionConfig, 
    teams, 
    updateTeamScore, 
    resetTeamScores,
    exitTicket,
    quickCheckResult,
    learningImprovement,
    recordMisconception,
    triggerCelebration
  } = useGame();

  const [activeTab, setActiveTab] = useState<TeacherTab>('introduce');

  // Demonstrate Tab State: Live student path sliders
  const [demoAttendance, setDemoAttendance] = useState<number>(82);
  const [demoStudyHours, setDemoStudyHours] = useState<number>(6);
  const pathResult = traceStudentDecisionTree(demoAttendance, demoStudyHours);

  // Demonstrate: Clickable anatomy state
  const [demoActiveNode, setDemoActiveNode] = useState<'root' | 'internal' | 'branch' | 'leaf'>('root');

  // Activity 1: Tree Explorer state
  const [act1SelectedFeature, setAct1SelectedFeature] = useState<string | null>(null);

  // Activity 2: Entropy Explorer state
  const [act2Preset, setAct2Preset] = useState<string>('5-5');
  const [act2Pass, setAct2Pass] = useState<number>(5);
  const [act2Fail, setAct2Fail] = useState<number>(5);
  const act2Entropy = calculateBinaryEntropy(act2Pass, act2Fail);

  // Activity 3: Information Gain Challenge state
  const [act3Choice, setAct3Choice] = useState<'split-a' | 'split-b' | null>(null);

  // Handle Preset selection for Activity 2
  const handleEntropyPreset = (pass: number, fail: number, label: string) => {
    setAct2Pass(pass);
    setAct2Fail(fail);
    setAct2Preset(label);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Lecturer Classroom Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
              Teacher Mode & Classroom Activities
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Interactive demonstrations, live path simulations, group battle arenas, and session monitoring.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl text-xs font-mono text-slate-700 shadow-xs">
            <div>Faculty: <span className="text-emerald-700 font-bold">{sessionConfig.facultyName}</span></div>
            <div>Dept: <span className="text-slate-500">{sessionConfig.department}</span></div>
          </div>
        </div>

        {/* Teacher Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
          {[
            { id: 'introduce', label: '1. INTRODUCE', icon: Layers },
            { id: 'demonstrate', label: '2. DEMONSTRATE', icon: Binary },
            { id: 'activity1', label: '3. 🌱 TREE EXPLORER', icon: Table },
            { id: 'activity2', label: '4. 🔍 ENTROPY EXPLORER', icon: Sliders },
            { id: 'activity3', label: '5. 💡 INFO GAIN', icon: Sparkles },
            { id: 'group_battle', label: '6. 🏆 GROUP BATTLE', icon: Trophy },
            { id: 'formative', label: '7. FORMATIVE', icon: ClipboardCheck },
            { id: 'exit_ticket', label: '8. EXIT TICKET', icon: HelpCircle },
            { id: 'session_report', label: '9. SESSION REPORT', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TeacherTab)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: INTRODUCE */}
        {activeTab === 'introduce' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Layers className="w-5 h-5 text-emerald-600" />
                <span>Supervised Learning & Classification Pipeline</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Supervised Learning Card */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-emerald-800">
                      Supervised Learning
                    </h3>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-lg border border-emerald-200 font-bold">
                      Definition
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 italic bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
                    &ldquo;Supervised learning learns from examples where the correct output is already known.&rdquo;
                  </p>
                  
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Interactive Machine Learning Pipeline:
                    </div>
                    <div className="space-y-1.5 font-mono text-xs">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-between shadow-xs">
                        <span>1. INPUT FEATURES</span>
                        <span className="text-[11px] text-slate-500">(Attendance, Study Hours)</span>
                      </div>
                      <div className="text-center text-slate-400">↓</div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-between shadow-xs">
                        <span>2. TRAINING DATA</span>
                        <span className="text-[11px] text-slate-500">(Historical Students Table)</span>
                      </div>
                      <div className="text-center text-slate-400">↓</div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-between shadow-xs">
                        <span>3. KNOWN LABELS</span>
                        <span className="text-[11px] text-emerald-700 font-bold">(PASS or FAIL)</span>
                      </div>
                      <div className="text-center text-slate-400">↓</div>
                      <div className="p-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 flex items-center justify-between shadow-xs font-semibold">
                        <span>4. LEARN PATTERN</span>
                        <span className="text-[11px] text-emerald-700">(Induce Decision Tree)</span>
                      </div>
                      <div className="text-center text-slate-400">↓</div>
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between font-bold shadow-xs">
                        <span>5. PREDICT NEW DATA</span>
                        <span className="text-[11px] text-amber-700">Target Category Output</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Classification Card */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-sky-800">
                        Classification
                      </h3>
                      <span className="text-[10px] font-mono bg-sky-100 text-sky-800 px-2 py-0.5 rounded-lg border border-sky-200 font-bold">
                        Task
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 italic bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
                      &ldquo;Classification assigns an observation to a category.&rdquo;
                    </p>

                    <div className="mt-4 p-4 rounded-xl bg-white border border-slate-200 space-y-3 text-xs shadow-xs">
                      <div className="font-semibold text-slate-600 text-xs">
                        Classroom Example:
                      </div>
                      <div className="flex items-center justify-center gap-3 p-3 bg-slate-50 rounded-xl font-mono text-sm border border-slate-200">
                        <span className="text-slate-700">Student Record</span>
                        <span className="text-slate-400">➔</span>
                        <span className="text-emerald-800 font-bold bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200">
                          PASS
                        </span>
                        <span className="text-slate-400">or</span>
                        <span className="text-rose-800 font-bold bg-rose-100 px-2.5 py-1 rounded-lg border border-rose-200">
                          FAIL
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        In Decision Tree Classification, the model automatically splits multidimensional features using threshold conditions, creating an intuitive human-interpretable set of rules.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Ready to demonstrate anatomy?</span>
                    <button
                      onClick={() => setActiveTab('demonstrate')}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <span>Proceed to Demonstrate</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: DEMONSTRATE */}
        {activeTab === 'demonstrate' && (
          <div className="space-y-8">
            
            {/* Decision Tree Anatomy Section */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Binary className="w-5 h-5 text-emerald-600" />
                    <span>Decision Tree Anatomy (Clickable Nodes)</span>
                  </h2>
                  <p className="text-xs text-slate-600">
                    Click any node or branch in the tree below to trigger instant pedagogical definitions.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 font-bold">
                  LO2 & LO3
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* SVG Anatomy Tree */}
                <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center shadow-xs">
                  <svg viewBox="0 0 500 300" className="w-full max-w-md select-none">
                    {/* Branch connectors */}
                    <path d="M 250 50 L 140 135" stroke={demoActiveNode === 'branch' ? '#0284c7' : '#94a3b8'} strokeWidth={demoActiveNode === 'branch' ? '4' : '2'} />
                    <path d="M 250 50 L 360 135" stroke={demoActiveNode === 'branch' ? '#e11d48' : '#94a3b8'} strokeWidth={demoActiveNode === 'branch' ? '4' : '2'} />
                    <path d="M 140 155 L 80 235" stroke={demoActiveNode === 'branch' ? '#16a34a' : '#94a3b8'} strokeWidth={demoActiveNode === 'branch' ? '4' : '2'} />
                    <path d="M 140 155 L 200 235" stroke={demoActiveNode === 'branch' ? '#e11d48' : '#94a3b8'} strokeWidth={demoActiveNode === 'branch' ? '4' : '2'} />

                    {/* Branch Labels */}
                    <rect x="175" y="75" width="40" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
                    <text x="195" y="89" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold" className="cursor-pointer" onClick={() => setDemoActiveNode('branch')}>YES</text>

                    <rect x="290" y="75" width="35" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
                    <text x="307" y="89" textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="bold" className="cursor-pointer" onClick={() => setDemoActiveNode('branch')}>NO</text>

                    <rect x="90" y="185" width="40" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
                    <text x="110" y="199" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold" className="cursor-pointer" onClick={() => setDemoActiveNode('branch')}>YES</text>

                    <rect x="160" y="185" width="35" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
                    <text x="177" y="199" textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="bold" className="cursor-pointer" onClick={() => setDemoActiveNode('branch')}>NO</text>

                    {/* Root Node */}
                    <g className="cursor-pointer" onClick={() => setDemoActiveNode('root')}>
                      <rect x="160" y="20" width="180" height="42" rx="8" fill={demoActiveNode === 'root' ? '#059669' : '#10b981'} stroke={demoActiveNode === 'root' ? '#047857' : '#059669'} strokeWidth={demoActiveNode === 'root' ? '3' : '1.5'} />
                      <text x="250" y="46" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="12" fontFamily="monospace">Attendance &gt; 75?</text>
                    </g>

                    {/* Internal Node */}
                    <g className="cursor-pointer" onClick={() => setDemoActiveNode('internal')}>
                      <rect x="50" y="125" width="180" height="42" rx="8" fill={demoActiveNode === 'internal' ? '#0284c7' : '#0ea5e9'} stroke={demoActiveNode === 'internal' ? '#0369a1' : '#0284c7'} strokeWidth={demoActiveNode === 'internal' ? '3' : '1.5'} />
                      <text x="140" y="151" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="12" fontFamily="monospace">Study Hours &gt; 5?</text>
                    </g>

                    {/* Leaves */}
                    <g className="cursor-pointer" onClick={() => setDemoActiveNode('leaf')}>
                      <rect x="310" y="125" width="95" height="42" rx="8" fill={demoActiveNode === 'leaf' ? '#e11d48' : '#f43f5e'} stroke={demoActiveNode === 'leaf' ? '#be123c' : '#e11d48'} strokeWidth={demoActiveNode === 'leaf' ? '3' : '1.5'} />
                      <text x="357" y="151" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13" fontFamily="monospace">FAIL</text>
                    </g>

                    <g className="cursor-pointer" onClick={() => setDemoActiveNode('leaf')}>
                      <rect x="30" y="225" width="95" height="42" rx="8" fill={demoActiveNode === 'leaf' ? '#16a34a' : '#22c55e'} stroke={demoActiveNode === 'leaf' ? '#15803d' : '#16a34a'} strokeWidth={demoActiveNode === 'leaf' ? '3' : '1.5'} />
                      <text x="77" y="251" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13" fontFamily="monospace">PASS</text>
                    </g>

                    <g className="cursor-pointer" onClick={() => setDemoActiveNode('leaf')}>
                      <rect x="150" y="225" width="95" height="42" rx="8" fill={demoActiveNode === 'leaf' ? '#e11d48' : '#f43f5e'} stroke={demoActiveNode === 'leaf' ? '#be123c' : '#e11d48'} strokeWidth={demoActiveNode === 'leaf' ? '3' : '1.5'} />
                      <text x="197" y="251" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13" fontFamily="monospace">FAIL</text>
                    </g>
                  </svg>
                </div>

                {/* Node Explanation Box */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Selected Component:
                    </div>

                    {demoActiveNode === 'root' && (
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-emerald-800">
                          ROOT NODE: &ldquo;The first decision in the tree.&rdquo;
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          The root node represents the top-most test on the entire population of training observations. It partitions the dataset into initial subgroups.
                        </p>
                      </div>
                    )}

                    {demoActiveNode === 'branch' && (
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-sky-800">
                          BRANCH: &ldquo;Represents the outcome of a decision.&rdquo;
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Branches route observations based on whether their feature values satisfy the conditional test (e.g. YES if Attendance &gt; 75, else NO).
                        </p>
                      </div>
                    )}

                    {demoActiveNode === 'internal' && (
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-sky-800">
                          INTERNAL NODE: &ldquo;Contains another decision.&rdquo;
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          An internal node performs a subsequent test on the filtered subset of data that arrived along the previous branch.
                        </p>
                      </div>
                    )}

                    {demoActiveNode === 'leaf' && (
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-rose-800">
                          LEAF: &ldquo;Contains the final prediction.&rdquo;
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          A leaf node is terminal. It holds the final assigned class label (e.g., PASS or FAIL) with no further branching.
                        </p>
                      </div>
                    )}

                    <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2">
                      <button
                        onClick={() => setDemoActiveNode('root')}
                        className={`px-3 py-1 text-xs rounded-xl font-mono cursor-pointer border ${demoActiveNode === 'root' ? 'bg-emerald-600 text-white font-bold border-emerald-600' : 'bg-white text-slate-700 border-slate-200'}`}
                      >
                        Root Node
                      </button>
                      <button
                        onClick={() => setDemoActiveNode('branch')}
                        className={`px-3 py-1 text-xs rounded-xl font-mono cursor-pointer border ${demoActiveNode === 'branch' ? 'bg-sky-600 text-white font-bold border-sky-600' : 'bg-white text-slate-700 border-slate-200'}`}
                      >
                        Branch
                      </button>
                      <button
                        onClick={() => setDemoActiveNode('internal')}
                        className={`px-3 py-1 text-xs rounded-xl font-mono cursor-pointer border ${demoActiveNode === 'internal' ? 'bg-sky-600 text-white font-bold border-sky-600' : 'bg-white text-slate-700 border-slate-200'}`}
                      >
                        Internal Node
                      </button>
                      <button
                        onClick={() => setDemoActiveNode('leaf')}
                        className={`px-3 py-1 text-xs rounded-xl font-mono cursor-pointer border ${demoActiveNode === 'leaf' ? 'bg-rose-600 text-white font-bold border-rose-600' : 'bg-white text-slate-700 border-slate-200'}`}
                      >
                        Leaf
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Classification Path Simulator */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    <span>Interactive Classification Path Simulator</span>
                  </h2>
                  <p className="text-xs text-slate-600">
                    Adjust student inputs below and watch the decision path animate down the tree branches in real time.
                  </p>
                </div>
                <span className="text-xs font-mono text-amber-800 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 font-bold">
                  LO4 & LO9
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Input Controls */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-5 shadow-xs">
                  <h3 className="text-sm font-bold text-slate-900">
                    Input Student Observation:
                  </h3>

                  {/* Attendance Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-emerald-800">Attendance: {demoAttendance}%</span>
                      <span className="text-slate-500">Condition: &gt; 75%</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={demoAttendance}
                      onChange={(e) => setDemoAttendance(parseInt(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>40%</span>
                      <span className="text-amber-700 font-bold">Threshold (75%)</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Study Hours Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-sky-800">Study Hours: {demoStudyHours} hrs/week</span>
                      <span className="text-slate-500">Condition: &gt; 5 hrs</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="12"
                      value={demoStudyHours}
                      onChange={(e) => setDemoStudyHours(parseInt(e.target.value))}
                      className="w-full accent-sky-600 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>0 hrs</span>
                      <span className="text-amber-700 font-bold">Threshold (5 hrs)</span>
                      <span>12 hrs</span>
                    </div>
                  </div>

                  {/* Preset quick buttons */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      onClick={() => { setDemoAttendance(82); setDemoStudyHours(6); }}
                      className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-mono cursor-pointer shadow-xs"
                    >
                      Default: Att=82, Study=6
                    </button>
                    <button
                      onClick={() => { setDemoAttendance(65); setDemoStudyHours(8); }}
                      className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-mono cursor-pointer shadow-xs"
                    >
                      Low Att: Att=65, Study=8
                    </button>
                    <button
                      onClick={() => { setDemoAttendance(90); setDemoStudyHours(3); }}
                      className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-mono cursor-pointer shadow-xs"
                    >
                      Low Study: Att=90, Study=3
                    </button>
                  </div>
                </div>

                {/* Animated Decision Path Display */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-xs">
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Decision Path Trace:
                    </div>

                    <div className="space-y-2 font-mono text-xs">
                      {pathResult.path.map((step, idx) => (
                        <div 
                          key={idx} 
                          className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 shadow-xs"
                        >
                          <div className="text-slate-700 font-semibold flex items-center justify-between">
                            <span>Step {idx + 1}: {step.node}</span>
                            <span className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${
                              step.decision === 'YES' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-rose-100 text-rose-800 border border-rose-200'
                            }`}>
                              {step.decision}
                            </span>
                          </div>
                          <div className="text-slate-600 text-[11px]">
                            Observed value: <strong className="text-slate-900">{step.value}</strong> • Test: {step.condition}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Prediction Banner */}
                  <div className={`p-4 rounded-2xl border flex items-center justify-between shadow-xs ${
                    pathResult.prediction === 'PASS'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}>
                    <div>
                      <div className="text-[11px] uppercase font-bold text-slate-500">Final Prediction:</div>
                      <div className="text-2xl font-black font-mono">
                        {pathResult.prediction}
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono text-slate-700">
                      {pathResult.prediction === 'PASS' ? (
                        <span className="text-emerald-800 font-bold">✓ Meets both attendance and study criteria</span>
                      ) : (
                        <span className="text-rose-800 font-bold">✗ Failed one or more required conditions</span>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 3: CLASS ACTIVITY 1 - TREE EXPLORER */}
        {activeTab === 'activity1' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Table className="w-5 h-5 text-emerald-600" />
                  <span>Class Activity 1: 🌱 Tree Explorer</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Analyze the training dataset below and determine which feature should be chosen for the first split.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 font-bold">
                LO7: Splitting Feature
              </span>
            </div>

            {/* Dataset Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-xs text-left text-slate-700 font-mono">
                <thead className="text-[11px] text-slate-800 bg-slate-50 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Sample #</th>
                    <th className="px-4 py-3 text-amber-800 font-bold">Weather (Outlook)</th>
                    <th className="px-4 py-3 text-sky-800 font-bold">Temperature</th>
                    <th className="px-4 py-3 text-purple-800 font-bold">Wind</th>
                    <th className="px-4 py-3 text-emerald-800 font-bold">Play Tennis? (Target)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {WEATHER_DATASET.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-2.5 text-slate-500 font-bold">{row.id}</td>
                      <td className="px-4 py-2.5 text-slate-800">{row.outlook}</td>
                      <td className="px-4 py-2.5 text-slate-800">{row.temperature}</td>
                      <td className="px-4 py-2.5 text-slate-800">{row.wind}</td>
                      <td className="px-4 py-2.5 font-bold">
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] ${
                          row.play === 'Yes' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-rose-100 text-rose-800 border border-rose-200'
                        }`}>
                          {row.play}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Splitting Question Prompt */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>Classroom Question:</span>
                <span className="text-emerald-800">&ldquo;What should be the first splitting feature?&rdquo;</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['WEATHER', 'TEMPERATURE', 'WIND'].map((feat) => {
                  const isSelected = act1SelectedFeature === feat;
                  return (
                    <button
                      key={feat}
                      onClick={() => {
                        setAct1SelectedFeature(feat);
                        if (feat === 'WEATHER') {
                          triggerCelebration();
                        } else {
                          recordMisconception('MISC-01');
                        }
                      }}
                      className={`p-4 rounded-2xl text-center font-mono font-bold text-sm transition cursor-pointer border shadow-xs ${
                        isSelected
                          ? feat === 'WEATHER'
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                            : 'bg-rose-600 border-rose-600 text-white shadow-sm'
                          : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                      }`}
                    >
                      [ {feat} ]
                    </button>
                  );
                })}
              </div>

              {/* Feedback and Pedagogical Reasoning */}
              {act1SelectedFeature && (
                <div className={`p-4 rounded-2xl border mt-4 space-y-2 text-xs shadow-xs ${
                  act1SelectedFeature === 'WEATHER'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}>
                  <div className="font-bold flex items-center gap-1.5 text-sm">
                    {act1SelectedFeature === 'WEATHER' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>Correct! Weather (Outlook) provides the highest Information Gain.</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-amber-700" />
                        <span>Suboptimal Split! {act1SelectedFeature} gives lower Information Gain.</span>
                      </>
                    )}
                  </div>
                  <p className="leading-relaxed">
                    <strong>Reasoning:</strong> When we split on <strong>Weather (Outlook)</strong>, notice that whenever Weather is <em>Overcast</em>, the target is <strong>100% Yes</strong> (pure leaf with 0 entropy!). Temperature and Wind leave heavily mixed subgroups with higher remaining entropy.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: CLASS ACTIVITY 2 - ENTROPY EXPLORER */}
        {activeTab === 'activity2' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-emerald-600" />
                  <span>Class Activity 2: 🔍 Entropy Explorer</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Manipulate class distributions to visually understand purity versus uncertainty before introducing the formula.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 font-bold">
                LO5: Entropy Intuition
              </span>
            </div>

            {/* Presets Grid */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Select Classroom Distribution Scenario:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {[
                  { label: '10 PASS / 0 FAIL', pass: 10, fail: 0, key: '10-0' },
                  { label: '8 PASS / 2 FAIL', pass: 8, fail: 2, key: '8-2' },
                  { label: '5 PASS / 5 FAIL', pass: 5, fail: 5, key: '5-5' },
                  { label: '2 PASS / 8 FAIL', pass: 2, fail: 8, key: '2-8' },
                  { label: '0 PASS / 10 FAIL', pass: 0, fail: 10, key: '0-10' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleEntropyPreset(item.pass, item.fail, item.key)}
                    className={`p-2.5 rounded-2xl text-center font-mono text-xs transition cursor-pointer border shadow-xs ${
                      act2Preset === item.key
                        ? 'bg-emerald-600 border-emerald-600 text-white font-bold shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pure vs Mixed Visual Spectrum */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-6 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-700 font-bold">PURE (Low Entropy)</span>
                <span className="text-xs font-mono text-amber-700 font-bold">MIXED (High Entropy)</span>
                <span className="text-xs font-mono text-emerald-700 font-bold">PURE (Low Entropy)</span>
              </div>

              {/* Graphical distribution bar */}
              <div className="space-y-2">
                <div className="h-8 w-full rounded-2xl overflow-hidden flex bg-white border border-slate-300 shadow-inner">
                  {act2Pass > 0 && (
                    <div
                      className="bg-emerald-600 flex items-center justify-center text-xs font-bold text-white transition-all duration-300"
                      style={{ width: `${(act2Pass / (act2Pass + act2Fail)) * 100}%` }}
                    >
                      {act2Pass} PASS
                    </div>
                  )}
                  {act2Fail > 0 && (
                    <div
                      className="bg-rose-600 flex items-center justify-center text-xs font-bold text-white transition-all duration-300"
                      style={{ width: `${(act2Fail / (act2Pass + act2Fail)) * 100}%` }}
                    >
                      {act2Fail} FAIL
                    </div>
                  )}
                </div>
                <div className="flex justify-between text-xs text-slate-600 font-mono">
                  <span>Proportion Pass: {(act2Pass / 10).toFixed(2)}</span>
                  <span>Calculated Entropy: <strong className="text-amber-700 font-bold">{act2Entropy.toFixed(4)}</strong></span>
                  <span>Proportion Fail: {(act2Fail / 10).toFixed(2)}</span>
                </div>
              </div>

              {/* Explanations */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-xs text-slate-700 shadow-xs">
                <div className="text-sm font-bold text-slate-900">
                  Concept: &ldquo;Entropy measures uncertainty or impurity in a group.&rdquo;
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950">
                    <strong>Pure Group (H = 0):</strong> All items belong to the same class. No surprise, 100% predictable.
                  </div>
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-950">
                    <strong>Mixed Group (H = 1.0):</strong> Equal 50/50 split. Maximum uncertainty, hardest to predict.
                  </div>
                </div>
              </div>

              {/* Formula Reveal */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-2 text-white">
                <div className="text-[11px] uppercase font-bold text-slate-400">
                  Shannon Entropy Formula:
                </div>
                <div className="text-lg font-mono font-bold text-amber-300">
                  H(S) = - ∑ pᵢ log₂(pᵢ)
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  = - [ ({act2Pass}/10) * log₂({act2Pass}/10) + ({act2Fail}/10) * log₂({act2Fail}/10) ] = {act2Entropy.toFixed(4)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: CLASS ACTIVITY 3 - INFORMATION GAIN CHALLENGE */}
        {activeTab === 'activity3' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  <span>Class Activity 3: 💡 Information Gain Challenge</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Compare two possible splits on a mixed dataset and discover how Information Gain mathematically rewards purity.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 font-bold">
                LO6: Information Gain
              </span>
            </div>

            {/* Split A vs Split B Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Split A Card */}
              <div className={`p-6 rounded-2xl border transition shadow-xs ${
                act3Choice === 'split-a'
                  ? 'bg-emerald-50 border-emerald-400 shadow-md'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-emerald-800">
                    [ SPLIT A ]
                  </h3>
                  <span className="text-xs font-mono bg-white px-2 py-0.5 rounded-lg border border-slate-200 text-slate-700">
                    Candidate Split 1
                  </span>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                    <div className="text-slate-500 font-bold mb-1">Before Split (Parent):</div>
                    <div className="text-slate-800">5 PASS / 5 FAIL (Mixed, H = 1.000)</div>
                  </div>

                  <div className="text-center text-slate-400 font-sans">↓ Split into 2 branches ↓</div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-emerald-100 rounded-xl border border-emerald-200 text-emerald-900">
                      <div>Branch 1:</div>
                      <div className="font-bold">5 PASS / 0 FAIL</div>
                      <div className="text-[10px] text-emerald-700 font-semibold">Pure (H = 0.000)</div>
                    </div>
                    <div className="p-2.5 bg-rose-100 rounded-xl border border-rose-200 text-rose-900">
                      <div>Branch 2:</div>
                      <div className="font-bold">0 PASS / 5 FAIL</div>
                      <div className="text-[10px] text-rose-700 font-semibold">Pure (H = 0.000)</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setAct3Choice('split-a');
                    triggerCelebration();
                  }}
                  className="w-full mt-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs transition cursor-pointer shadow-xs"
                >
                  Choose [ SPLIT A ]
                </button>
              </div>

              {/* Split B Card */}
              <div className={`p-6 rounded-2xl border transition shadow-xs ${
                act3Choice === 'split-b'
                  ? 'bg-amber-50 border-amber-400 shadow-md'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-amber-800">
                    [ SPLIT B ]
                  </h3>
                  <span className="text-xs font-mono bg-white px-2 py-0.5 rounded-lg border border-slate-200 text-slate-700">
                    Candidate Split 2
                  </span>
                </div>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                    <div className="text-slate-500 font-bold mb-1">Before Split (Parent):</div>
                    <div className="text-slate-800">5 PASS / 5 FAIL (Mixed, H = 1.000)</div>
                  </div>

                  <div className="text-center text-slate-400 font-sans">↓ Split into 2 branches ↓</div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-slate-800">
                      <div>Branch 1:</div>
                      <div className="font-bold">3 PASS / 2 FAIL</div>
                      <div className="text-[10px] text-amber-700 font-semibold">Mixed (H = 0.971)</div>
                    </div>
                    <div className="p-2.5 bg-slate-100 rounded-xl border border-slate-200 text-slate-800">
                      <div>Branch 2:</div>
                      <div className="font-bold">2 PASS / 3 FAIL</div>
                      <div className="text-[10px] text-amber-700 font-semibold">Mixed (H = 0.971)</div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setAct3Choice('split-b');
                    recordMisconception('MISC-03');
                  }}
                  className="w-full mt-6 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-2xl text-xs transition cursor-pointer shadow-xs"
                >
                  Choose [ SPLIT B ]
                </button>
              </div>

            </div>

            {/* Explanation / Solution Reveal */}
            {act3Choice && (
              <div className={`p-5 rounded-2xl border space-y-3 shadow-xs ${
                act3Choice === 'split-a'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}>
                <div className="text-sm font-bold flex items-center gap-2">
                  {act3Choice === 'split-a' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                      <span>Correct! Split A yields Maximum Information Gain (IG = 1.000).</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-amber-700" />
                      <span>Split B leaves heavy uncertainty remaining (IG = 0.029).</span>
                    </>
                  )}
                </div>

                <p className="text-xs leading-relaxed">
                  &ldquo;Information gain measures how much uncertainty is reduced after a split.&rdquo;
                </p>

                <div className="p-3 bg-slate-900 rounded-xl font-mono text-xs text-white border border-slate-800 space-y-1">
                  <div className="text-slate-400">Formula: IG(S, A) = H(S) - ∑ᵥ ( |Sᵥ| / |S| ) * H(Sᵥ)</div>
                  <div className="text-emerald-400 font-bold">Split A: IG = 1.000 - [ 0.5*(0) + 0.5*(0) ] = 1.000 (Perfect Split!)</div>
                  <div className="text-slate-400">Split B: IG = 1.000 - [ 0.5*(0.971) + 0.5*(0.971) ] = 0.029 (Very Little Gain)</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 6: GROUP CHALLENGE - TREE BUILDER BATTLE */}
        {activeTab === 'group_battle' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  <span>Group Challenge: 🏆 Tree Builder Battle</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Lecturer scoreboard for classroom team challenges, speed buzzers, and points management.
                </p>
              </div>
              <button
                onClick={resetTeamScores}
                className="flex items-center gap-1.5 text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl cursor-pointer shadow-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Scores</span>
              </button>
            </div>

            {/* Live Scoreboard Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {teams.map((team) => (
                <div
                  key={team.id}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{team.name}</span>
                    <span 
                      className="w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-xs" 
                      style={{ backgroundColor: team.color }} 
                    />
                  </div>

                  <div className="text-center py-2">
                    <div className="text-4xl font-extrabold font-mono text-slate-900">
                      {team.score}
                    </div>
                    <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Points</div>
                  </div>

                  {/* Lecturer Quick Score Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-200">
                    <button
                      onClick={() => updateTeamScore(team.id, 10)}
                      className="py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold font-mono transition cursor-pointer shadow-xs"
                      title="Correct Feature / Path / Explanation (+10)"
                    >
                      +10
                    </button>
                    <button
                      onClick={() => updateTeamScore(team.id, 5)}
                      className="py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold font-mono transition cursor-pointer shadow-xs"
                      title="Fastest Correct Response (+5)"
                    >
                      +5
                    </button>
                    <button
                      onClick={() => updateTeamScore(team.id, -5)}
                      className="py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold font-mono transition cursor-pointer shadow-xs"
                      title="Penalty (-5)"
                    >
                      -5
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Rules and Lecturer Prompting Guide */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3 text-xs text-slate-700 shadow-xs">
              <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <span>Classroom Scoring Rubric:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-emerald-700 font-bold">+10 pts:</span> Correct feature selection
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-emerald-700 font-bold">+10 pts:</span> Correct classification
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-emerald-700 font-bold">+10 pts:</span> Correct decision path
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-emerald-700 font-bold">+10 pts:</span> Correct entropy explanation
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-amber-700 font-bold">+5 pts:</span> Fastest correct response buzzer
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-rose-700 font-bold">-5 pts:</span> Conceptual misconception penalty
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: FORMATIVE ASSESSMENT */}
        {activeTab === 'formative' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-emerald-600" />
                  <span>Formative Assessment (Quick Check Hub)</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Conduct live 10-question formative assessment or review classroom completion status.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200 font-bold">
                LO1 – LO10
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Questions Included</div>
                <div className="text-3xl font-bold font-mono text-slate-900 mt-1">10</div>
                <div className="text-[11px] text-slate-500 mt-1">Covering LO1 through LO10</div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Formative Score</div>
                <div className="text-3xl font-bold font-mono text-emerald-700 mt-1">
                  {quickCheckResult.completed ? `${quickCheckResult.percentage}%` : 'Pending'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {quickCheckResult.completed ? `${quickCheckResult.correctAnswers} / 10 Correct` : 'Not yet submitted'}
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 shadow-xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Classroom Learning Gain</div>
                <div className="text-3xl font-bold font-mono text-sky-700 mt-1">
                  {learningImprovement !== null ? `+${learningImprovement}%` : 'Pending'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">Post-Test vs Pre-Test Delta</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 shadow-xs">
              💡 <em>Lecturer Tip: Ask students to complete the 10-question formative assessment in the &ldquo;Assessment&rdquo; tab, or project questions onto the classroom screen for live group discussion.</em>
            </div>
          </div>
        )}

        {/* Tab 8: EXIT TICKET */}
        {activeTab === 'exit_ticket' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-amber-600" />
                  <span>Exit Ticket & Student Reflections</span>
                </h2>
                <p className="text-xs text-slate-600">
                  End-of-class 3-question conceptual reflection and confidence index.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <div className="text-xs font-bold text-slate-700">1. What is the purpose of the root node?</div>
                <div className="p-3 bg-white rounded-xl text-xs font-mono text-emerald-800 border border-slate-200 shadow-xs">
                  {exitTicket.purposeOfRootNode || 'To make the very first split on the attribute that provides maximum Information Gain.'}
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <div className="text-xs font-bold text-slate-700">2. What does a leaf represent?</div>
                <div className="p-3 bg-white rounded-xl text-xs font-mono text-emerald-800 border border-slate-200 shadow-xs">
                  {exitTicket.leafRepresentation || 'A terminal output node containing the final predicted class category (e.g. PASS or FAIL).'}
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <div className="text-xs font-bold text-slate-700">3. How does a decision tree classify a new observation?</div>
                <div className="p-3 bg-white rounded-xl text-xs font-mono text-emerald-800 border border-slate-200 shadow-xs">
                  {exitTicket.classificationMethod || 'By testing conditions starting at the root and following matching branches down to a leaf.'}
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs shadow-xs">
                <span className="text-slate-700 font-semibold">Average Student Confidence Rating:</span>
                <span className="font-mono text-amber-800 font-bold bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
                  {exitTicket.confidenceRating} / 4 (Very Confident)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 9: SESSION REPORT & 60-MIN IMPLEMENTATION */}
        {activeTab === 'session_report' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600" />
                  <span>Suggested 60-Minute Classroom Implementation Flow</span>
                </h2>
                <p className="text-xs text-slate-600">
                  Standard instructional sequence for active learning execution
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { time: '5 mins', activity: 'Introduction', detail: 'Supervised Learning pipeline and Classification overview.' },
                { time: '5 mins', activity: 'Decision Tree Demonstration', detail: 'Interactive anatomy and live student path simulator.' },
                { time: '10 mins', activity: 'Class Activity 1 (Tree Explorer)', detail: 'Weather dataset splitting feature selection.' },
                { time: '10 mins', activity: 'Class Activity 2 (Entropy Explorer)', detail: 'Class proportion manipulation and Shannon formula intuition.' },
                { time: '10 mins', activity: 'Class Activity 3 (Info Gain Challenge)', detail: 'Comparing split A vs split B mathematical gains.' },
                { time: '10 mins', activity: 'Group Tree Builder Battle', detail: 'Teams A, B, C, D live competitive challenge round.' },
                { time: '5 mins', activity: 'Quick Formative Assessment', detail: '10-Question formative check across LO1–LO10.' },
                { time: '5 mins', activity: 'Exit Ticket & Reflection', detail: '3 reflection questions and confidence rating.' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 text-xs shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-16 font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-xl text-center border border-emerald-200">
                      {item.time}
                    </span>
                    <span className="font-bold text-slate-900">{item.activity}</span>
                  </div>
                  <span className="text-slate-600 text-right hidden sm:inline">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
