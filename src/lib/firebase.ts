import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  getDocFromServer,
  increment,
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  AchievementRecord,
  EducationalResourceRecord,
  Language,
  LessonNoteRecord,
  LessonProgressRecord,
  ManagedCourseRecord,
  ManagedQuestionRecord,
  QuizAttemptRecord,
  SkillLevel,
  ThemeMode,
  UserProfile,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const storage = getStorage(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      return false;
    }
    return true;
  }
}

// Startup connectivity check
void testConnection();

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function registerWithEmail(email: string, password: string, displayName: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (cred.user) {
    await updateProfile(cred.user, { displayName });
    await sendEmailVerification(cred.user).catch(() => {});
  }
  return cred;
}

export async function signOutUser() {
  return signOut(auth);
}

export const ADMIN_BOOTSTRAP_EMAIL = 'ammarazazazaz@gmail.com';

export async function ensureUserProfile(
  fbUser: User,
  defaults: { language: Language; themeMode: ThemeMode }
): Promise<UserProfile> {
  const userPath = `users/${fbUser.uid}`;
  const isBootstrapAdmin =
    fbUser.emailVerified && fbUser.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL;

  try {
    const snap = await getDoc(doc(db, 'users', fbUser.uid));
    if (snap.exists()) {
      const data = snap.data() as UserProfile;
      return {
        ...data,
        email: fbUser.email || undefined,
      };
    }

    // Check if user has email verified before creating Firestore profile
    if (!fbUser.emailVerified) {
      return {
        uid: fbUser.uid,
        displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
        email: fbUser.email || undefined,
        role: 'student',
        preferredLanguage: defaults.language,
        skillLevel: 'beginner',
        totalPoints: 0,
        studyMinutes: 0,
        streakDays: 1,
        completedLessonsCount: 0,
        quizzesCompletedCount: 0,
        themeMode: defaults.themeMode,
      };
    }

    const displayName = (fbUser.displayName || fbUser.email?.split('@')[0] || 'Network Engineer').slice(0, 100);
    const profilePayload = {
      uid: fbUser.uid,
      displayName,
      role: isBootstrapAdmin ? 'admin' : 'student',
      preferredLanguage: defaults.language,
      skillLevel: 'beginner' as SkillLevel,
      totalPoints: 0,
      studyMinutes: 0,
      streakDays: 1,
      completedLessonsCount: 0,
      quizzesCompletedCount: 0,
      themeMode: defaults.themeMode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'users', fbUser.uid), profilePayload);

    if (fbUser.email) {
      await setDoc(doc(db, 'users', fbUser.uid, 'private', 'info'), {
        uid: fbUser.uid,
        email: fbUser.email.slice(0, 200),
        updatedAt: serverTimestamp(),
      });
    }

    return {
      uid: fbUser.uid,
      displayName,
      email: fbUser.email || undefined,
      role: isBootstrapAdmin ? 'admin' : 'student',
      preferredLanguage: defaults.language,
      skillLevel: 'beginner',
      totalPoints: 0,
      studyMinutes: 0,
      streakDays: 1,
      completedLessonsCount: 0,
      quizzesCompletedCount: 0,
      themeMode: defaults.themeMode,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function updateUserProfileFields(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      'displayName' | 'preferredLanguage' | 'skillLevel' | 'themeMode'
    >
  >
) {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function loadUserLearningData(uid: string): Promise<{
  progress: Record<string, LessonProgressRecord>;
  notes: LessonNoteRecord[];
  attempts: QuizAttemptRecord[];
  achievements: AchievementRecord[];
}> {
  const progressPath = `users/${uid}/progress`;
  const notesPath = `users/${uid}/notes`;
  const attemptsPath = `users/${uid}/quizAttempts`;
  const achievementsPath = `users/${uid}/achievements`;

  try {
    const [progSnap, notesSnap, attemptsSnap, achSnap] = await Promise.all([
      getDocs(query(collection(db, progressPath), where('userId', '==', uid), limit(100))),
      getDocs(query(collection(db, notesPath), where('userId', '==', uid), limit(100))),
      getDocs(
        query(
          collection(db, attemptsPath),
          where('userId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(50)
        )
      ),
      getDocs(query(collection(db, achievementsPath), where('userId', '==', uid), limit(50))),
    ]);

    const progress: Record<string, LessonProgressRecord> = {};
    progSnap.forEach((d) => {
      const data = d.data() as LessonProgressRecord;
      progress[data.lessonId] = data;
    });

    const notes: LessonNoteRecord[] = notesSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<LessonNoteRecord, 'id'>),
    }));

    const attempts: QuizAttemptRecord[] = attemptsSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<QuizAttemptRecord, 'id'>),
    }));

    const achievements: AchievementRecord[] = achSnap.docs.map(
      (d) => d.data() as AchievementRecord
    );

    return { progress, notes, attempts, achievements };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, progressPath);
  }
}

