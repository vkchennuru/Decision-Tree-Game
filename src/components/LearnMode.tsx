import React, { useState } from 'react';
import { 
  BookOpen, 
  Lightbulb, 
  Binary, 
  Layers, 
  TrendingDown, 
  CheckCircle2, 
  Sliders
} from 'lucide-react';
import { calculateBinaryEntropy, calculateInformationGain } from '../utils/mathUtils';

export const LearnMode: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<'root' | 'internal' | 'branch' | 'leaf' | null>('root');
  
  // Interactive entropy toy state
  const [entropyPassCount, setEntropyPassCount] = useState<number>(5);
  const [entropyFailCount, setEntropyFailCount] = useState<number>(5);
  const currentEntropy = calculateBinaryEntropy(entropyPassCount, entropyFailCount);

  // Information Gain sample comparison state
  const [igParentPass] = useState(9);
  const [igParentFail] = useState(5);

  const sampleGain = calculateInformationGain(igParentPass, igParentFail, [
    { name: 'Sunny Subgroup', countA: 2, countB: 3 },
    { name: 'Overcast Subgroup', countA: 4, countB: 0 },
    { name: 'Rain Subgroup', countA: 3, countB: 2 },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Module Header */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interactive Knowledge Base</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
              Decision Tree Foundations & Mathematics
            </h1>
            <p className="text-sm text-slate-600">
              Master the principles of Supervised Classification, Tree Anatomy, Shannon Entropy, and Information Gain.
            </p>
          </div>
        </div>

        {/* Section 1: Supervised Learning & Classification */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Layers className="w-5 h-5 text-emerald-600" />
            <span>1. What is Supervised Learning & Classification?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong className="text-emerald-800">Supervised Learning</strong> is a subfield of Machine Learning where an algorithm learns a mapping function from input features to target outputs using <em>labeled training examples</em>.
              </p>
              <div className="bg-emerald-50/80 border border-emerald-200 p-4 rounded-2xl space-y-2">
                <div className="font-bold text-emerald-900 text-xs uppercase tracking-wide">
                  Core Supervised Pipeline:
                </div>
                <div className="font-mono text-xs text-slate-800 bg-white p-3 rounded-xl border border-emerald-200/80 space-y-1">
                  <div className="font-semibold text-slate-900">INPUT FEATURES (e.g., Attendance, Study Hours)</div>
                  <div className="text-emerald-600 font-bold">↓</div>
                  <div className="font-semibold text-slate-900">TRAINING DATA WITH KNOWN LABELS (Pass / Fail)</div>
                  <div className="text-emerald-600 font-bold">↓</div>
                  <div className="font-semibold text-emerald-800">LEARN TREE PATTERNS & SPLITTING RULES</div>
                  <div className="text-emerald-600 font-bold">↓</div>
                  <div className="font-bold text-amber-700">PREDICT UNSEEN OBSERVATIONS</div>
                </div>
              </div>
              <p>
                <strong className="text-blue-800">Classification</strong> specifically assigns an observation to one of discrete categories (e.g., Student → PASS / FAIL, Email → SPAM / HAM, Tumor → BENIGN / MALIGNANT).
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Classification vs. Regression</span>
              </h3>
              <div className="space-y-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="font-bold text-emerald-700">Classification:</span> Outputs categorical discrete labels (e.g., &ldquo;Pass&rdquo;, &ldquo;Fail&rdquo;, &ldquo;High Risk&rdquo;).
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <span className="font-bold text-sky-700">Regression:</span> Outputs continuous numerical values (e.g., predicting exact student marks like 87.4%).
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-600 italic">
                  Decision Tree Classifiers construct orthogonal decision boundaries that split the feature space into hyper-rectangles of homogeneous classes.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Decision Tree Anatomy */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Binary className="w-5 h-5 text-teal-600" />
              <span>2. Decision Tree Anatomy (Clickable Nodes)</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Click any node below to inspect</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Visual SVG Interactive Tree */}
            <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center">
              <svg viewBox="0 0 500 320" className="w-full max-w-md">
                {/* Branch Lines */}
                <path d="M 250 50 L 140 140" stroke="#94a3b8" strokeWidth="3" />
                <path d="M 250 50 L 360 140" stroke="#94a3b8" strokeWidth="3" />
                <path d="M 140 160 L 80 250" stroke="#94a3b8" strokeWidth="3" />
                <path d="M 140 160 L 200 250" stroke="#94a3b8" strokeWidth="3" />

                {/* Branch Labels */}
                <rect x="175" y="80" width="40" height="20" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <text 
                  x="195" 
                  y="94" 
                  textAnchor="middle" 
                  fill="#0284c7" 
                  fontSize="11" 
                  fontWeight="bold"
                  className="cursor-pointer"
                  onClick={() => setSelectedNode('branch')}
                >
                  YES
                </text>

                <rect x="290" y="80" width="35" height="20" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <text 
                  x="307" 
                  y="94" 
                  textAnchor="middle" 
                  fill="#e11d48" 
                  fontSize="11" 
                  fontWeight="bold"
                  className="cursor-pointer"
                  onClick={() => setSelectedNode('branch')}
                >
                  NO
                </text>

                <rect x="90" y="195" width="40" height="20" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <text 
                  x="110" 
                  y="209" 
                  textAnchor="middle" 
                  fill="#0284c7" 
                  fontSize="11" 
                  fontWeight="bold"
                  className="cursor-pointer"
                  onClick={() => setSelectedNode('branch')}
                >
                  YES
                </text>

                <rect x="160" y="195" width="35" height="20" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <text 
                  x="177" 
                  y="209" 
                  textAnchor="middle" 
                  fill="#e11d48" 
                  fontSize="11" 
                  fontWeight="bold"
                  className="cursor-pointer"
                  onClick={() => setSelectedNode('branch')}
                >
                  NO
                </text>

                {/* Root Node */}
                <g 
                  className="cursor-pointer group" 
                  onClick={() => setSelectedNode('root')}
                >
                  <rect 
                    x="160" 
                    y="20" 
                    width="180" 
                    height="45" 
                    rx="12" 
                    fill={selectedNode === 'root' ? '#047857' : '#059669'} 
                    stroke={selectedNode === 'root' ? '#10b981' : '#34d399'} 
                    strokeWidth={selectedNode === 'root' ? '3' : '1.5'} 
                  />
                  <text x="250" y="47" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13" fontFamily="monospace">
                    Attendance &gt; 75%?
                  </text>
                  <text x="250" y="14" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">
                    [ ROOT NODE ]
                  </text>
                </g>

                {/* Internal Node */}
                <g 
                  className="cursor-pointer group" 
                  onClick={() => setSelectedNode('internal')}
                >
                  <rect 
                    x="50" 
                    y="130" 
                    width="180" 
                    height="45" 
                    rx="12" 
                    fill={selectedNode === 'internal' ? '#0284c7' : '#0369a1'} 
                    stroke={selectedNode === 'internal' ? '#38bdf8' : '#7dd3fc'} 
                    strokeWidth={selectedNode === 'internal' ? '3' : '1.5'} 
                  />
                  <text x="140" y="157" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13" fontFamily="monospace">
                    Study Hours &gt; 5?
                  </text>
                  <text x="140" y="124" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold">
                    [ INTERNAL NODE ]
                  </text>
                </g>

                {/* Right Leaf (FAIL) */}
                <g 
                  className="cursor-pointer group" 
                  onClick={() => setSelectedNode('leaf')}
                >
                  <rect 
                    x="310" 
                    y="130" 
                    width="100" 
                    height="45" 
                    rx="12" 
                    fill={selectedNode === 'leaf' ? '#be123c' : '#e11d48'} 
                    stroke={selectedNode === 'leaf' ? '#fb7185' : '#fda4af'} 
                    strokeWidth={selectedNode === 'leaf' ? '3' : '1.5'} 
                  />
                  <text x="360" y="157" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="14" fontFamily="monospace">
                    FAIL
                  </text>
                  <text x="360" y="124" textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="bold">
                    [ LEAF ]
                  </text>
                </g>

                {/* Bottom Left Leaf (PASS) */}
                <g 
                  className="cursor-pointer group" 
                  onClick={() => setSelectedNode('leaf')}
                >
                  <rect 
                    x="30" 
                    y="240" 
                    width="100" 
                    height="45" 
                    rx="12" 
                    fill={selectedNode === 'leaf' ? '#15803d' : '#16a34a'} 
                    stroke={selectedNode === 'leaf' ? '#4ade80' : '#86efac'} 
                    strokeWidth={selectedNode === 'leaf' ? '3' : '1.5'} 
                  />
                  <text x="80" y="267" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="14" fontFamily="monospace">
                    PASS
                  </text>
                  <text x="80" y="234" textAnchor="middle" fill="#15803d" fontSize="10" fontWeight="bold">
                    [ LEAF ]
                  </text>
                </g>

                {/* Bottom Right Leaf (FAIL) */}
                <g 
                  className="cursor-pointer group" 
                  onClick={() => setSelectedNode('leaf')}
                >
                  <rect 
                    x="150" 
                    y="240" 
                    width="100" 
                    height="45" 
                    rx="12" 
                    fill={selectedNode === 'leaf' ? '#be123c' : '#e11d48'} 
                    stroke={selectedNode === 'leaf' ? '#fb7185' : '#fda4af'} 
                    strokeWidth={selectedNode === 'leaf' ? '3' : '1.5'} 
                  />
                  <text x="200" y="267" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="14" fontFamily="monospace">
                    FAIL
                  </text>
                  <text x="200" y="234" textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="bold">
                    [ LEAF ]
                  </text>
                </g>
              </svg>
            </div>

            {/* Explanation Inspector Panel */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl shadow-xs">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Node Inspector Details:
                </div>

                {selectedNode === 'root' && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-emerald-800 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-emerald-600" />
                      ROOT NODE (Top Decision)
                    </h3>
                    <p className="text-xs text-slate-700 italic">
                      &ldquo;The first decision in the tree.&rdquo;
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      It contains the feature that provides the <strong>maximum Information Gain</strong> across the entire training dataset. Every incoming observation starts its classification journey here.
                    </p>
                  </div>
                )}

                {selectedNode === 'internal' && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-sky-800 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-sky-600" />
                      INTERNAL NODE (Sub-Decision)
                    </h3>
                    <p className="text-xs text-slate-700 italic">
                      &ldquo;Contains another decision.&rdquo;
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Evaluates a subsequent attribute on the subset of data that satisfied preceding conditions. Has one incoming branch and two or more outgoing branches.
                    </p>
                  </div>
                )}

                {selectedNode === 'branch' && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-cyan-800 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-cyan-600" />
                      BRANCH (Decision Outcome)
                    </h3>
                    <p className="text-xs text-slate-700 italic">
                      &ldquo;Represents the outcome of a decision.&rdquo;
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Represents a conditional test outcome (e.g. YES / NO, High / Normal). Connects a decision node to child nodes.
                    </p>
                  </div>
                )}

                {selectedNode === 'leaf' && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-rose-800 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-600" />
                      LEAF NODE (Final Prediction)
                    </h3>
                    <p className="text-xs text-slate-700 italic">
                      &ldquo;Contains the final prediction.&rdquo;
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Terminal node that has no outgoing branches. It assigns a definitive class label (e.g. PASS or FAIL) to any observation reaching it.
                    </p>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedNode('root')}
                    className={`px-3 py-1.5 text-xs rounded-xl font-bold cursor-pointer transition ${selectedNode === 'root' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    Root
                  </button>
                  <button
                    onClick={() => setSelectedNode('internal')}
                    className={`px-3 py-1.5 text-xs rounded-xl font-bold cursor-pointer transition ${selectedNode === 'internal' ? 'bg-sky-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    Internal
                  </button>
                  <button
                    onClick={() => setSelectedNode('branch')}
                    className={`px-3 py-1.5 text-xs rounded-xl font-bold cursor-pointer transition ${selectedNode === 'branch' ? 'bg-cyan-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    Branch
                  </button>
                  <button
                    onClick={() => setSelectedNode('leaf')}
                    className={`px-3 py-1.5 text-xs rounded-xl font-bold cursor-pointer transition ${selectedNode === 'leaf' ? 'bg-rose-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    Leaf
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Entropy Mathematical Deep-Dive */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Sliders className="w-5 h-5 text-amber-500" />
            <span>3. Shannon Entropy: Measuring Uncertainty & Impurity</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 text-sm text-slate-700">
              <p>
                <strong>Entropy</strong> $H(S)$ is a measure of the amount of uncertainty, disorder, or impurity in a collection of items $S$.
              </p>
              
              <div className="p-5 rounded-2xl bg-emerald-900 text-emerald-100 font-mono text-center space-y-2 shadow-xs">
                <div className="text-xs text-emerald-300 uppercase font-sans font-semibold">Standard Shannon Entropy Formula:</div>
                <div className="text-xl font-extrabold text-white">
                  H(S) = - ∑ pᵢ log₂(pᵢ)
                </div>
                <div className="text-xs text-emerald-200 font-sans">
                  where pᵢ is the proportion of samples belonging to class i. (If p = 0, p log₂(p) = 0).
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Pure Group (0 Entropy):</strong> All samples belong to the exact same class (e.g. 10 Pass / 0 Fail). Total certainty.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span><strong>Maximum Mixed Group (1.0 Entropy):</strong> Equal 50/50 split (e.g. 5 Pass / 5 Fail). Maximum uncertainty.</span>
                </li>
              </ul>
            </div>

            {/* Interactive Entropy Sandbox */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
                <span>Interactive Entropy Calculator</span>
                <span className="font-mono text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                  H(S) = {currentEntropy.toFixed(4)}
                </span>
              </h3>

              {/* Slider Controls */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-emerald-800 mb-1 font-bold">
                    <span>Class A (PASS): {entropyPassCount}</span>
                    <span>Proportion: {entropyPassCount + entropyFailCount > 0 ? ((entropyPassCount / (entropyPassCount + entropyFailCount)) * 100).toFixed(0) : 0}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="10" 
                    value={entropyPassCount} 
                    onChange={(e) => setEntropyPassCount(parseInt(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-rose-800 mb-1 font-bold">
                    <span>Class B (FAIL): {entropyFailCount}</span>
                    <span>Proportion: {entropyPassCount + entropyFailCount > 0 ? ((entropyFailCount / (entropyPassCount + entropyFailCount)) * 100).toFixed(0) : 0}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="10" 
                    value={entropyFailCount} 
                    onChange={(e) => setEntropyFailCount(parseInt(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Visual Proportion Bar */}
              <div className="space-y-1">
                <div className="h-6 w-full rounded-xl overflow-hidden flex bg-white border border-slate-200">
                  {entropyPassCount > 0 && (
                    <div 
                      className="bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white transition-all"
                      style={{ width: `${(entropyPassCount / (entropyPassCount + entropyFailCount || 1)) * 100}%` }}
                    >
                      {entropyPassCount} PASS
                    </div>
                  )}
                  {entropyFailCount > 0 && (
                    <div 
                      className="bg-rose-600 flex items-center justify-center text-[10px] font-bold text-white transition-all"
                      style={{ width: `${(entropyFailCount / (entropyPassCount + entropyFailCount || 1)) * 100}%` }}
                    >
                      {entropyFailCount} FAIL
                    </div>
                  )}
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono font-semibold">
                  <span>PURE (H=0)</span>
                  <span>MIXED (H=1.0)</span>
                  <span>PURE (H=0)</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl text-xs font-mono text-slate-700 border border-slate-200">
                {currentEntropy === 0 ? (
                  <span className="text-emerald-700 font-bold">✨ Completely Pure Subset! Zero uncertainty.</span>
                ) : currentEntropy === 1 ? (
                  <span className="text-rose-700 font-bold">⚠️ Maximum Uncertainty (Entropy = 1.000). A coin toss!</span>
                ) : (
                  <span>Intermediate Impurity: H(S) = {currentEntropy}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Information Gain Formula & Splitting */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <TrendingDown className="w-5 h-5 text-indigo-600" />
            <span>4. Information Gain: Finding the Best Feature to Split</span>
          </h2>

          <div className="space-y-4 text-sm text-slate-700">
            <p>
              <strong>Information Gain (IG)</strong> measures how much uncertainty is reduced after splitting a parent dataset on a particular attribute $A$.
            </p>

            <div className="p-5 rounded-2xl bg-emerald-900 text-emerald-100 font-mono text-center space-y-2 shadow-xs">
              <div className="text-xs text-emerald-300 uppercase font-sans font-semibold">Information Gain Formula:</div>
              <div className="text-base sm:text-lg font-extrabold text-white">
                IG(S, A) = H(S) - ∑ᵥ ( |Sᵥ| / |S| ) * H(Sᵥ)
              </div>
              <div className="text-xs text-emerald-200 font-sans">
                = (Parent Entropy) - (Weighted Average Entropy of Children)
              </div>
            </div>

            {/* Live Calculation Walkthrough */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Live Example: Splitting on &ldquo;Outlook&rdquo; (Weather Dataset)
                </h3>
                <span className="font-mono text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 px-3 py-1 rounded-xl">
                  Calculated IG = {sampleGain.informationGain.toFixed(4)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <div className="font-bold text-slate-900 mb-1">Parent Node:</div>
                  <div className="text-slate-600">Total Samples: {igParentPass + igParentFail}</div>
                  <div className="text-slate-600">9 Yes / 5 No</div>
                  <div className="font-mono font-bold text-emerald-700 mt-1">H(Parent) = {sampleGain.parentEntropy.toFixed(4)}</div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <div className="font-bold text-slate-900 mb-1">Child Subsets:</div>
                  <div className="text-slate-600">• Sunny: 2 Yes / 3 No (H = 0.971)</div>
                  <div className="text-slate-600">• Overcast: 4 Yes / 0 No (H = 0.000)</div>
                  <div className="text-slate-600">• Rain: 3 Yes / 2 No (H = 0.971)</div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs">
                  <div className="font-bold text-slate-900 mb-1">Weighted Child Entropy:</div>
                  <div className="text-slate-600">∑ (|Sv|/|S|) * H(Sv)</div>
                  <div className="font-mono font-bold text-amber-700 mt-1">= {sampleGain.weightedChildEntropy.toFixed(4)}</div>
                  <div className="font-mono text-emerald-800 font-bold mt-1">
                    IG = {sampleGain.parentEntropy.toFixed(4)} - {sampleGain.weightedChildEntropy.toFixed(4)} = {sampleGain.informationGain.toFixed(4)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
