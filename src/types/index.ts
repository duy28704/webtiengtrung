export type HSKLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type NavRoute =
  | 'dashboard'
  | 'lessons'
  | 'flashcards'
  | 'writing'
  | 'pinyin'
  | 'speaking'
  | 'practice'
  | 'mock_exam'
  | 'dictionary'
  | 'ai'
  | 'settings';

export interface VocabWord {
  id: string;
  hanzi: string;
  pinyin: string;
  pinyinPlain: string;
  meaning: string;
  pos: string;
  radical: string;
  level: HSKLevel;
  freq: number;
}

export interface VocabIndex {
  total: number;
  levels: Record<string, number>;
  generatedAt: string;
  sources: string[];
}

export interface VocabCollocation {
  zh: string;
  pinyin: string;
  vi: string;
}

export interface LessonVocabItem {
  id?: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  pos?: string;
  radical?: string;
  isCore?: boolean;
  groupLabel?: string;
  collocations?: VocabCollocation[];
  exampleZh?: string;
  examplePinyin?: string;
  exampleVi?: string;
}

export interface GrammarExample {
  zh: string;
  pinyin: string;
  vi: string;
}

export interface GrammarPoint {
  pattern: string;
  title: string;
  explanation: string;
  examples: GrammarExample[];
  commonMistake?: string;
}

export interface DialogueLine {
  speaker: string;
  zh: string;
  pinyin: string;
  vi: string;
  scene?: string;
}

export interface PhoneticExample {
  zh: string;
  pinyin: string;
  vi?: string;
}

export interface PhoneticPoint {
  title: string;
  explanation: string;
  examples: PhoneticExample[];
}

export interface HanziRadicalNote {
  radical: string;
  name: string;
  meaning: string;
  examples: { zh: string; pinyin: string; vi: string }[];
}

export interface HanziLessonNote {
  strokes?: { symbol: string; name: string; example: string }[];
  singleChars?: { char: string; pinyin: string; meaning: string }[];
  strokeOrderRule?: { title: string; rule: string; examples: string[] };
  structureRule?: { title: string; desc: string; examples: string[] };
  radicals?: HanziRadicalNote[];
}

export interface CultureNote {
  title: string;
  titleZh: string;
  content: string;
  tips: string[];
}

export interface LessonReadingQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface LessonReadingPassage {
  title: string;
  zh: string;
  pinyin: string;
  vi: string;
  questions?: LessonReadingQuestion[];
}

export interface LessonChapterMeta {
  chapter: number;
  title: string;
  subtitle: string;
}

export interface LessonCatalogItem {
  id: string;
  level: HSKLevel;
  unit: number;
  chapter: number;
  chapterTitle: string;
  title: string;
  titleZh: string;
  titlePinyin: string;
  description: string;
  coreCount: number;
  extendedCount: number;
  hasCulture: boolean;
  hasPhonetics: boolean;
}

export interface LessonPracticeScope {
  lessonId: string;
  level: HSKLevel;
  unit: number;
  title: string;
  words: VocabWord[];
}

export type LessonStepTab = 'vocab' | 'grammar' | 'dialogue' | 'expand' | 'practice' | 'summary';

export interface WordComparisonItem {
  words: [string, string];
  pinyins: [string, string];
  difference: string;
  examples: [
    { zh: string; pinyin: string; vi: string },
    { zh: string; pinyin: string; vi: string },
  ];
}

export interface LessonQuizItem {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  level: HSKLevel;
  unit: number;
  chapter?: number;
  chapterTitle?: string;
  title: string;
  titleZh: string;
  titlePinyin: string;
  description: string;
  vocabulary: LessonVocabItem[];
  extendedVocabulary?: LessonVocabItem[];
  grammar: GrammarPoint[];
  dialogue: DialogueLine[];
  quiz: LessonQuizItem[];
  exercises?: ExamQuestion[];
  phonetics?: PhoneticPoint[];
  hanziNotes?: HanziLessonNote;
  cultureNote?: CultureNote;
  readingPassage?: LessonReadingPassage;
  wordComparisons?: WordComparisonItem[];
}

