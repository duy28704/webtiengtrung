import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type {
  AIMode,
  ExamResult,
  HSKLevel,
  LessonDraft,
  LessonPracticeScope,
  MockExamDraft,
  NavRoute,
  PracticeDraft,
  SRSCardState,
  SRSRating,
  UserProgress,
  UserSettings,
} from '../types';
import { calculateNextReview, createSRSCard, makeCardKey } from '../lib/srs';
import { getTodayKey } from '../lib/vietnamese';

const STORAGE_KEY = 'hanngu_studio_v1';

const ENV_GEMINI_KEY = (import.meta.env.VITE_GEMINI_API_KEY ?? '').trim();

const VALID_GEMINI_MODELS: UserSettings['geminiModel'][] = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.1-pro-preview',
];

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  dailyGoal: 20,
  ttsRate: 0.9,
  voiceURI: '',
  showPinyin: true,
  showVietnamese: true,
  geminiApiKey: ENV_GEMINI_KEY,
  geminiModel: 'gemini-3.5-flash',
  voiceWarningDismissed: false,
};

const DEFAULT_PROGRESS: UserProgress = {
  srsCards: {},
  completedLessons: [],
  masteredLessons: [],
  lessonWordMastery: {},
  masteredRadicals: [],
  masteredChars: [],
  writingQuizBest: {},
  offlineReadyAt: undefined,
  examHistory: [],
  practiceDraft: null,
  mockExamDrafts: {},
  lessonDraft: null,
  bookmarkedLessons: [],
  bookmarkedExams: [],
  customCardImages: {},
  streak: {
    current: 0,
    best: 0,
    lastActiveDate: '',
  },
  activityLog: {},
  settings: DEFAULT_SETTINGS,
};

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

function loadInitialProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      srsCards: parsed.srsCards && typeof parsed.srsCards === 'object' ? parsed.srsCards : {},
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      masteredLessons: Array.isArray(parsed.masteredLessons) ? parsed.masteredLessons : [],
      lessonWordMastery:
        parsed.lessonWordMastery && typeof parsed.lessonWordMastery === 'object'
          ? parsed.lessonWordMastery
          : {},
      masteredRadicals: Array.isArray(parsed.masteredRadicals) ? parsed.masteredRadicals : [],
      masteredChars: Array.isArray(parsed.masteredChars) ? parsed.masteredChars : [],
      writingQuizBest:
        parsed.writingQuizBest && typeof parsed.writingQuizBest === 'object'
          ? parsed.writingQuizBest
          : {},
      offlineReadyAt: typeof parsed.offlineReadyAt === 'string' ? parsed.offlineReadyAt : undefined,
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      practiceDraft: parsed.practiceDraft ?? null,
      mockExamDrafts:
        parsed.mockExamDrafts && typeof parsed.mockExamDrafts === 'object'
          ? parsed.mockExamDrafts
          : {},
      lessonDraft: parsed.lessonDraft ?? null,
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      bookmarkedExams: Array.isArray(parsed.bookmarkedExams) ? parsed.bookmarkedExams : [],
      customCardImages:
        parsed.customCardImages && typeof parsed.customCardImages === 'object'
          ? parsed.customCardImages
          : {},
      streak: {
        current: parsed.streak?.current ?? 0,
        best: parsed.streak?.best ?? 0,
        lastActiveDate: parsed.streak?.lastActiveDate ?? '',
      },
      activityLog: parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings ?? {}),
        geminiApiKey: (parsed.settings?.geminiApiKey ?? '').trim() || ENV_GEMINI_KEY,
        geminiModel: VALID_GEMINI_MODELS.includes(
          parsed.settings?.geminiModel as UserSettings['geminiModel']
        )
          ? (parsed.settings!.geminiModel as UserSettings['geminiModel'])
          : 'gemini-3.5-flash',
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function withActivity(prev: UserProgress, amount = 1): UserProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const prevCount = prev.activityLog[today] ?? 0;

  let currentStreak = prev.streak.current;
  if (prev.streak.lastActiveDate === today) {
    currentStreak = Math.max(1, currentStreak);
  } else if (prev.streak.lastActiveDate === yesterday) {
    currentStreak = prev.streak.current + 1;
  } else {
    currentStreak = 1;
  }
  const bestStreak = Math.max(prev.streak.best, currentStreak);

  return {
    ...prev,
    streak: {
      current: currentStreak,
      best: bestStreak,
      lastActiveDate: today,
    },
    activityLog: {
      ...prev.activityLog,
      [today]: prevCount + amount,
    },
  };
}

