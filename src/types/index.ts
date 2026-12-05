export type Language = 'en' | 'ar' | 'fr';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export type ThemeMode = 'light' | 'dark';

export type DensityMode = 'compact' | 'comfortable' | 'spacious';

export type FontScaleMode = 'sm' | 'md' | 'lg';

export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundPreset: 'default' | 'slate' | 'midnight' | 'arctic';
  density: DensityMode;
  fontScale: FontScaleMode;
}

export type AppRoute =
  | 'home'
  | 'academies'
  | 'lesson'
  | 'quizzes'
  | 'cli'
  | 'calculators'
  | 'topology'
  | 'tutor'
  | 'dashboard'
  | 'admin';

export interface LocalizedText {
  en: string;
  ar: string;
  fr: string;
}

export interface Academy {
  id: string;
  code: string; // e.g. 'A' .. 'J'
  title: LocalizedText;
  description: LocalizedText;
  level: SkillLevel;
  examAlignment: string;
  image?: string;
  topicsCount: number;
  estimatedHours: number;
  topics: string[]; // Complete topic syllabus
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  color: string;
  explanation: LocalizedText;
}

export interface LessonDiagram {
  title: LocalizedText;
  nodes: DiagramNode[];
  links: Array<{ from: string; to: string; label?: string }>;
}

export interface StepExample {
  title: LocalizedText;
  steps: Array<{
    stepTitle: LocalizedText;
    detail: LocalizedText;
    command?: string;
  }>;
}

export interface InteractiveActivity {
  type: 'packet_flow' | 'bit_toggle' | 'port_matcher' | 'protocol_sort';
  title: LocalizedText;
  instruction: LocalizedText;
  items: Array<{
    id: string;
    label: string;
    detail: LocalizedText;
    category: string;
  }>;
  categories: Array<{ id: string; label: LocalizedText }>;
}

export interface Lesson {
  id: string;
  academyId: string;
  moduleNumber: number;
  title: LocalizedText;
  difficulty: SkillLevel;
  durationMinutes: number;
  introduction: LocalizedText;
  objectives: LocalizedText[];
  simpleDefinition: LocalizedText;
  detailedExplanation: LocalizedText[];
  diagram: LessonDiagram;
  realWorldExamples: LocalizedText[];
  stepByStepExample: StepExample;
  interactiveActivity: InteractiveActivity;
  knowledgeCheck: {
    question: LocalizedText;
    options: LocalizedText[];
    correctIndex: number;
    explanation: LocalizedText;
  };
  cliLabId?: string;
  finalAssessmentQuizId: string;
  summary: LocalizedText;
  nextLessonId?: string;
}

export type QuestionType =
  | 'mcq'
  | 'multiple_select'
  | 'true_false'
  | 'fill_blank'
  | 'matching'
  | 'drag_drop'
  | 'ordering'
  | 'ip_calc'
  | 'subnet_challenge'
  | 'cli_completion'
  | 'config_challenge'
  | 'diagram_interpretation'
  | 'troubleshooting';

export interface QuizQuestion {
  id: string;
  academyId: string;
  topicTag: string;
  type: QuestionType;
  difficulty: SkillLevel;
  points: number;
  prompt: LocalizedText;
  hint: LocalizedText;
  explanation: LocalizedText;
  // For mcq, true_false, diagram_interpretation, troubleshooting, subnet_challenge
  options?: LocalizedText[];
  correctOptionIndex?: number;
  // For multiple_select
  correctOptionIndices?: number[];
  // For fill_blank, ip_calc, cli_completion, config_challenge
  acceptedAnswers?: string[];
  // For matching & drag_drop
  pairs?: Array<{ left: string; right: string }>;
  // For ordering
  correctOrder?: string[];
  // Optional diagram snippet for diagram_interpretation / troubleshooting
  diagramContext?: {
    nodes: Array<{ name: string; ip?: string; role: string }>;
    issueSummary: string;
  };
}

export interface CliExercise {
  id: string;
  academyId: string;
  title: LocalizedText;
  difficulty: SkillLevel;
  scenario: LocalizedText;
  deviceHostname: string;
  initialMode: 'user' | 'privileged' | 'config';
  requiredSteps: Array<{
    id: string;
    description: LocalizedText;
    expectedPattern: string; // regex source
    exampleCommand: string;
    hint: LocalizedText;
  }>;
}

export interface TopologyDevice {
  id: string;
  type: 'router' | 'switch' | 'pc' | 'server' | 'firewall' | 'ap';
  name: string;
  x: number;
  y: number;
  ip: string;
  subnetMask: string;
  vlan?: number;
  gateway?: string;
  interfaces: Array<{ name: string; status: 'up' | 'down'; connectedTo?: string }>;
}

export interface TopologyLink {
  id: string;
  fromId: string;
  toId: string;
  fromIf: string;
  toIf: string;
  linkType: 'ethernet' | 'trunk' | 'wan' | 'wireless';
}

export interface GuidedTopologyLab {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  academyId: string;
  devices: TopologyDevice[];
  links: TopologyLink[];
  verificationGoal: LocalizedText;
  packetPathIds: string[];
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  role: 'student' | 'instructor' | 'admin';
  preferredLanguage: Language;
  skillLevel: SkillLevel;
  totalPoints: number;
  studyMinutes: number;
  streakDays: number;
  completedLessonsCount: number;
  quizzesCompletedCount: number;
  themeMode: ThemeMode;
}

export interface LessonProgressRecord {
  userId: string;
  lessonId: string;
  academyId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  currentStep: number;
  totalSteps: number;
  bookmarked: boolean;
  cliCompleted: boolean;
  knowledgeCheckPassed: boolean;
  updatedAt?: unknown;
}

export interface LessonNoteRecord {
  id: string;
  userId: string;
  lessonId: string;
  content: string;
  updatedAt?: unknown;
}

export interface QuizAttemptRecord {
  id: string;
  userId: string;
  quizId: string;
  academyId: string;
  mode: 'learning' | 'exam' | 'challenge';
  score: number;
  maxScore: number;
  percentage: number;
  durationSeconds: number;
  weakTopics: string[];
  createdAt?: unknown;
}

export interface AchievementRecord {
  userId: string;
  badgeId: string;
  title: string;
  category: 'badge' | 'certificate';
  awardedAt?: unknown;
}

export interface ManagedCourseRecord {
  id: string;
  academyId: string;
  titleEn: string;
  titleAr: string;
  titleFr: string;
  descriptionEn: string;
  difficulty: SkillLevel;
  published: boolean;
  authorId: string;
}

export interface ManagedQuestionRecord {
  id: string;
  academyId: string;
  type: 'mcq' | 'true_false' | 'fill_blank' | 'cli_command';
  difficulty: SkillLevel;
  promptEn: string;
  promptAr: string;
  promptFr: string;
  correctAnswer: string;
  options: string[];
  explanationEn: string;
  published: boolean;
  authorId: string;
}

export interface EducationalResourceRecord {
  id: string;
  academyId: string;
  title: string;
  resourceType: 'cheatsheet' | 'diagram' | 'lab_guide' | 'reference';
  url: string;
  published: boolean;
  uploadedBy: string;
}