export type SRSRating = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export interface SRSCardState {
  id: string; // `${level}:${hanzi}` or VocabWord.id
  hanzi: string;
  pinyin: string;
  meaning: string;
  level: HSKLevel;
  radical?: string;
  pos?: string;
  repetitions: number;
  interval: number; // days
  easeFactor: number;
  nextReview: number; // epoch ms
  lastReview?: number;
}

export type ExerciseCategory =
  | 'mcq'
  | 'word_bank'
  | 'fill'
  | 'order'
  | 'matching'
  | 'passage_cloze'
  | 'reading_comp'
  | 'listening'
  | 'pinyin_write'
  | 'essay';

export interface AIEssayFeedback {
  score50: number;
  strengths: string;
  errors: string;
  improvedSample: string;
}

export type HSKSectionKey = 'listening' | 'reading' | 'writing';

export interface HSKSectionScores {
  listening: number;
  reading: number;
  writing?: number;
}

export type MCQVariant = 'zh2vi' | 'vi2zh' | 'pinyin' | 'true_false';

export interface WordBankOption {
  key: string;
  word: string;
  pinyin: string;
}

export interface WordBankBlankItem {
  id: string;
  sentence: string;
  pinyin: string;
  vi: string;
  answer: string;
  explanation: string;
}

export interface PassageAnswerItem {
  answer: string;
  explanation: string;
}

export interface ReadingSubQuestion {
  id: string;
  question: string;
  questionPinyin?: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  leftPinyin?: string;
  right: string;
}

export interface ExamQuestion {
  id: string;
  category: ExerciseCategory;
  level: HSKLevel;
  prompt: string;
  section?: HSKSectionKey;
  sectionPartLabel?: string;
  startNumber?: number;
  endNumber?: number;
  targetPinyin?: string; // for pinyin_write (always shown even in mock exam)
  // Essay (HSK 5-6)
  essayType?: 'keywords' | 'topic' | 'summary';
  requiredWords?: string[];
  sourcePassageZh?: string;
  minChars?: number;
  targetChars?: number;
  sampleEssay?: string;
  mcqVariant?: MCQVariant;
  audioText?: string;
  transcript?: string;
  subText?: string;
  claimText?: string;
  options?: string[];
  answer: string;
  words?: string[]; // for sentence-order
  pinyin?: string;
  vi?: string;
  explanation: string;
  // Word Bank Cloze
  wordBank?: WordBankOption[];
  bankItems?: WordBankBlankItem[];
  // Passage Cloze
  passageTitle?: string;
  passageSegments?: string[];
  passagePinyin?: string;
  passageVi?: string;
  passageAnswers?: PassageAnswerItem[];
  // Reading Comprehension
  passageZh?: string;
  subQuestions?: ReadingSubQuestion[];
  // Matching
  matchingMode?: 'vocab' | 'qa';
  pairs?: MatchingPair[];
  shuffledRight?: string[];
}

export interface QuestionAnswerState {
  single?: string;
  blanks?: Record<number, string>;
  matches?: Record<string, string>;
}

export interface ExamResult {
  id: string;
  level: HSKLevel;
  mode: 'practice' | 'mock';
  total: number;
  correct: number;
  scorePercent: number;
  durationSec: number;
  date: string; // ISO
  examSetId?: string;
  examTitle?: string;
  hskScore?: number;
  hskMaxScore?: 200 | 300;
  passed?: boolean;
  sectionScores?: HSKSectionScores;
}

export interface PracticeDraft {
  id: string;
  level: HSKLevel;
  categories: ExerciseCategory[];
  questions: ExamQuestion[];
  answers: Record<string, QuestionAnswerState>;
  checkedMap: Record<string, boolean>;
  flaggedIds: string[];
  currentIdx: number;
  showPinyin: boolean;
  updatedAt: number;
}

