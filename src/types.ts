export type AppMode = 'home' | 'teacher' | 'game' | 'learn' | 'assessment' | 'reports' | 'guide';

export type TeacherTab = 
  | 'introduce' 
  | 'demonstrate' 
  | 'activity1' 
  | 'activity2' 
  | 'activity3' 
  | 'group_battle' 
  | 'formative' 
  | 'exit_ticket' 
  | 'session_report';

export type AssessmentTab = 
  | 'pre_test' 
  | 'quick_check' 
  | 'post_test' 
  | 'exit_ticket' 
  | 'student_feedback';

export interface LearningObjective {
  id: string; // e.g. 'LO1'
  title: string;
  description: string;
  mappedActivities: string[];
}

export interface SessionConfig {
  facultyName: string;
  department: string;
  institution: string;
  location: string;
  course: string;
  className: string;
  semester: string;
  academicYear: string;
  subject: string;
  unit: string;
  topic: string;
  date: string;
  duration: string;
  numStudents: number;
  numParticipating: number;
  sessionId: string;
  teachingStrategies: string[];
}

export interface Question {
  id: string;
  type: 'mcq' | 'true_false' | 'scenario' | 'path_tracing' | 'tree_id';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  learningObjective: string;
  misconceptionAlert?: string;
  scenarioData?: {
    treeAscii?: string;
    sampleRow?: Record<string, string | number>;
    imageUrl?: string;
  };
}

export interface AssessmentResult {
  completed: boolean;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  answers: Record<string, number>;
  timestamp?: string;
}

export interface ExitTicketResponse {
  purposeOfRootNode: string;
  leafRepresentation: string;
  classificationMethod: string;
  confidenceRating: number; // 1 to 4
  submittedAt?: string;
}

export interface StudentFeedbackData {
  gameHelpedRating: number; // 1-5
  activitiesEngagingRating: number; // 1-5
  visualizationRating: number; // 1-5
  confidenceRating: number; // 1-5
  mostUseful: string;
  shouldImprove: string;
  submittedAt?: string;
}

export interface MisconceptionItem {
  id: string;
  name: string;
  description: string;
  correction: string;
  countEncountered: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface GameState {
  currentLevel: number;
  xp: number;
  lives: number;
  maxLives: number;
  streak: number;
  maxStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  levelProgress: Record<number, boolean>;
  badges: Badge[];
  recentXpChange: number | null;
}

export interface TeamBattleScore {
  id: string;
  name: string;
  score: number;
  color: string;
}

export interface FacultyReflection {
  whatWorkedWell: string;
  misconceptionsObserved: string;
  howStudentsResponded: string;
  mostEffectiveActivity: string;
  difficultiesOccurred: string;
  improvementsForNextClass: string;
  howActivitySupportedLOs: string;
}

export interface EvidenceItem {
  id: string; // DT-01, DT-02, ...
  name: string;
  description: string;
  status: 'Available' | 'Pending' | 'Uploaded' | 'Completed';
  referenceText: string;
}

export interface WeatherDataRow {
  id: number;
  outlook: 'Sunny' | 'Overcast' | 'Rain';
  temperature: 'Hot' | 'Mild' | 'Cool';
  humidity: 'High' | 'Normal';
  wind: 'Weak' | 'Strong';
  play: 'Yes' | 'No';
}

export interface StudentObservation {
  id: number;
  name: string;
  attendance: number; // e.g. 82
  studyHours: number; // e.g. 6
  assignmentsDone: number; // e.g. 8
  actualStatus: 'PASS' | 'FAIL';
}

export interface CustomTreeNode {
  id: string;
  type: 'decision' | 'leaf';
  feature?: string;
  threshold?: number;
  operator?: '>' | '<=' | '==';
  prediction?: 'PASS' | 'FAIL' | 'Yes' | 'No';
  leftChildId?: string;
  rightChildId?: string;
}