export async function saveLessonProgress(
  uid: string,
  record: Omit<LessonProgressRecord, 'userId' | 'updatedAt'>,
  wasAlreadyCompleted: boolean
) {
  const path = `users/${uid}/progress/${record.lessonId}`;
  try {
    const refDoc = doc(db, 'users', uid, 'progress', record.lessonId);
    const existingSnap = await getDoc(refDoc);
    if (!existingSnap.exists()) {
      await setDoc(refDoc, {
        userId: uid,
        lessonId: record.lessonId,
        academyId: record.academyId,
        status: record.status,
        currentStep: record.currentStep,
        totalSteps: record.totalSteps,
        bookmarked: record.bookmarked,
        cliCompleted: record.cliCompleted,
        knowledgeCheckPassed: record.knowledgeCheckPassed,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(refDoc, {
        status: record.status,
        currentStep: record.currentStep,
        bookmarked: record.bookmarked,
        cliCompleted: record.cliCompleted,
        knowledgeCheckPassed: record.knowledgeCheckPassed,
        updatedAt: serverTimestamp(),
      });
    }

    if (record.status === 'completed' && !wasAlreadyCompleted) {
      await updateDoc(doc(db, 'users', uid), {
        completedLessonsCount: increment(1),
        totalPoints: increment(50),
        studyMinutes: increment(15),
        updatedAt: serverTimestamp(),
      });

      const badgeId = `lesson_master_${record.lessonId}`;
      const badgeRef = doc(db, 'users', uid, 'achievements', badgeId);
      const badgeSnap = await getDoc(badgeRef);
      if (!badgeSnap.exists()) {
        await setDoc(badgeRef, {
          userId: uid,
          badgeId,
          title: `Completed ${record.lessonId.toUpperCase()}`,
          category: 'badge',
          awardedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveLessonNote(uid: string, lessonId: string, content: string, existingNoteId?: string) {
  const clean = content.trim().slice(0, 4000);
  if (!clean) return;
  const colPath = `users/${uid}/notes`;
  try {
    if (existingNoteId) {
      await updateDoc(doc(db, colPath, existingNoteId), {
        content: clean,
        updatedAt: serverTimestamp(),
      });
      return existingNoteId;
    } else {
      const added = await addDoc(collection(db, colPath), {
        userId: uid,
        lessonId,
        content: clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return added.id;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, colPath);
  }
}

export async function deleteLessonNote(uid: string, noteId: string) {
  const path = `users/${uid}/notes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function recordQuizAttempt(
  uid: string,
  attempt: Omit<QuizAttemptRecord, 'id' | 'userId' | 'createdAt'>
) {
  const path = `users/${uid}/quizAttempts`;
  try {
    const added = await addDoc(collection(db, path), {
      userId: uid,
      quizId: attempt.quizId,
      academyId: attempt.academyId,
      mode: attempt.mode,
      score: attempt.score,
      maxScore: attempt.maxScore,
      percentage: attempt.percentage,
      durationSeconds: attempt.durationSeconds,
      weakTopics: attempt.weakTopics.slice(0, 20),
      createdAt: serverTimestamp(),
    });

    await updateDoc(doc(db, 'users', uid), {
      quizzesCompletedCount: increment(1),
      totalPoints: increment(attempt.score),
      studyMinutes: increment(Math.max(1, Math.round(attempt.durationSeconds / 60))),
      updatedAt: serverTimestamp(),
    });

    if (attempt.percentage >= 80) {
      const certId = `cert_${attempt.academyId}`;
      const certRef = doc(db, 'users', uid, 'achievements', certId);
      const certSnap = await getDoc(certRef);
      if (!certSnap.exists()) {
        await setDoc(certRef, {
          userId: uid,
          badgeId: certId,
          title: `Academy ${attempt.academyId.toUpperCase()} Mastery`,
          category: 'certificate',
          awardedAt: serverTimestamp(),
        });
      }
    }

    return added.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// --- CMS & Admin Operations ---
export async function loadPublishedCatalog(): Promise<{
  courses: ManagedCourseRecord[];
  questions: ManagedQuestionRecord[];
  resources: EducationalResourceRecord[];
}> {
  try {
    const [cSnap, qSnap, rSnap] = await Promise.all([
      getDocs(query(collection(db, 'courses'), where('published', '==', true), limit(50))),
      getDocs(query(collection(db, 'questions'), where('published', '==', true), limit(50))),
      getDocs(query(collection(db, 'resources'), where('published', '==', true), limit(50))),
    ]);

    return {
      courses: cSnap.docs.map((d) => d.data() as ManagedCourseRecord),
      questions: qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ManagedQuestionRecord, 'id'>) })),
      resources: rSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EducationalResourceRecord, 'id'>) })),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'courses');
  }
}

export async function loadAdminAllData(): Promise<{
  users: UserProfile[];
  courses: ManagedCourseRecord[];
  questions: ManagedQuestionRecord[];
  resources: EducationalResourceRecord[];
}> {
  try {
    const [uSnap, cSnap, qSnap, rSnap] = await Promise.all([
      getDocs(query(collection(db, 'users'), limit(100))),
      getDocs(query(collection(db, 'courses'), limit(100))),
      getDocs(query(collection(db, 'questions'), limit(100))),
      getDocs(query(collection(db, 'resources'), limit(100))),
    ]);

    return {
      users: uSnap.docs.map((d) => d.data() as UserProfile),
      courses: cSnap.docs.map((d) => d.data() as ManagedCourseRecord),
      questions: qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ManagedQuestionRecord, 'id'>) })),
      resources: rSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EducationalResourceRecord, 'id'>) })),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admin_dashboard');
  }
}

export async function adminCreateCourse(course: Omit<ManagedCourseRecord, 'authorId'>, uid: string) {
  const path = `courses/${course.id}`;
  try {
    await setDoc(doc(db, 'courses', course.id), {
      ...course,
      authorId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminToggleCoursePublish(courseId: string, published: boolean) {
  const path = `courses/${courseId}`;
  try {
    await updateDoc(doc(db, 'courses', courseId), {
      published,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminCreateQuestion(q: Omit<ManagedQuestionRecord, 'id' | 'authorId'>, uid: string) {
  const path = 'questions';
  try {
    const added = await addDoc(collection(db, 'questions'), {
      ...q,
      authorId: uid,
      createdAt: serverTimestamp(),
    });
    return added.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminCreateResource(
  resData: Omit<EducationalResourceRecord, 'id' | 'uploadedBy'>,
  uid: string
) {
  const path = 'resources';
  try {
    const added = await addDoc(collection(db, 'resources'), {
      ...resData,
      uploadedBy: uid,
      createdAt: serverTimestamp(),
    });
    return added.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminUpdateUserRole(targetUid: string, role: 'student' | 'instructor' | 'admin') {
  const path = `users/${targetUid}`;
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function uploadEducationalFile(file: File, academyId: string): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `resources/${academyId}/${Date.now()}_${safeName}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
