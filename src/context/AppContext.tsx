import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  ensureUserProfile,
  loadPublishedCatalog,
  loadUserLearningData,
  recordQuizAttempt,
  saveLessonNote,
  deleteLessonNote,
  saveLessonProgress,
  signOutUser,
  updateUserProfileFields,
} from '../lib/firebase';
import { TRANSLATIONS } from '../lib/i18n';
import type {
  AchievementRecord,
  AppRoute,
  EducationalResourceRecord,
  Language,
  LessonNoteRecord,
  LessonProgressRecord,
  ManagedCourseRecord,
  ManagedQuestionRecord,
  QuizAttemptRecord,
  SkillLevel,
  ThemeConfig,
  UserProfile,
} from '../types';

const DEFAULT_THEME: ThemeConfig = {
  mode: 'dark',
  primaryColor: '#0f4c81',
  secondaryColor: '#0891b2',
  accentColor: '#2563eb',
  backgroundPreset: 'default',
  density: 'comfortable',
  fontScale: 'md',
};

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof TRANSLATIONS)['en'];
  theme: ThemeConfig;
  setTheme: React.Dispatch<React.SetStateAction<ThemeConfig>>;
  resetTheme: () => void;
  route: AppRoute;
  setRoute: (r: AppRoute) => void;
  activeLessonId: string;
  openLesson: (lessonId: string) => void;
  activeCliLabId: string;
  openCliLab: (labId: string) => void;
  activeQuizAcademyId: string;
  openQuizForAcademy: (academyId: string) => void;
  aiContextPrompt: string;
  askAiTutor: (prompt: string) => void;
  clearAiContextPrompt: () => void;
  // Auth & User Data
  firebaseUser: User | null;
  authReady: boolean;
  userProfile: UserProfile | null;
  skillLevel: SkillLevel;
  setSkillLevel: (lvl: SkillLevel) => void;
  signOut: () => Promise<void>;
  showAuthModal: boolean;
  setShowAuthModal: (open: boolean) => void;
  showThemeModal: boolean;
  setShowThemeModal: (open: boolean) => void;
  // Learning State
  progressMap: Record<string, LessonProgressRecord>;
  notes: LessonNoteRecord[];
  attempts: QuizAttemptRecord[];
  achievements: AchievementRecord[];
  saveProgress: (record: Omit<LessonProgressRecord, 'userId' | 'updatedAt'>) => Promise<void>;
  addOrUpdateNote: (lessonId: string, content: string, noteId?: string) => Promise<void>;
  removeNote: (noteId: string) => Promise<void>;
  submitQuizAttempt: (attempt: Omit<QuizAttemptRecord, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  // Published CMS Catalog
  cmsCourses: ManagedCourseRecord[];
  cmsQuestions: ManagedQuestionRecord[];
  cmsResources: EducationalResourceRecord[];
  refreshCatalog: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);
  const [route, setRoute] = useState<AppRoute>('home');
  const [activeLessonId, setActiveLessonId] = useState<string>('fund-osi-tcpip');
  const [activeCliLabId, setActiveCliLabId] = useState<string>('cli-router-basics');
  const [activeQuizAcademyId, setActiveQuizAcademyId] = useState<string>('all');
  const [aiContextPrompt, setAiContextPrompt] = useState<string>('');

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [guestSkillLevel, setGuestSkillLevel] = useState<SkillLevel>('beginner');

  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showThemeModal, setShowThemeModal] = useState<boolean>(false);

  const [progressMap, setProgressMap] = useState<Record<string, LessonProgressRecord>>({});
  const [notes, setNotes] = useState<LessonNoteRecord[]>([]);
  const [attempts, setAttempts] = useState<QuizAttemptRecord[]>([]);
  const [achievements, setAchievements] = useState<AchievementRecord[]>([]);

  const [cmsCourses, setCmsCourses] = useState<ManagedCourseRecord[]>([]);
  const [cmsQuestions, setCmsQuestions] = useState<ManagedQuestionRecord[]>([]);
  const [cmsResources, setCmsResources] = useState<EducationalResourceRecord[]>([]);

  // Apply Language & RTL/LTR dynamically without losing progress
  useEffect(() => {
    const dir = TRANSLATIONS[language].dir;
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language]);

  // Apply CSS Theme Variables dynamically
  useEffect(() => {
    const root = document.documentElement;
    if (theme.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.style.setProperty('--nm-primary', theme.primaryColor);
    root.style.setProperty('--nm-secondary', theme.secondaryColor);
    root.style.setProperty('--nm-accent', theme.accentColor);

    const bgPresets: Record<ThemeConfig['backgroundPreset'], { light: string; dark: string; surfaceDark: string }> = {
      default: { light: '#f8fafc', dark: '#070d19', surfaceDark: '#0f172a' },
      slate: { light: '#f1f5f9', dark: '#0b1120', surfaceDark: '#131c31' },
      midnight: { light: '#eef2ff', dark: '#040711', surfaceDark: '#0b1224' },
      arctic: { light: '#ffffff', dark: '#0a1420', surfaceDark: '#111f30' },
    };

    const preset = bgPresets[theme.backgroundPreset];
    if (theme.mode === 'dark') {
      root.style.setProperty('--nm-bg', preset.dark);
      root.style.setProperty('--nm-surface', preset.surfaceDark);
    } else {
      root.style.setProperty('--nm-bg', preset.light);
      root.style.setProperty('--nm-surface', '#ffffff');
    }

    const densityMap = {
      compact: { pad: '0.875rem', gap: '0.875rem' },
      comfortable: { pad: '1.25rem', gap: '1.25rem' },
      spacious: { pad: '1.75rem', gap: '1.5rem' },
    }[theme.density];
    root.style.setProperty('--nm-density-pad', densityMap.pad);
    root.style.setProperty('--nm-density-gap', densityMap.gap);

    const scaleMap = { sm: '0.92', md: '1', lg: '1.08' }[theme.fontScale];
    root.style.setProperty('--nm-font-scale', scaleMap);
  }, [theme]);

  const refreshCatalog = useCallback(async () => {
    try {
      const cat = await loadPublishedCatalog();
      setCmsCourses(cat.courses);
      setCmsQuestions(cat.questions);
      setCmsResources(cat.resources);
    } catch {
      // Catalog falls back to built-in curriculum cleanly if offline
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const profile = await ensureUserProfile(user, {
            language,
            themeMode: theme.mode,
          });
          setUserProfile(profile);
          if (user.emailVerified) {
            const learning = await loadUserLearningData(user.uid);
            setProgressMap(learning.progress);
            setNotes(learning.notes);
            setAttempts(learning.attempts);
            setAchievements(learning.achievements);
          }
        } catch (err) {
          console.error('Auth hydration error:', err);
        }
      } else {
        setUserProfile(null);
        setProgressMap({});
        setNotes([]);
        setAttempts([]);
        setAchievements([]);
      }
      setAuthReady(true);
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      if (firebaseUser?.emailVerified) {
        void updateUserProfileFields(firebaseUser.uid, { preferredLanguage: lang }).catch(() => {});
      }
    },
    [firebaseUser]
  );

  const skillLevel: SkillLevel = userProfile?.skillLevel || guestSkillLevel;

  const setSkillLevel = useCallback(
    (lvl: SkillLevel) => {
      setGuestSkillLevel(lvl);
      if (userProfile) {
        setUserProfile({ ...userProfile, skillLevel: lvl });
      }
      if (firebaseUser?.emailVerified) {
        void updateUserProfileFields(firebaseUser.uid, { skillLevel: lvl }).catch(() => {});
      }
    },
    [firebaseUser, userProfile]
  );

  const openLesson = useCallback((lessonId: string) => {
    setActiveLessonId(lessonId);
    setRoute('lesson');
  }, []);

  const openCliLab = useCallback((labId: string) => {
    setActiveCliLabId(labId);
    setRoute('cli');
  }, []);

  const openQuizForAcademy = useCallback((academyId: string) => {
    setActiveQuizAcademyId(academyId);
    setRoute('quizzes');
  }, []);

  const askAiTutor = useCallback((prompt: string) => {
    setAiContextPrompt(prompt);
    setRoute('tutor');
  }, []);

  const clearAiContextPrompt = useCallback(() => {
    setAiContextPrompt('');
  }, []);

  const saveProgress = useCallback(
    async (record: Omit<LessonProgressRecord, 'userId' | 'updatedAt'>) => {
      const uid = firebaseUser?.uid || 'guest';
      const prev = progressMap[record.lessonId];
      const wasCompleted = prev?.status === 'completed';

      const optimistic: LessonProgressRecord = {
        ...record,
        userId: uid,
      };
      setProgressMap((m) => ({ ...m, [record.lessonId]: optimistic }));

      if (firebaseUser?.emailVerified) {
        await saveLessonProgress(firebaseUser.uid, record, wasCompleted);
        if (record.status === 'completed' && !wasCompleted && userProfile) {
          setUserProfile((p) =>
            p
              ? {
                  ...p,
                  completedLessonsCount: p.completedLessonsCount + 1,
                  totalPoints: p.totalPoints + 50,
                  studyMinutes: p.studyMinutes + 15,
                }
              : p
          );
        }
      }
    },
    [firebaseUser, progressMap, userProfile]
  );

  const addOrUpdateNote = useCallback(
    async (lessonId: string, content: string, noteId?: string) => {
      const uid = firebaseUser?.uid || 'guest';
      if (firebaseUser?.emailVerified) {
        const savedId = await saveLessonNote(firebaseUser.uid, lessonId, content, noteId);
        const finalId = savedId || noteId || `note_${Date.now()}`;
        setNotes((prev) => {
          const exists = prev.some((n) => n.id === finalId);
          if (exists) {
            return prev.map((n) => (n.id === finalId ? { ...n, content } : n));
          }
          return [{ id: finalId, userId: uid, lessonId, content }, ...prev];
        });
      } else {
        const localId = noteId || `local_${Date.now()}`;
        setNotes((prev) => {
          const exists = prev.some((n) => n.id === localId);
          if (exists) {
            return prev.map((n) => (n.id === localId ? { ...n, content } : n));
          }
          return [{ id: localId, userId: uid, lessonId, content }, ...prev];
        });
      }
    },
    [firebaseUser]
  );

  const removeNote = useCallback(
    async (noteId: string) => {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      if (firebaseUser?.emailVerified && !noteId.startsWith('local_')) {
        await deleteLessonNote(firebaseUser.uid, noteId);
      }
    },
    [firebaseUser]
  );

  const submitQuizAttempt = useCallback(
    async (attempt: Omit<QuizAttemptRecord, 'id' | 'userId' | 'createdAt'>) => {
      const uid = firebaseUser?.uid || 'guest';
      const localRecord: QuizAttemptRecord = {
        id: `attempt_${Date.now()}`,
        userId: uid,
        ...attempt,
      };
      setAttempts((prev) => [localRecord, ...prev]);

      if (firebaseUser?.emailVerified) {
        const realId = await recordQuizAttempt(firebaseUser.uid, attempt);
        setAttempts((prev) =>
          prev.map((a) => (a.id === localRecord.id ? { ...a, id: realId } : a))
        );
        if (userProfile) {
          setUserProfile((p) =>
            p
              ? {
                  ...p,
                  quizzesCompletedCount: p.quizzesCompletedCount + 1,
                  totalPoints: p.totalPoints + attempt.score,
                  studyMinutes: p.studyMinutes + Math.max(1, Math.round(attempt.durationSeconds / 60)),
                }
              : p
          );
        }
        if (attempt.percentage >= 80) {
          const certId = `cert_${attempt.academyId}`;
          setAchievements((prev) =>
            prev.some((a) => a.badgeId === certId)
              ? prev
              : [
                  ...prev,
                  {
                    userId: uid,
                    badgeId: certId,
                    title: `Academy ${attempt.academyId.toUpperCase()} Mastery`,
                    category: 'certificate',
                  },
                ]
          );
        }
      }
    },
    [firebaseUser, userProfile]
  );

  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME);
  }, []);

  const signOut = useCallback(async () => {
    await signOutUser();
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        theme,
        setTheme,
        resetTheme,
        route,
        setRoute,
        activeLessonId,
        openLesson,
        activeCliLabId,
        openCliLab,
        activeQuizAcademyId,
        openQuizForAcademy,
        aiContextPrompt,
        askAiTutor,
        clearAiContextPrompt,
        firebaseUser,
        authReady,
        userProfile,
        skillLevel,
        setSkillLevel,
        signOut,
        showAuthModal,
        setShowAuthModal,
        showThemeModal,
        setShowThemeModal,
        progressMap,
        notes,
        attempts,
        achievements,
        saveProgress,
        addOrUpdateNote,
        removeNote,
        submitQuizAttempt,
        cmsCourses,
        cmsQuestions,
        cmsResources,
        refreshCatalog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
