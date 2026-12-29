export interface ChapterSummary {
  id: number;
  title: string;
  pages: string;
  summary: string;
  keyPoints: string[];
}

export interface QuizQuestion {
  id: number;
  c: number;
  q: string;
  o: string[];
  a: number;
  e: string;
}

export interface UserProfile {
  id: number;
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'admin';
  isActivated: boolean;
  activationCodeUsed: string | null;
  activatedAt: string | null;
  createdAt: string;
}

export interface QuizAttemptRecord {
  id: number;
  chapters: number[];
  mode: 'JAMB Timed' | 'Untimed';
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  percentage: number;
  timeTakenSeconds: number;
  createdAt: string;
}

export interface ChapterStatRecord {
  chapterId: number;
  attempts: number;
  correct: number;
  wrong: number;
  unanswered: number;
}

export interface ProgressResponse {
  attempts: QuizAttemptRecord[];
  chapterStats: Record<number, ChapterStatRecord>;
}

export interface ActivationCodeRecord {
  id: number;
  code: string;
  note: string;
  isUsed: boolean;
  usedByEmail: string | null;
  usedAt: string | null;
  createdAt: string;
}

export interface AdminStudentRecord {
  id: number;
  email: string;
  displayName: string;
  role: string;
  isActivated: boolean;
  activationCodeUsed: string | null;
  activatedAt: string | null;
  createdAt: string;
  lastSeenAt: string;
  attemptCount: number;
  averageScore: number;
}

export interface AdminOverviewResponse {
  metrics: {
    totalCodes: number;
    availableCodes: number;
    usedCodes: number;
    totalStudents: number;
    activatedStudents: number;
    totalAttempts: number;
  };
  codes: ActivationCodeRecord[];
  students: AdminStudentRecord[];
}
