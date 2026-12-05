import React, { useState, useEffect } from 'react';
import { ShieldAlert, Plus, Upload, CheckCircle2 } from 'lucide-react';
import { ACADEMIES } from '../data/academies';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  adminCreateCourse,
  adminCreateQuestion,
  adminCreateResource,
  adminToggleCoursePublish,
  adminUpdateUserRole,
  loadAdminAllData,
  uploadEducationalFile,
} from '../lib/firebase';
import { useApp } from '../context/AppContext';
import type {
  EducationalResourceRecord,
  ManagedCourseRecord,
  ManagedQuestionRecord,
  SkillLevel,
  UserProfile,
} from '../types';

type AdminTab = 'courses' | 'questions' | 'resources' | 'users';

export const AdminPanel: React.FC = () => {
  const { firebaseUser, userProfile, t, refreshCatalog } = useApp();
  const [tab, setTab] = useState<AdminTab>('courses');

  const isAuthorizedAdmin =
    Boolean(firebaseUser?.emailVerified) &&
    (userProfile?.role === 'admin' ||
      firebaseUser?.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL);

  const [users, setUsers] = useState<UserProfile[]>([]);
  const [courses, setCourses] = useState<ManagedCourseRecord[]>([]);
  const [questions, setQuestions] = useState<ManagedQuestionRecord[]>([]);
  const [resources, setResources] = useState<EducationalResourceRecord[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  // Form states
  const [courseId, setCourseId] = useState('custom-ospf-lab');
  const [courseAcademy, setCourseAcademy] = useState('routing');
  const [courseTitleEn, setCourseTitleEn] = useState('');
  const [courseTitleAr, setCourseTitleAr] = useState('');
  const [courseTitleFr, setCourseTitleFr] = useState('');
  const [courseDescEn, setCourseDescEn] = useState('');
  const [courseDiff, setCourseDiff] = useState<SkillLevel>('intermediate');

  const [qAcademy, setQAcademy] = useState('fundamentals');
  const [qType, setQType] = useState<'mcq' | 'true_false' | 'fill_blank' | 'cli_command'>('mcq');
  const [qPromptEn, setQPromptEn] = useState('');
  const [qPromptAr, setQPromptAr] = useState('');
  const [qPromptFr, setQPromptFr] = useState('');
  const [qOptionsRaw, setQOptionsRaw] = useState('Option A, Option B, Option C, Option D');
  const [qAnswer, setQAnswer] = useState('');
  const [qExplain, setQExplain] = useState('');

  const [resTitle, setResTitle] = useState('');
  const [resAcademy, setResAcademy] = useState('fundamentals');
  const [resType, setResType] = useState<'cheatsheet' | 'diagram' | 'lab_guide' | 'reference'>('cheatsheet');
  const [resUrl, setResUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const fetchAll = async () => {
    if (!isAuthorizedAdmin) return;
    try {
      const data = await loadAdminAllData();
      setUsers(data.users);
      setCourses(data.courses);
      setQuestions(data.questions);
      setResources(data.resources);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to load admin records.');
    }
  };

  useEffect(() => {
    void fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthorizedAdmin]);

  if (!isAuthorizedAdmin) {
    return (
      <div className="nm-card text-center py-12 space-y-3">
        <ShieldAlert className="w-8 h-8 text-amber-500 mx-auto" />
        <h2 className="text-lg font-bold">{t.admin.title}</h2>
        <p className="text-sm text-[var(--nm-text-muted)] max-w-md mx-auto">
          {t.admin.restricted}
        </p>
      </div>
    );
  }

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    const cleanId = courseId.trim().replace(/[^a-zA-Z0-9_-]/g, '-');
    await adminCreateCourse(
      {
        id: cleanId,
        academyId: courseAcademy,
        titleEn: courseTitleEn.trim(),
        titleAr: (courseTitleAr || courseTitleEn).trim(),
        titleFr: (courseTitleFr || courseTitleEn).trim(),
        descriptionEn: courseDescEn.trim(),
        difficulty: courseDiff,
        published: true,
      },
      firebaseUser.uid
    );
    setCourseTitleEn('');
    setCourseTitleAr('');
    setCourseTitleFr('');
    setCourseDescEn('');
    setStatusMsg('Course module created & published.');
    await Promise.all([fetchAll(), refreshCatalog()]);
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    const opts =
      qType === 'mcq'
        ? qOptionsRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 6)
        : qType === 'true_false'
          ? ['True', 'False']
          : [];

    await adminCreateQuestion(
      {
        academyId: qAcademy,
        type: qType,
        difficulty: 'intermediate',
        promptEn: qPromptEn.trim(),
        promptAr: (qPromptAr || qPromptEn).trim(),
        promptFr: (qPromptFr || qPromptEn).trim(),
        correctAnswer: qAnswer.trim(),
        options: opts,
        explanationEn: qExplain.trim(),
        published: true,
      },
      firebaseUser.uid
    );
    setQPromptEn('');
    setQPromptAr('');
    setQPromptFr('');
    setQAnswer('');
    setQExplain('');
    setStatusMsg('Question added to published quiz bank.');
    await Promise.all([fetchAll(), refreshCatalog()]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadEducationalFile(file, resAcademy);
      setResUrl(url);
      if (!resTitle) setResTitle(file.name);
      setStatusMsg('File uploaded to Firebase Storage.');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    await adminCreateResource(
      {
        academyId: resAcademy,
        title: resTitle.trim(),
        resourceType: resType,
        url: resUrl.trim(),
        published: true,
      },
      firebaseUser.uid
    );
    setResTitle('');
    setResUrl('');
    setStatusMsg('Educational resource published.');
    await Promise.all([fetchAll(), refreshCatalog()]);
  };

  return (
    <div className="space-y-6">
      <div className="nm-card space-y-4">
        <div>
          <h2 className="nm-section-title font-bold">{t.admin.title}</h2>
          <p className="text-sm text-[var(--nm-text-muted)]">{t.admin.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)]">
          {(
            [
              { id: 'courses', label: `${t.admin.tabCourses} (${courses.length})` },
              { id: 'questions', label: `${t.admin.tabQuestions} (${questions.length})` },
              { id: 'resources', label: `${t.admin.tabResources} (${resources.length})` },
              { id: 'users', label: `${t.admin.tabUsers} (${users.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap ${
                tab === item.id ? 'bg-[var(--nm-accent)] text-white' : 'text-[var(--nm-text-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {statusMsg && (
          <div className="p-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-500 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {/* Courses Tab */}
      {tab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <form onSubmit={handleCreateCourse} className="nm-card space-y-3">
            <h3 className="text-sm font-bold">{t.admin.createCourse}</h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                placeholder="Slug ID (e.g. ospf-multiarea)"
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
              />
              <select
                value={courseAcademy}
                onChange={(e) => setCourseAcademy(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                {ACADEMIES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code}. {a.title.en}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              required
              value={courseTitleEn}
              onChange={(e) => setCourseTitleEn(e.target.value)}
              placeholder="Title (English)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                dir="rtl"
                value={courseTitleAr}
                onChange={(e) => setCourseTitleAr(e.target.value)}
                placeholder="العنوان بالعربية"
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              />
              <input
                type="text"
                value={courseTitleFr}
                onChange={(e) => setCourseTitleFr(e.target.value)}
                placeholder="Titre (Français)"
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              />
            </div>
            <textarea
              rows={2}
              required
              value={courseDescEn}
              onChange={(e) => setCourseDescEn(e.target.value)}
              placeholder="Course description..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
            />
            <div className="flex items-center justify-between">
              <select
                value={courseDiff}
                onChange={(e) => setCourseDiff(e.target.value as SkillLevel)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.admin.createCourse}</span>
              </button>
            </div>
          </form>

          <div className="nm-card space-y-3">
            <h3 className="text-sm font-bold">Managed Courses</h3>
            {courses.length === 0 ? (
              <p className="text-xs text-[var(--nm-text-muted)]">No custom CMS courses created yet.</p>
            ) : (
              <ul className="space-y-2">
                {courses.map((c) => (
                  <li
                    key={c.id}
                    className="p-3 rounded-lg border border-[var(--nm-border)] flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold">{c.titleEn}</div>
                      <div className="text-[var(--nm-text-muted)]">
                        {c.academyId} · {c.difficulty} · {c.published ? 'Published' : 'Draft'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminToggleCoursePublish(c.id, !c.published);
                        await Promise.all([fetchAll(), refreshCatalog()]);
                      }}
                      className="px-3 py-1.5 rounded border border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]"
                    >
                      {c.published ? t.actions.unpublish : t.actions.publish}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Questions Tab */}
      {tab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <form onSubmit={handleCreateQuestion} className="nm-card space-y-3">
            <h3 className="text-sm font-bold">{t.admin.createQuestion}</h3>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={qAcademy}
                onChange={(e) => setQAcademy(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                {ACADEMIES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code}. {a.title.en}
                  </option>
                ))}
              </select>
              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as typeof qType)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                <option value="mcq">Multiple Choice</option>
                <option value="true_false">True / False</option>
                <option value="fill_blank">Fill in the Blank</option>
                <option value="cli_command">CLI Command</option>
              </select>
            </div>
            <input
              type="text"
              required
              value={qPromptEn}
              onChange={(e) => setQPromptEn(e.target.value)}
              placeholder="Question Prompt (EN)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                dir="rtl"
                value={qPromptAr}
                onChange={(e) => setQPromptAr(e.target.value)}
                placeholder="السؤال بالعربية"
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              />
              <input
                type="text"
                value={qPromptFr}
                onChange={(e) => setQPromptFr(e.target.value)}
                placeholder="Question (FR)"
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              />
            </div>
            {qType === 'mcq' && (
              <input
                type="text"
                value={qOptionsRaw}
                onChange={(e) => setQOptionsRaw(e.target.value)}
                placeholder="Comma-separated options"
                className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              />
            )}
            <input
              type="text"
              required
              value={qAnswer}
              onChange={(e) => setQAnswer(e.target.value)}
              placeholder="Exact Correct Answer"
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
            />
            <input
              type="text"
              value={qExplain}
              onChange={(e) => setQExplain(e.target.value)}
              placeholder="Technical Explanation"
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
            />
            <button type="submit" className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold">
              {t.admin.createQuestion}
            </button>
          </form>

          <div className="nm-card space-y-3">
            <h3 className="text-sm font-bold">CMS Question Bank</h3>
            {questions.length === 0 ? (
              <p className="text-xs text-[var(--nm-text-muted)]">No custom CMS questions yet.</p>
            ) : (
              <ul className="space-y-2">
                {questions.map((q) => (
                  <li key={q.id} className="p-3 rounded-lg border border-[var(--nm-border)] text-xs space-y-1">
                    <div className="font-semibold">{q.promptEn}</div>
                    <div className="font-mono text-[11px] text-emerald-500">Answer: {q.correctAnswer}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Resources Tab */}
      {tab === 'resources' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <form onSubmit={handleCreateResource} className="nm-card space-y-3">
            <h3 className="text-sm font-bold">{t.admin.addResource}</h3>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={resAcademy}
                onChange={(e) => setResAcademy(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                {ACADEMIES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code}. {a.title.en}
                  </option>
                ))}
              </select>
              <select
                value={resType}
                onChange={(e) => setResType(e.target.value as typeof resType)}
                className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
              >
                <option value="cheatsheet">CLI Cheat Sheet</option>
                <option value="diagram">Architecture Diagram</option>
                <option value="lab_guide">Lab Guide</option>
                <option value="reference">RFC / Reference</option>
              </select>
            </div>
            <input
              type="text"
              required
              value={resTitle}
              onChange={(e) => setResTitle(e.target.value)}
              placeholder="Resource Title"
              className="w-full px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
            />
            <div className="flex items-center gap-2">
              <input
                type="url"
                required
                value={resUrl}
                onChange={(e) => setResUrl(e.target.value)}
                placeholder="https://... or upload file below"
                className="flex-1 px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--nm-border)] text-xs font-medium cursor-pointer hover:bg-[var(--nm-surface-subtle)]">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : t.admin.uploadFile}</span>
                <input type="file" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg nm-btn-primary text-xs font-semibold">
              {t.admin.addResource}
            </button>
          </form>

          <div className="nm-card space-y-3">
            <h3 className="text-sm font-bold">Published Resources</h3>
            {resources.length === 0 ? (
              <p className="text-xs text-[var(--nm-text-muted)]">No resources uploaded yet.</p>
            ) : (
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r.id} className="p-3 rounded-lg border border-[var(--nm-border)] text-xs flex justify-between gap-2">
                    <div>
                      <div className="font-semibold">{r.title}</div>
                      <div className="text-[var(--nm-text-muted)]">
                        {r.academyId} · {r.resourceType}
                      </div>
                    </div>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--nm-accent)] underline shrink-0"
                    >
                      Open
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Users & Statistics Tab */}
      {tab === 'users' && (
        <div className="nm-card space-y-3">
          <h3 className="text-sm font-bold">Registered Learners & Role Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[var(--nm-border)] text-[var(--nm-text-muted)] text-start">
                  <th className="py-2 pe-3 text-start">Learner</th>
                  <th className="py-2 pe-3 text-start">Level</th>
                  <th className="py-2 pe-3 text-end">Lessons</th>
                  <th className="py-2 pe-3 text-end">Points</th>
                  <th className="py-2 text-end">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.uid} className="border-b border-[var(--nm-border)]/60">
                    <td className="py-2 pe-3 font-medium">{u.displayName}</td>
                    <td className="py-2 pe-3 capitalize">{u.skillLevel}</td>
                    <td className="py-2 pe-3 text-end font-mono tabular-nums">{u.completedLessonsCount}</td>
                    <td className="py-2 pe-3 text-end font-mono tabular-nums">{u.totalPoints}</td>
                    <td className="py-2 text-end">
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          const newRole = e.target.value as UserProfile['role'];
                          await adminUpdateUserRole(u.uid, newRole);
                          await fetchAll();
                        }}
                        className="px-2 py-1 rounded border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
                      >
                        <option value="student">student</option>
                        <option value="instructor">instructor</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