export interface AIPrefill {
  mode: AIMode;
  level: HSKLevel;
  prompt: string;
}

interface AppContextValue {
  progress: UserProgress;
  route: NavRoute;
  setRoute: (route: NavRoute) => void;
  selectedLevel: HSKLevel;
  setSelectedLevel: (level: HSKLevel) => void;
  selectedLessonId: string | null;
  setSelectedLessonId: (id: string | null) => void;
  writerTarget: string;
  openWriterFor: (hanzi: string) => void;
  aiPrefill: AIPrefill | null;
  clearAIPrefill: () => void;
  openAIWithPrompt: (prefill: AIPrefill) => void;
  openLessonsForLevel: (level: HSKLevel, lessonId?: string | null) => void;
  openFlashcardsForLevel: (level: HSKLevel) => void;
  openPracticeForLevel: (level: HSKLevel) => void;
  openMockExamForLevel: (level: HSKLevel, resumeSetId?: string | null) => void;
  resumeMockSetId: string | null;
  setResumeMockSetId: (setId: string | null) => void;
  openExamForLevel: (level: HSKLevel) => void;
  lessonScope: LessonPracticeScope | null;
  clearLessonScope: () => void;
  openFlashcardsForLesson: (scope: LessonPracticeScope) => void;
  openWritingForLesson: (scope: LessonPracticeScope) => void;
  openPracticeForLesson: (scope: LessonPracticeScope) => void;

  // Drafts & Bookmarks
  savePracticeDraft: (draft: PracticeDraft | null) => void;
  saveMockExamDraft: (draft: MockExamDraft) => void;
  deleteMockExamDraft: (examSetId: string) => void;
  saveLessonDraft: (draft: LessonDraft | null) => void;
  toggleBookmarkLesson: (lessonId: string) => void;
  toggleBookmarkExam: (examSetId: string) => void;
  setCustomCardImage: (cardKey: string, imageUrl: string | null) => void;

