import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  AppMode,
  SessionConfig,
  GameState,
  AssessmentResult,
  ExitTicketResponse,
  StudentFeedbackData,
  MisconceptionItem,
  TeamBattleScore,
  FacultyReflection,
  EvidenceItem,
  Badge,
} from '../types';
import {
  BADGES,
  COMMON_MISCONCEPTIONS,
  DEFAULT_EVIDENCE_INDEX,
} from '../data/curriculumData';

interface GameContextType {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  sessionConfig: SessionConfig;
  updateSessionConfig: (updates: Partial<SessionConfig>) => void;
  gameState: GameState;
  addXP: (amount: number, reason?: string) => void;
  loseLife: () => void;
  resetLives: () => void;
  recordAnswer: (isCorrect: boolean, xpReward?: number) => void;
  completeLevel: (levelNumber: number) => void;
  unlockBadge: (badgeId: string) => void;
  resetGameProgress: () => void;

  // Assessments
  preTestResult: AssessmentResult;
  setPreTestResult: React.Dispatch<React.SetStateAction<AssessmentResult>>;
  quickCheckResult: AssessmentResult;
  setQuickCheckResult: React.Dispatch<React.SetStateAction<AssessmentResult>>;
  postTestResult: AssessmentResult;
  setPostTestResult: React.Dispatch<React.SetStateAction<AssessmentResult>>;
  
  // Reflection & Feedback
  exitTicket: ExitTicketResponse;
  setExitTicket: React.Dispatch<React.SetStateAction<ExitTicketResponse>>;
  studentFeedback: StudentFeedbackData;
  setStudentFeedback: React.Dispatch<React.SetStateAction<StudentFeedbackData>>;
  
  // Misconceptions
  misconceptions: MisconceptionItem[];
  recordMisconception: (id: string) => void;

  // Team Battle
  teams: TeamBattleScore[];
  updateTeamScore: (teamId: string, delta: number) => void;
  resetTeamScores: () => void;

  // Faculty Reflection & Evidence
  facultyReflection: FacultyReflection;
  setFacultyReflection: React.Dispatch<React.SetStateAction<FacultyReflection>>;
  evidenceList: EvidenceItem[];
  updateEvidenceItem: (id: string, updates: Partial<EvidenceItem>) => void;

  // Calculated Metrics
  learningImprovement: number | null; // Post % - Pre %
  classAccuracy: number;
  triggerCelebration: () => void;
}

const defaultSessionConfig: SessionConfig = {
  facultyName: 'Dr C V Krishnaveni',
  department: 'Computer Science',
  institution: 'SKR & SKR Government College for Women (Autonomous)',
  location: 'Kadapa, Andhra Pradesh, India',
  course: 'B.Sc. Computer Science / Data Science',
  className: 'III Year - VI Semester',
  semester: 'VI',
  academicYear: '2026-2027',
  subject: 'Machine Learning & Predictive Analytics',
  unit: 'Unit III: Supervised Learning & Decision Tree Classifiers',
  topic: 'Decision Tree Induction, Entropy, and Information Gain',
  date: '2026-08-27',
  duration: '60 Minutes',
  numStudents: 45,
  numParticipating: 42,
  sessionId: 'DT-2026-0827-001',
  teachingStrategies: [
    'Gamification',
    'Activity-Based Learning',
    'Experiential Learning',
    'Collaborative Learning',
    'Interactive Visualization',
    'Formative Assessment',
  ],
};

const initialGameState: GameState = {
  currentLevel: 1,
  xp: 0,
  lives: 3,
  maxLives: 3,
  streak: 0,
  maxStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  levelProgress: {
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
  },
  badges: BADGES,
  recentXpChange: null,
};