export interface MockExamDraft {
  examSetId: string;
  examTitle: string;
  level: HSKLevel;
  maxScore: 200 | 300;
  passScore: 120 | 180;
  totalDurationSec: number;
  secondsLeft: number;
  limitListening: boolean;
  playCounts: Record<string, number>;
  questions: ExamQuestion[];
  answers: Record<string, QuestionAnswerState>;
  flaggedIds: string[];
  currentIdx: number;
  updatedAt: number;
}

export interface LessonDraft {
  lessonId: string;
  level: HSKLevel;
  tab: LessonStepTab | 'phonetics' | 'compare' | 'quiz';
  quizAnswers: Record<number, number>;
  updatedAt: number;
}

export interface SpeakingPrompt {
  id: string;
  level: HSKLevel;
  zh: string;
  pinyin: string;
  vi: string;
  category: string;
  tip: string;
}

export type AIMode = 'roleplay' | 'correct' | 'explain';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  dailyGoal: number;
  ttsRate: number;
  voiceURI: string;
  showPinyin: boolean;
  showVietnamese: boolean;
  geminiApiKey: string;
  geminiModel:
    | 'gemini-3.5-flash'
    | 'gemini-3.5-flash-lite'
    | 'gemini-3.1-flash-lite'
    | 'gemini-3.1-pro-preview';
  voiceWarningDismissed: boolean;
}

export type HanziStructureCode =
  | 'single'
  | 'lr'
  | 'tb'
  | 'lmr'
  | 'tmb'
  | 'full'
  | 'sur_t'
  | 'sur_b'
  | 'sur_l'
  | 'sur_tl'
  | 'sur_tr'
  | 'sur_bl'
  | 'ov';

export type HanziFormationCode = 'p' | 's' | 'i' | 'f';

export type RadicalCategory =
  | 'human'
  | 'body'
  | 'nature'
  | 'animals_plants'
  | 'action'
  | 'objects_home'
  | 'mind_speech'
  | 'number_abstract';

export interface RadicalEntry {
  id: number;
  glyph: string;
  variants: string[];
  nameVi: string;
  pinyin: string;
  strokes: number;
  category: RadicalCategory;
  meaningVi: string;
  position: string;
  isCore: boolean;
  practiceChar: string;
}

export interface HanziCharEntry {
  s: HanziStructureCode;
  d: string;
  c: string[];
  r: string;
  k: number;
  p: string;
  v: string;
  t?: HanziFormationCode;
  sem?: string;
  pho?: string;
  rl: string[];
  m?: string;
  lv?: HSKLevel;
}

export interface HanziComponentGloss {
  v: string;
  p?: string;
  rId?: number;
}

export interface HanziStructureDataset {
  generatedAt: string;
  totalChars: number;
  chars: Record<string, HanziCharEntry>;
  components: Record<string, HanziComponentGloss>;
}

export interface WritingQuizBest {
  radical?: number;
  structure?: number;
  rules?: number;
}

export interface UserProgress {
  srsCards: Record<string, SRSCardState>;
  completedLessons: string[];
  masteredLessons: string[];
  lessonWordMastery: Record<string, string[]>;
  masteredRadicals: number[];
  masteredChars: string[];
  writingQuizBest: WritingQuizBest;
  offlineReadyAt?: string;
  examHistory: ExamResult[];
  practiceDraft: PracticeDraft | null;
  mockExamDrafts: Record<string, MockExamDraft>;
  lessonDraft: LessonDraft | null;
  bookmarkedLessons: string[];
  bookmarkedExams: string[];
  customCardImages: Record<string, string>;
  streak: {
    current: number;
    best: number;
    lastActiveDate: string; // YYYY-MM-DD
  };
  activityLog: Record<string, number>; // YYYY-MM-DD -> actions count
  settings: UserSettings;
}