  // Progress mutations
  addOrGetCard: (input: {
    hanzi: string;
    pinyin: string;
    meaning: string;
    level: HSKLevel;
    radical?: string;
    pos?: string;
  }) => SRSCardState;
  reviewCard: (
    input: {
      hanzi: string;
      pinyin: string;
      meaning: string;
      level: HSKLevel;
      radical?: string;
      pos?: string;
    },
    rating: SRSRating
  ) => void;
  toggleMasteredWord: (input: {
    hanzi: string;
    pinyin: string;
    meaning: string;
    level: HSKLevel;
    radical?: string;
    pos?: string;
  }) => void;
  removeCard: (cardId: string) => void;
  completeLesson: (lessonId: string) => void;
  markLessonWordsApplied: (lessonId: string, hanziList: string[], totalLessonWords?: number) => void;
  markLessonMastered: (lessonId: string) => void;
  toggleMasteredRadical: (radicalId: number) => void;
  markCharMastered: (char: string) => void;
  recordWritingQuizScore: (kind: 'radical' | 'structure' | 'rules', percent: number) => void;
  setOfflineReadyAt: (iso: string) => void;
  recordActivity: (amount?: number) => void;
  recordExamResult: (result: ExamResult) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  exportProgressJSON: () => void;
  importProgressJSON: (rawJson: string) => { ok: boolean; message: string };
  resetAllProgress: () => void;
  effectiveStreak: number;
  todayActivity: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);
  const [route, setRoute] = useState<NavRoute>('dashboard');
  const [selectedLevel, setSelectedLevel] = useState<HSKLevel>(1);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [writerTarget, setWriterTarget] = useState<string>('你好');
  const [aiPrefill, setAIPrefill] = useState<AIPrefill | null>(null);
  const [resumeMockSetId, setResumeMockSetId] = useState<string | null>(null);
  const [lessonScope, setLessonScope] = useState<LessonPracticeScope | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage full or unavailable
    }
  }, [progress]);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', progress.settings.theme === 'dark' ? '#141413' : '#C83E2B');
    }
  }, [progress.settings.theme]);

  const addOrGetCard = useCallback(
    (input: {
      hanzi: string;
      pinyin: string;
      meaning: string;
      level: HSKLevel;
      radical?: string;
      pos?: string;
    }): SRSCardState => {
      const key = makeCardKey(input.level, input.hanzi);
      const existing = progress.srsCards[key];
      if (existing) return existing;
      const newCard = createSRSCard({ ...input, id: key });
      setProgress((prev) => ({
        ...prev,
        srsCards: { ...prev.srsCards, [key]: newCard },
      }));
      return newCard;
    },
    [progress.srsCards]
  );

  const reviewCard = useCallback(
    (
      input: {
        hanzi: string;
        pinyin: string;
        meaning: string;
        level: HSKLevel;
        radical?: string;
        pos?: string;
      },
      rating: SRSRating
    ) => {
      const key = makeCardKey(input.level, input.hanzi);
      setProgress((prev) => {
        const current = prev.srsCards[key] ?? createSRSCard({ ...input, id: key });
        const updated = calculateNextReview(current, rating);
        return withActivity(
          {
            ...prev,
            srsCards: { ...prev.srsCards, [key]: updated },
          },
          1
        );
      });
    },
    []
  );

  const toggleMasteredWord = useCallback(
    (input: {
      hanzi: string;
      pinyin: string;
      meaning: string;
      level: HSKLevel;
      radical?: string;
      pos?: string;
    }) => {
      const key = makeCardKey(input.level, input.hanzi);
      setProgress((prev) => {
        const existing = prev.srsCards[key];
        const isMastered = existing && existing.repetitions >= 2 && existing.interval >= 6;
        if (isMastered) {
          const resetCard: SRSCardState = {
            ...existing,
            repetitions: 0,
            interval: 0,
            nextReview: Date.now(),
          };
          return {
            ...prev,
            srsCards: { ...prev.srsCards, [key]: resetCard },
          };
        }
        const mastered: SRSCardState = {
          ...(existing ?? createSRSCard({ ...input, id: key })),
          repetitions: 3,
          interval: 21,
          easeFactor: 2.6,
          lastReview: Date.now(),
          nextReview: Date.now() + 21 * 24 * 60 * 60 * 1000,
        };
        return withActivity(
          {
            ...prev,
            srsCards: { ...prev.srsCards, [key]: mastered },
          },
          1
        );
      });
    },
    []
  );

  const removeCard = useCallback((cardId: string) => {
    setProgress((prev) => {
      const next = { ...prev.srsCards };
      delete next[cardId];
      return { ...prev, srsCards: next };
    });
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const already = prev.completedLessons.includes(lessonId);
      const nextLessons = already ? prev.completedLessons : [...prev.completedLessons, lessonId];
      return withActivity({ ...prev, completedLessons: nextLessons }, already ? 1 : 5);
    });
  }, []);

  const markLessonMastered = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const nextCompleted = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      const nextMastered = prev.masteredLessons.includes(lessonId)
        ? prev.masteredLessons
        : [...prev.masteredLessons, lessonId];
      return withActivity(
        { ...prev, completedLessons: nextCompleted, masteredLessons: nextMastered },
        prev.masteredLessons.includes(lessonId) ? 1 : 6
      );
    });
  }, []);

  const markLessonWordsApplied = useCallback(
    (lessonId: string, hanziList: string[], totalLessonWords?: number) => {
      if (hanziList.length === 0) return;
      setProgress((prev) => {
        const current = new Set(prev.lessonWordMastery[lessonId] ?? []);
        let added = 0;
        for (const h of hanziList) {
          const clean = h.trim();
          if (clean && !current.has(clean)) {
            current.add(clean);
            added += 1;
          }
        }
        const nextList = Array.from(current);
        const nextMastery = { ...prev.lessonWordMastery, [lessonId]: nextList };
        const reachedThreshold =
          totalLessonWords && totalLessonWords > 0 && nextList.length / totalLessonWords >= 0.8;
        const nextCompleted =
          reachedThreshold && !prev.completedLessons.includes(lessonId)
            ? [...prev.completedLessons, lessonId]
            : prev.completedLessons;
        const nextMastered =
          reachedThreshold && !prev.masteredLessons.includes(lessonId)
            ? [...prev.masteredLessons, lessonId]
            : prev.masteredLessons;
        if (added === 0 && nextCompleted === prev.completedLessons && nextMastered === prev.masteredLessons) {
          return prev;
        }
        return withActivity(
          {
            ...prev,
            lessonWordMastery: nextMastery,
            completedLessons: nextCompleted,
            masteredLessons: nextMastered,
          },
          Math.min(5, Math.max(1, added))
        );
      });
    },
    []
  );

  const toggleMasteredRadical = useCallback((radicalId: number) => {
    setProgress((prev) => {
      const exists = prev.masteredRadicals.includes(radicalId);
      const next = exists
        ? prev.masteredRadicals.filter((id) => id !== radicalId)
        : [...prev.masteredRadicals, radicalId];
      return exists
        ? { ...prev, masteredRadicals: next }
        : withActivity({ ...prev, masteredRadicals: next }, 1);
    });
  }, []);

  const markCharMastered = useCallback((char: string) => {
    const clean = char.trim();
    if (!clean) return;
    setProgress((prev) => {
      if (prev.masteredChars.includes(clean)) return prev;
      return withActivity({ ...prev, masteredChars: [...prev.masteredChars, clean] }, 1);
    });
  }, []);

  const recordWritingQuizScore = useCallback(
    (kind: 'radical' | 'structure' | 'rules', percent: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(percent)));
      setProgress((prev) => {
        const bestPrev = prev.writingQuizBest[kind] ?? 0;
        return withActivity(
          {
            ...prev,
            writingQuizBest: {
              ...prev.writingQuizBest,
              [kind]: Math.max(bestPrev, clamped),
            },
          },
          3
        );
      });
    },
    []
  );

  const setOfflineReadyAt = useCallback((iso: string) => {
    setProgress((prev) => ({ ...prev, offlineReadyAt: iso }));
  }, []);

  const recordActivity = useCallback((amount = 1) => {
    setProgress((prev) => withActivity(prev, amount));
  }, []);

  const recordExamResult = useCallback((result: ExamResult) => {
    setProgress((prev) =>
      withActivity(
        {
          ...prev,
          examHistory: [result, ...prev.examHistory].slice(0, 50),
        },
        Math.max(3, Math.round(result.total / 3))
      )
    );
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const exportProgressJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `han-ngu-studio-backup-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgressJSON = useCallback((rawJson: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserProgress>;
      if (!parsed || typeof parsed !== 'object' || !parsed.settings || !parsed.srsCards) {
        return { ok: false, message: 'Tệp JSON không đúng định dạng sao lưu của Hán Ngữ Studio.' };
      }
      setProgress({
        srsCards: parsed.srsCards,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        masteredLessons: Array.isArray(parsed.masteredLessons) ? parsed.masteredLessons : [],
        lessonWordMastery:
          parsed.lessonWordMastery && typeof parsed.lessonWordMastery === 'object'
            ? parsed.lessonWordMastery
            : {},
        masteredRadicals: Array.isArray(parsed.masteredRadicals) ? parsed.masteredRadicals : [],
        masteredChars: Array.isArray(parsed.masteredChars) ? parsed.masteredChars : [],
        writingQuizBest:
          parsed.writingQuizBest && typeof parsed.writingQuizBest === 'object'
            ? parsed.writingQuizBest
            : {},
        offlineReadyAt: typeof parsed.offlineReadyAt === 'string' ? parsed.offlineReadyAt : undefined,
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        practiceDraft: parsed.practiceDraft ?? null,
        mockExamDrafts:
          parsed.mockExamDrafts && typeof parsed.mockExamDrafts === 'object'
            ? parsed.mockExamDrafts
            : {},
        lessonDraft: parsed.lessonDraft ?? null,
        bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
        bookmarkedExams: Array.isArray(parsed.bookmarkedExams) ? parsed.bookmarkedExams : [],
        customCardImages:
          parsed.customCardImages && typeof parsed.customCardImages === 'object'
            ? parsed.customCardImages
            : {},
        streak: {
          current: parsed.streak?.current ?? 0,
          best: parsed.streak?.best ?? 0,
          lastActiveDate: parsed.streak?.lastActiveDate ?? '',
        },
        activityLog: parsed.activityLog ?? {},
        settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
      });
      return { ok: true, message: 'Đã khôi phục toàn bộ tiến độ học thành công!' };
    } catch {
      return { ok: false, message: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại tệp.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      settings: prev.settings,
    }));
  }, []);

  const openWriterFor = useCallback((hanzi: string) => {
    if (hanzi.trim()) setWriterTarget(hanzi.trim());
    setRoute('writing');
  }, []);

  const openAIWithPrompt = useCallback((prefill: AIPrefill) => {
    setAIPrefill(prefill);
    setRoute('ai');
  }, []);

  const clearAIPrefill = useCallback(() => setAIPrefill(null), []);

  const openLessonsForLevel = useCallback((level: HSKLevel, lessonId: string | null = null) => {
    setSelectedLevel(level);
    setSelectedLessonId(lessonId);
    setRoute('lessons');
  }, []);

  const openFlashcardsForLevel = useCallback((level: HSKLevel) => {
    setLessonScope(null);
    setSelectedLevel(level);
    setRoute('flashcards');
  }, []);

  const openPracticeForLevel = useCallback((level: HSKLevel) => {
    setLessonScope(null);
    setSelectedLevel(level);
    setRoute('practice');
  }, []);

  const clearLessonScope = useCallback(() => setLessonScope(null), []);

  const openFlashcardsForLesson = useCallback((scope: LessonPracticeScope) => {
    setLessonScope(scope);
    setSelectedLevel(scope.level);
    setRoute('flashcards');
  }, []);

  const openWritingForLesson = useCallback((scope: LessonPracticeScope) => {
    setLessonScope(scope);
    setSelectedLevel(scope.level);
    if (scope.words[0]?.hanzi) setWriterTarget(scope.words[0].hanzi);
    setRoute('writing');
  }, []);

  const openPracticeForLesson = useCallback((scope: LessonPracticeScope) => {
    setLessonScope(scope);
    setSelectedLevel(scope.level);
    setRoute('practice');
  }, []);

  const openMockExamForLevel = useCallback((level: HSKLevel, resumeSetId: string | null = null) => {
    setSelectedLevel(level);
    setResumeMockSetId(resumeSetId);
    setRoute('mock_exam');
  }, []);

  const openExamForLevel = useCallback(
    (level: HSKLevel) => {
      openMockExamForLevel(level, null);
    },
    [openMockExamForLevel]
  );

  const savePracticeDraft = useCallback((draft: PracticeDraft | null) => {
    setProgress((prev) => ({ ...prev, practiceDraft: draft }));
  }, []);

  const saveMockExamDraft = useCallback((draft: MockExamDraft) => {
    setProgress((prev) => ({
      ...prev,
      mockExamDrafts: { ...prev.mockExamDrafts, [draft.examSetId]: draft },
    }));
  }, []);

  const deleteMockExamDraft = useCallback((examSetId: string) => {
    setProgress((prev) => {
      const next = { ...prev.mockExamDrafts };
      delete next[examSetId];
      return { ...prev, mockExamDrafts: next };
    });
  }, []);

  const saveLessonDraft = useCallback((draft: LessonDraft | null) => {
    setProgress((prev) => ({ ...prev, lessonDraft: draft }));
  }, []);

  const toggleBookmarkLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [lessonId, ...prev.bookmarkedLessons],
      };
    });
  }, []);

  const toggleBookmarkExam = useCallback((examSetId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedExams.includes(examSetId);
      return {
        ...prev,
        bookmarkedExams: exists
          ? prev.bookmarkedExams.filter((id) => id !== examSetId)
          : [examSetId, ...prev.bookmarkedExams],
      };
    });
  }, []);

  const setCustomCardImage = useCallback((cardKey: string, imageUrl: string | null) => {
    setProgress((prev) => {
      const next = { ...prev.customCardImages };
      if (!imageUrl || !imageUrl.trim()) {
        delete next[cardKey];
      } else {
        next[cardKey] = imageUrl.trim();
      }
      return { ...prev, customCardImages: next };
    });
  }, []);

  const todayKey = getTodayKey();
  const yesterdayKey = getYesterdayKey();
  const effectiveStreak =
    progress.streak.lastActiveDate === todayKey || progress.streak.lastActiveDate === yesterdayKey
      ? progress.streak.current
      : 0;
  const todayActivity = progress.activityLog[todayKey] ?? 0;

  const value = useMemo<AppContextValue>(
    () => ({
      progress,
      route,
      setRoute,
      selectedLevel,
      setSelectedLevel,
      selectedLessonId,
      setSelectedLessonId,
      writerTarget,
      openWriterFor,
      aiPrefill,
      clearAIPrefill,
      openAIWithPrompt,
      openLessonsForLevel,
      openFlashcardsForLevel,
      openPracticeForLevel,
      openMockExamForLevel,
      resumeMockSetId,
      setResumeMockSetId,
      openExamForLevel,
      lessonScope,
      clearLessonScope,
      openFlashcardsForLesson,
      openWritingForLesson,
      openPracticeForLesson,
      savePracticeDraft,
      saveMockExamDraft,
      deleteMockExamDraft,
      saveLessonDraft,
      toggleBookmarkLesson,
      toggleBookmarkExam,
      setCustomCardImage,
      addOrGetCard,
      reviewCard,
      toggleMasteredWord,
      removeCard,
      completeLesson,
      markLessonWordsApplied,
      markLessonMastered,
      toggleMasteredRadical,
      markCharMastered,
      recordWritingQuizScore,
      setOfflineReadyAt,
      recordActivity,
      recordExamResult,
      updateSettings,
      exportProgressJSON,
      importProgressJSON,
      resetAllProgress,
      effectiveStreak,
      todayActivity,
    }),
    [
      progress,
      route,
      selectedLevel,
      selectedLessonId,
      writerTarget,
      openWriterFor,
      aiPrefill,
      clearAIPrefill,
      openAIWithPrompt,
      openLessonsForLevel,
      openFlashcardsForLevel,
      openPracticeForLevel,
      openMockExamForLevel,
      resumeMockSetId,
      openExamForLevel,
      lessonScope,
      clearLessonScope,
      openFlashcardsForLesson,
      openWritingForLesson,
      openPracticeForLesson,
      savePracticeDraft,
      saveMockExamDraft,
      deleteMockExamDraft,
      saveLessonDraft,
      toggleBookmarkLesson,
      toggleBookmarkExam,
      setCustomCardImage,
      addOrGetCard,
      reviewCard,
      toggleMasteredWord,
      removeCard,
      completeLesson,
      markLessonWordsApplied,
      markLessonMastered,
      toggleMasteredRadical,
      markCharMastered,
      recordWritingQuizScore,
      setOfflineReadyAt,
      recordActivity,
      recordExamResult,
      updateSettings,
      exportProgressJSON,
      importProgressJSON,
      resetAllProgress,
      effectiveStreak,
      todayActivity,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppProvider');
  return ctx;
}
