import React, { useState } from 'react';
import { 
  BarChart3, 
  FileText, 
  Download, 
  Printer, 
  Settings, 
  CheckSquare, 
  Edit3, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Clock,
  Building,
  GraduationCap
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { LEARNING_OBJECTIVES } from '../../data/curriculumData';

export const ReportsAndEvidence: React.FC = () => {
  const {
    sessionConfig,
    updateSessionConfig,
    gameState,
    preTestResult,
    quickCheckResult,
    postTestResult,
    exitTicket,
    studentFeedback,
    misconceptions,
    facultyReflection,
    setFacultyReflection,
    evidenceList,
    updateEvidenceItem,
    learningImprovement,
    classAccuracy,
  } = useGame();

  const [activeReportTab, setActiveReportTab] = useState<'iqac' | 'session' | 'setup' | 'evidence_index' | 'reflection'>('iqac');

  const availableStrategies = [
    'Gamification',
    'Activity-Based Learning',
    'Experiential Learning',
    'Collaborative Learning',
    'Student-Centric Learning',
    'Technology-Enabled Learning',
    'Interactive Visualization',
    'Formative Assessment',
    'Peer Learning',
    'Problem-Based Learning',
  ];

  const handleStrategyToggle = (strategy: string) => {
    const current = sessionConfig.teachingStrategies;
    if (current.includes(strategy)) {
      updateSessionConfig({ teachingStrategies: current.filter((s) => s !== strategy) });
    } else {
      updateSessionConfig({ teachingStrategies: [...current, strategy] });
    }
  };

  // Export JSON function
  const handleExportJSON = () => {
    const data = {
      sessionConfig,
      gameState,
      preTestResult,
      quickCheckResult,
      postTestResult,
      learningImprovement,
      classAccuracy,
      exitTicket,
      studentFeedback,
      misconceptions,
      facultyReflection,
      evidenceList,
      generatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Decision_Tree_Evidence_${sessionConfig.sessionId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export CSV function
  const handleExportCSV = () => {
    const rows = [
      ['Session ID', sessionConfig.sessionId],
      ['Faculty Name', sessionConfig.facultyName],
      ['Department', sessionConfig.department],
      ['Institution', sessionConfig.institution],
      ['Course', sessionConfig.course],
      ['Date', sessionConfig.date],
      ['Duration', sessionConfig.duration],
      ['Enrolled Students', sessionConfig.numStudents],
      ['Participating Students', sessionConfig.numParticipating],
      ['Pre-Test Score (%)', preTestResult.completed ? preTestResult.percentage : 'Data not available'],
      ['Post-Test Score (%)', postTestResult.completed ? postTestResult.percentage : 'Data not available'],
      ['Learning Improvement (% pts)', learningImprovement !== null ? learningImprovement : 'Data not available'],
      ['Formative Quick Check Score (%)', quickCheckResult.completed ? quickCheckResult.percentage : 'Data not available'],
      ['Total Game XP', gameState.xp],
      ['Class Accuracy (%)', classAccuracy],
      ['Student Confidence (1-4)', exitTicket.confidenceRating],
      ['Student Satisfaction (1-5)', studentFeedback.gameHelpedRating],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.map(cell => `"${cell}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Classroom_Report_${sessionConfig.sessionId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header & Export Actions Bar */}
        <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 no-print">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Institutional Quality & IQAC Evidence Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Academic Reports & Evidence Archive
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-normal">
              Generate factual documentation of innovative activity-based teaching practice for institutional records.
            </p>
          </div>

          {/* Export Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/80 no-print">
          {[
            { id: 'iqac', label: '📄 IQAC Quality Report' },
            { id: 'session', label: '📊 Classroom Session Summary' },
            { id: 'evidence_index', label: '📁 Evidence Index (DT-01 to DT-11)' },
            { id: 'reflection', label: '✍️ Faculty Reflection' },
            { id: 'setup', label: '⚙️ Session Setup & Strategies' },
          ].map((tab) => {
            const isActive = activeReportTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveReportTab(tab.id as any)}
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

        {/* ================= TAB 1: FORMAL IQAC / QUALITY EVIDENCE REPORT ================= */}
        {activeReportTab === 'iqac' && (
          <div className="report-container bg-white text-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-8 font-serif">
            
            {/* Formal University Header */}
            <div className="border-b-2 border-slate-900 pb-6 text-center space-y-2">
              <div className="text-xs uppercase font-sans tracking-widest text-slate-500 font-bold">
                Institutional Quality Assurance (IQAC) Documentation
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-sans uppercase tracking-tight text-slate-900">
                {sessionConfig.institution}
              </h2>
              <div className="text-xs font-sans text-slate-600">
                {sessionConfig.department} • {sessionConfig.location}
              </div>
              <div className="inline-block mt-2 px-3 py-1 bg-slate-100 text-slate-800 border border-slate-300 rounded font-mono text-xs font-bold">
                EVIDENCE OF INNOVATIVE AND ACTIVITY-BASED TEACHING PRACTICE
              </div>
              <div className="text-[11px] font-sans text-slate-500 italic mt-1">
                Session ID: {sessionConfig.sessionId} • Generated on: {new Date().toLocaleDateString()}
              </div>
            </div>

            {/* Notice distinguishing data integrity */}
            <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-2xl text-xs font-sans text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong>Academic Evidence Principle:</strong> All metrics displayed below represent factual entries and in-memory activity logs recorded during the current teaching session. Information not yet collected is reported explicitly as <em>&ldquo;Data not available.&rdquo;</em>
              </div>
            </div>

            {/* 1. Faculty Details & Institutional Context */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5 font-serif uppercase">
                1. Faculty & Course Profile
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80">
                <div><span className="text-slate-500 font-semibold">Faculty:</span> <strong className="text-slate-900">{sessionConfig.facultyName}</strong></div>
                <div><span className="text-slate-500 font-semibold">Department:</span> {sessionConfig.department}</div>
                <div><span className="text-slate-500 font-semibold">Course:</span> {sessionConfig.course}</div>
                <div><span className="text-slate-500 font-semibold">Class / Sem:</span> {sessionConfig.className} (Sem {sessionConfig.semester})</div>
                <div><span className="text-slate-500 font-semibold">Academic Year:</span> {sessionConfig.academicYear}</div>
                <div><span className="text-slate-500 font-semibold">Date & Duration:</span> {sessionConfig.date} ({sessionConfig.duration})</div>
                <div><span className="text-slate-500 font-semibold">Subject / Unit:</span> {sessionConfig.subject} ({sessionConfig.unit})</div>
                <div className="sm:col-span-2"><span className="text-slate-500 font-semibold">Topic:</span> <strong>{sessionConfig.topic}</strong></div>
              </div>
            </div>

            {/* 2. Pedagogical Methodology & Gamification Strategy */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5 font-serif uppercase">
                2. Teaching Methodology & Gamification Strategies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {sessionConfig.teachingStrategies.map((strat, i) => (
                  <span key={i} className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-lg font-medium text-xs">
                    ✓ {strat}
                  </span>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed font-serif text-sm">
                The instructional framework employed the <strong>TEACH → DEMONSTRATE → PLAY → PRACTICE → COLLABORATE → ASSESS → REFLECT → DOCUMENT</strong> pedagogical cycle. Gamification elements included active student lives, answer streaks, XP milestones, and real-time interactive decision path simulations.
              </p>
            </div>

            {/* 3. Student Participation & Performance Metrics */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5 font-serif uppercase">
                3. Student Participation & Attainment Metrics
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Enrolled / Attended</div>
                  <div className="text-lg font-bold text-slate-900 font-mono mt-0.5">{sessionConfig.numStudents} / {sessionConfig.numParticipating}</div>
                </div>
                <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Pre-Test Baseline</div>
                  <div className="text-lg font-bold text-emerald-700 font-mono mt-0.5">
                    {preTestResult.completed ? `${preTestResult.percentage}%` : 'Data not available'}
                  </div>
                </div>
                <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Post-Test Summative</div>
                  <div className="text-lg font-bold text-emerald-700 font-mono mt-0.5">
                    {postTestResult.completed ? `${postTestResult.percentage}%` : 'Data not available'}
                  </div>
                </div>
                <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Learning Gain</div>
                  <div className="text-lg font-bold text-emerald-600 font-mono mt-0.5">
                    {learningImprovement !== null ? `+${learningImprovement} pts` : 'Data not available'}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Learning Outcome Mapping Matrix */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5 font-serif uppercase">
                4. Learning Outcome (LO) Attainment Matrix
              </h3>
              <div className="overflow-x-auto border border-slate-200/80 rounded-2xl">
                <table className="w-full text-left text-xs divide-y divide-slate-200">
                  <thead className="bg-slate-50 text-slate-700 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="p-3">LO ID</th>
                      <th className="p-3">Competency Title</th>
                      <th className="p-3">Mapped Activity</th>
                      <th className="p-3">Evidence Ref</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {LEARNING_OBJECTIVES.map((lo, i) => (
                      <tr key={lo.id} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                        <td className="p-3 font-bold font-mono text-emerald-700">{lo.id}</td>
                        <td className="p-3 font-semibold text-slate-900">{lo.title}</td>
                        <td className="p-3 text-slate-600">{lo.mappedActivities.join(', ')}</td>
                        <td className="p-3 font-mono text-slate-500">DT-0{Math.min(9, i + 1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Faculty Reflection */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5 font-serif uppercase">
                5. Faculty Pedagogical Self-Appraisal & Reflection
              </h3>
              <div className="space-y-2.5 font-serif text-slate-800 text-sm leading-relaxed bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80">
                <div><strong className="text-slate-900">What worked well:</strong> {facultyReflection.whatWorkedWell}</div>
                <div><strong className="text-slate-900">Observed Misconceptions & Rectification:</strong> {facultyReflection.misconceptionsObserved}</div>
                <div><strong className="text-slate-900">Most Effective Component:</strong> {facultyReflection.mostEffectiveActivity}</div>
                <div><strong className="text-slate-900">Planned Continuous Improvements:</strong> {facultyReflection.improvementsForNextClass}</div>
              </div>
            </div>

            {/* 6. Signature / Verification Block */}
            <div className="pt-8 border-t-2 border-slate-900 flex flex-col sm:flex-row justify-between items-end gap-6 font-sans text-xs">
              <div className="text-slate-600">
                <div>Documented via <strong>Decision Tree Quest</strong> Active Learning System</div>
                <div>Institutional Academic Quality Verification</div>
              </div>
              <div className="text-right space-y-1">
                <div className="w-48 border-b border-slate-400 mb-1" />
                <div className="font-bold text-slate-900">{sessionConfig.facultyName}</div>
                <div className="text-slate-600">Lecturer in Computer Science</div>
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: CLASSROOM SESSION SUMMARY ================= */}
        {activeReportTab === 'session' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Classroom Session Summary Metrics</h2>
                <p className="text-xs text-slate-500 mt-0.5">Live calculated overview of classroom interactions and accuracy</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Questions Attempted</div>
                <div className="text-3xl font-black font-mono text-slate-900">{gameState.totalAnswered}</div>
                <div className="text-xs text-slate-500 font-medium">{gameState.totalCorrect} Correct answers</div>
              </div>

              <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Class Accuracy</div>
                <div className="text-3xl font-black font-mono text-emerald-600">{classAccuracy}%</div>
                <div className="text-xs text-slate-500 font-medium">Real-time correct response rate</div>
              </div>

              <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-200/80 space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Max Streak Achieved</div>
                <div className="text-3xl font-black font-mono text-amber-600">{gameState.maxStreak} 🔥</div>
                <div className="text-xs text-slate-500 font-medium">Consecutive correct answers</div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: EVIDENCE INDEX (DT-01 to DT-11) ================= */}
        {activeReportTab === 'evidence_index' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Academic Evidence Checklist (DT-01 to DT-11)</h2>
                <p className="text-xs text-slate-500 mt-0.5">Institutional quality verification audit trail</p>
              </div>
            </div>

            <div className="space-y-3">
              {evidenceList.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                        {item.id}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{item.name}</span>
                      <span className="text-[10px] bg-white text-slate-600 font-medium px-2 py-0.5 rounded-md border border-slate-200 shadow-xs">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs">{item.description}</p>
                  </div>
                  <div className="text-slate-700 font-mono text-[11px] sm:text-right bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs shrink-0">
                    Ref: {item.referenceText}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: FACULTY REFLECTION ================= */}
        {activeReportTab === 'reflection' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Faculty Pedagogical Reflection (7 Questions)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Structured appraisal form for faculty quality records</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1.5">1. What worked well?</label>
                <textarea
                  value={facultyReflection.whatWorkedWell}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, whatWorkedWell: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">2. What misconceptions were observed?</label>
                <textarea
                  value={facultyReflection.misconceptionsObserved}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, misconceptionsObserved: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">3. How did students respond?</label>
                <textarea
                  value={facultyReflection.howStudentsResponded}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, howStudentsResponded: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">4. Which activity was most effective?</label>
                <textarea
                  value={facultyReflection.mostEffectiveActivity}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, mostEffectiveActivity: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">5. What difficulties occurred?</label>
                <textarea
                  value={facultyReflection.difficultiesOccurred}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, difficultiesOccurred: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">6. What will be improved in the next class?</label>
                <textarea
                  value={facultyReflection.improvementsForNextClass}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, improvementsForNextClass: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1.5">7. How did the activity support learning outcomes?</label>
                <textarea
                  value={facultyReflection.howActivitySupportedLOs}
                  onChange={(e) => setFacultyReflection((prev) => ({ ...prev, howActivitySupportedLOs: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                  rows={2}
                />
              </div>

              <button
                onClick={() => alert('Faculty reflection saved to current session evidence log!')}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs font-mono shadow-sm transition-all cursor-pointer"
              >
                Save Faculty Reflection Entries
              </button>
            </div>
          </div>
        )}

        {/* ================= TAB 5: SESSION SETUP & STRATEGIES ================= */}
        {activeReportTab === 'setup' && (
          <div className="bg-white border border-slate-200/80 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Classroom Session Setup & Teaching Strategies</h2>
              <p className="text-xs text-slate-500 mt-0.5">Configure institutional metadata and pedagogical approaches</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Faculty Name:</label>
                <input
                  type="text"
                  value={sessionConfig.facultyName}
                  onChange={(e) => updateSessionConfig({ facultyName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Department:</label>
                <input
                  type="text"
                  value={sessionConfig.department}
                  onChange={(e) => updateSessionConfig({ department: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Institution:</label>
                <input
                  type="text"
                  value={sessionConfig.institution}
                  onChange={(e) => updateSessionConfig({ institution: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Course:</label>
                <input
                  type="text"
                  value={sessionConfig.course}
                  onChange={(e) => updateSessionConfig({ course: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Class / Semester:</label>
                <input
                  type="text"
                  value={sessionConfig.className}
                  onChange={(e) => updateSessionConfig({ className: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-slate-600 font-semibold block mb-1.5">Topic:</label>
                <input
                  type="text"
                  value={sessionConfig.topic}
                  onChange={(e) => updateSessionConfig({ topic: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Teaching Strategies Checklist */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="text-xs font-bold text-slate-900">Active Teaching Strategies Checklist:</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                {availableStrategies.map((strat) => {
                  const isChecked = sessionConfig.teachingStrategies.includes(strat);
                  return (
                    <button
                      key={strat}
                      onClick={() => handleStrategyToggle(strat)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold ${
                        isChecked ? 'bg-emerald-600 text-white' : 'border border-slate-300'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </span>
                      <span>{strat}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