const initialTeams: TeamBattleScore[] = [
  { id: 'team-a', name: 'Team Alpha (Forest)', score: 0, color: '#16a34a' },
  { id: 'team-b', name: 'Team Beta (Entropy)', score: 0, color: '#0284c7' },
  { id: 'team-c', name: 'Team Gamma (Nodes)', score: 0, color: '#9333ea' },
  { id: 'team-d', name: 'Team Delta (Leaves)', score: 0, color: '#ea580c' },
];

const initialFacultyReflection: FacultyReflection = {
  whatWorkedWell: 'Interactive visual manipulation of entropy distributions and the live path tracing drastically increased student comprehension compared to pure slide lectures.',
  misconceptionsObserved: 'Several students initially assumed the root node must always match the first column in the dataset, which was successfully corrected in Activity 1 and Quick Check Q8.',
  howStudentsResponded: 'Students were enthusiastically engaged during the Group Tree Builder Battle and Level 4 custom tree builder challenge.',
  mostEffectiveActivity: 'The Entropy Explorer slider where students physically witnessed entropy drop from 1.0 to 0.0 as subsets reached total purity.',
  difficultiesOccurred: 'A few students needed extra step-by-step guidance on calculating the weighted average of child entropy in the Information Gain formula.',
  improvementsForNextClass: 'Introduce a hands-on 2-minute whiteboard calculation exercise on Information Gain before the Group Battle.',
  howActivitySupportedLOs: 'Directly achieved LO1 through LO10 with demonstrable pre-to-post assessment gains and 100% active student participation.',
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<AppMode>('home');
  const [sessionConfig, setSessionConfig] = useState<SessionConfig>(defaultSessionConfig);
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const [preTestResult, setPreTestResult] = useState<AssessmentResult>({
    completed: false,
    totalQuestions: 5,
    correctAnswers: 0,
    percentage: 0,
    answers: {},
  });

  const [quickCheckResult, setQuickCheckResult] = useState<AssessmentResult>({
    completed: false,
    totalQuestions: 10,
    correctAnswers: 0,
    percentage: 0,
    answers: {},
  });

  const [postTestResult, setPostTestResult] = useState<AssessmentResult>({
    completed: false,
    totalQuestions: 5,
    correctAnswers: 0,
    percentage: 0,
    answers: {},
  });

  const [exitTicket, setExitTicket] = useState<ExitTicketResponse>({
    purposeOfRootNode: '',
    leafRepresentation: '',
    classificationMethod: '',
    confidenceRating: 4,
  });

  const [studentFeedback, setStudentFeedback] = useState<StudentFeedbackData>({
    gameHelpedRating: 5,
    activitiesEngagingRating: 5,
    visualizationRating: 5,
    confidenceRating: 5,
    mostUseful: 'The visual tree path tracing and interactive entropy slider!',
    shouldImprove: 'Add more complex multi-class datasets in the Tree Master challenge.',
  });

  const [misconceptions, setMisconceptions] = useState<MisconceptionItem[]>(COMMON_MISCONCEPTIONS);
  const [teams, setTeams] = useState<TeamBattleScore[]>(initialTeams);
  const [facultyReflection, setFacultyReflection] = useState<FacultyReflection>(initialFacultyReflection);
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(DEFAULT_EVIDENCE_INDEX);

  const updateSessionConfig = (updates: Partial<SessionConfig>) => {
    setSessionConfig((prev) => ({ ...prev, ...updates }));
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // safe fallback
    }
  };

  const addXP = (amount: number, _reason?: string) => {
    setGameState((prev) => {
      const newXp = Math.max(0, prev.xp + amount);
      return {
        ...prev,
        xp: newXp,
        recentXpChange: amount,
      };
    });
  };

  const loseLife = () => {
    setGameState((prev) => {
      const newLives = Math.max(0, prev.lives - 1);
      return {
        ...prev,
        lives: newLives,
        streak: 0,
      };
    });
  };

  const resetLives = () => {
    setGameState((prev) => ({
      ...prev,
      lives: prev.maxLives,
    }));
  };

  const unlockBadge = (badgeId: string) => {
    setGameState((prev) => {
      const updated = prev.badges.map((b) =>
        b.id === badgeId && !b.unlocked
          ? { ...b, unlocked: true, unlockedAt: new Date().toLocaleTimeString() }
          : b
      );
      return { ...prev, badges: updated };
    });
    triggerCelebration();
  };

  const recordAnswer = (isCorrect: boolean, xpReward: number = 10) => {
    setGameState((prev) => {
      const newTotal = prev.totalAnswered + 1;
      const newCorrect = prev.totalCorrect + (isCorrect ? 1 : 0);

      if (isCorrect) {
        const nextStreak = prev.streak + 1;
        let bonus = 0;
        if (nextStreak === 3) bonus = 5; // 3 streak bonus
        if (nextStreak === 5) bonus = 10; // 5 streak bonus
        if (nextStreak >= 5 && nextStreak % 5 === 0) bonus = 15;

        const totalEarned = xpReward + bonus;
        const newXp = prev.xp + totalEarned;

        return {
          ...prev,
          xp: newXp,
          streak: nextStreak,
          maxStreak: Math.max(prev.maxStreak, nextStreak),
          totalAnswered: newTotal,
          totalCorrect: newCorrect,
          recentXpChange: totalEarned,
        };
      } else {
        const newLives = Math.max(0, prev.lives - 1);
        return {
          ...prev,
          lives: newLives,
          streak: 0,
          totalAnswered: newTotal,
          totalCorrect: newCorrect,
          recentXpChange: null,
        };
      }
    });
  };

  const completeLevel = (levelNumber: number) => {
    setGameState((prev) => {
      const updatedProgress = { ...prev.levelProgress, [levelNumber]: true };
      const nextLevel = Math.min(5, Math.max(prev.currentLevel, levelNumber + 1));
      return {
        ...prev,
        levelProgress: updatedProgress,
        currentLevel: nextLevel,
      };
    });

    // Auto-unlock corresponding badge
    if (levelNumber === 1) unlockBadge('badge-1');
    if (levelNumber === 2) unlockBadge('badge-3');
    if (levelNumber === 3) unlockBadge('badge-4');
    if (levelNumber === 4) unlockBadge('badge-2');
    if (levelNumber === 5) unlockBadge('badge-5');

    triggerCelebration();
  };

  const resetGameProgress = () => {
    setGameState(initialGameState);
  };

  const recordMisconception = (id: string) => {
    setMisconceptions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, countEncountered: m.countEncountered + 1 } : m))
    );
  };

  const updateTeamScore = (teamId: string, delta: number) => {
    setTeams((prev) =>
      prev.map((t) => (t.id === teamId ? { ...t, score: Math.max(0, t.score + delta) } : t))
    );
  };

  const resetTeamScores = () => {
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
  };

  const updateEvidenceItem = (id: string, updates: Partial<EvidenceItem>) => {
    setEvidenceList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  // Learning improvement calculation: Post % - Pre %
  const learningImprovement =
    preTestResult.completed && postTestResult.completed
      ? Math.round((postTestResult.percentage - preTestResult.percentage) * 10) / 10
      : null;

  const classAccuracy =
    gameState.totalAnswered > 0
      ? Math.round((gameState.totalCorrect / gameState.totalAnswered) * 100)
      : 0;

  return (
    <GameContext.Provider
      value={{
        mode,
        setMode,
        sessionConfig,
        updateSessionConfig,
        gameState,
        addXP,
        loseLife,
        resetLives,
        recordAnswer,
        completeLevel,
        unlockBadge,
        resetGameProgress,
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
        misconceptions,
        recordMisconception,
        teams,
        updateTeamScore,
        resetTeamScores,
        facultyReflection,
        setFacultyReflection,
        evidenceList,
        updateEvidenceItem,
        learningImprovement,
        classAccuracy,
        triggerCelebration,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
