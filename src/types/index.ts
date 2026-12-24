// ─── USER TYPES ────────────────────────────────────────────
export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN';

export interface UserBase {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string | null;
  createdAt: string;
}

// ─── STUDENT TYPES ─────────────────────────────────────────
export interface StudentProfile {
  id: string;
  userId: string;
  collegeId?: string | null;
  year?: number | null;
  semester?: number | null;
  xp: number;
  level: number;
  totalStudyHours: number;
  onboardingComplete: boolean;
}

export interface OnboardingData {
  year: number;
  semester: number;
  collegeId: string;
  subjectIds: string[];
}

// ─── SUBJECT TYPES ─────────────────────────────────────────
export interface SubjectSummary {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  semester: number;
  credits: number;
  imageUrl?: string | null;
  color?: string | null;
  teacherName: string;
  topicCount: number;
  enrollmentCount: number;
  isEnrolled?: boolean;
}

export interface SubjectDetail extends SubjectSummary {
  topics: TopicDetail[];
  resources: ResourceSummary[];
  quizzes: QuizSummary[];
}

// ─── TOPIC TYPES ───────────────────────────────────────────
export interface TopicDetail {
  id: string;
  name: string;
  description?: string | null;
  order: number;
  concepts: ConceptSummary[];
  sessions: SessionSummary[];
  progressPercent?: number;
}

export interface ConceptSummary {
  id: string;
  name: string;
  description?: string | null;
  order: number;
  isCompleted?: boolean;
  understandingLevel?: number;
}

// ─── SESSION TYPES ─────────────────────────────────────────
export type SessionType = 'LECTURE' | 'LAB' | 'TUTORIAL' | 'REVISION';
export type SessionStatus = 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'CANCELLED';

export interface SessionSummary {
  id: string;
  title: string;
  description?: string | null;
  topicName: string;
  subjectName: string;
  subjectColor?: string | null;
  scheduledAt: string;
  duration: number;
  type: SessionType;
  status: SessionStatus;
  attendanceCount?: number;
  isAttended?: boolean;
}

export interface SessionDetail extends SessionSummary {
  meetingUrl?: string | null;
  concepts: ConceptSummary[];
  topicId: string;
}

// ─── QUIZ TYPES ────────────────────────────────────────────
export interface QuizSummary {
  id: string;
  title: string;
  description?: string | null;
  subjectName: string;
  topicName?: string | null;
  questionCount: number;
  timeLimit?: number | null;
  passingScore: number;
  bestScore?: number | null;
  attempts: number;
}

export interface QuizDetail {
  id: string;
  title: string;
  description?: string | null;
  timeLimit?: number | null;
  passingScore: number;
  questions: QuestionData[];
}

export interface QuestionData {
  id: string;
  text: string;
  options: string[];
  points: number;
  order: number;
}

export interface QuizSubmission {
  answers: Record<string, number>; // questionId -> selectedIndex
}

export interface QuizResult {
  score: number;
  totalPoints: number;
  percentage: number;
  passed: boolean;
  xpEarned: number;
  answers: {
    questionId: string;
    correct: boolean;
    correctAnswer: number;
    selectedAnswer: number;
    explanation?: string | null;
  }[];
}

// ─── PROGRESS TYPES ────────────────────────────────────────
export interface OverallProgress {
  overallPercent: number;
  sessionsCompleted: number;
  totalSessions: number;
  studyHours: number;
  currentStreak: number;
  longestStreak: number;
  averageUnderstanding: number;
  xp: number;
  level: number;
  subjectProgress: SubjectProgress[];
}

export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  color?: string | null;
  progressPercent: number;
  topicsCompleted: number;
  totalTopics: number;
  conceptsCompleted: number;
  totalConcepts: number;
}

// ─── DASHBOARD TYPES ───────────────────────────────────────
export interface DashboardData {
  user: UserBase;
  profile: StudentProfile;
  stats: DashboardStats;
  subjects: SubjectSummary[];
  recentSessions: SessionSummary[];
  recommendations: RecommendationData[];
  achievements: AchievementData[];
  weeklyActivity: WeeklyActivity[];
}

export interface DashboardStats {
  overallProgress: number;
  sessionsCompleted: number;
  studyHours: number;
  currentStreak: number;
  averageUnderstanding: number;
  xp: number;
  level: number;
  quizzesTaken: number;
}

export interface WeeklyActivity {
  day: string;
  hours: number;
  sessions: number;
}

// ─── RECOMMENDATION TYPES ──────────────────────────────────
export type RecommendationType = 'REVISE' | 'PRACTICE' | 'WATCH' | 'QUIZ' | 'EXPLORE';

export interface RecommendationData {
  id: string;
  type: RecommendationType;
  title: string;
  description: string;
  reason?: string | null;
  priority: number;
  subjectName?: string | null;
  isCompleted: boolean;
}

// ─── ACHIEVEMENT TYPES ─────────────────────────────────────
export interface AchievementData {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
  isUnlocked: boolean;
  unlockedAt?: string | null;
}

// ─── AI TYPES ──────────────────────────────────────────────
export interface AIConversationSummary {
  id: string;
  title: string;
  subjectId?: string | null;
  topicId?: string | null;
  lastMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AIMessageData {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface AIChatRequest {
  conversationId?: string;
  message: string;
  subjectId?: string;
  topicId?: string;
  conceptId?: string;
}

export interface AIChatResponse {
  conversationId: string;
  message: AIMessageData;
}

// ─── RESOURCE TYPES ────────────────────────────────────────
export type ResourceType = 'NOTE' | 'PDF' | 'VIDEO' | 'LINK' | 'SLIDE';

export interface ResourceSummary {
  id: string;
  title: string;
  type: ResourceType;
  url?: string | null;
  subjectName: string;
  topicName?: string | null;
  createdAt: string;
}

// ─── NOTIFICATION TYPES ────────────────────────────────────
export interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

// ─── TEACHER TYPES ─────────────────────────────────────────
export interface TeacherDashboardData {
  totalStudents: number;
  activeStudents: number;
  totalSessions: number;
  avgAttendance: number;
  avgUnderstanding: number;
  subjects: TeacherSubject[];
  recentFeedback: FeedbackEntry[];
  upcomingSessions: SessionSummary[];
}

export interface TeacherSubject {
  id: string;
  name: string;
  code: string;
  color?: string | null;
  enrollments: number;
  topics: number;
  sessions: number;
}

export interface FeedbackEntry {
  studentName: string;
  conceptName: string;
  understandingLevel: number;
  notes?: string | null;
  createdAt: string;
}

// ─── ADMIN TYPES ───────────────────────────────────────────
export interface AdminDashboardData {
  totalUsers: number;
  totalStudents: number;
  totalTeachers: number;
  totalSubjects: number;
  totalSessions: number;
  activeLearners: number;
  avgAttendance: number;
  avgUnderstanding: number;
  userGrowth: { month: string; users: number }[];
  engagementData: { day: string; active: number }[];
  popularSubjects: { name: string; enrollments: number }[];
  attendanceData: { week: string; rate: number }[];
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string | null;
  createdAt: string;
  isActive: boolean;
}

// ─── FEEDBACK TYPES ────────────────────────────────────────
export interface FeedbackSubmission {
  conceptId?: string;
  sessionId?: string;
  understandingLevel: number;
  notes?: string;
}

// ─── API RESPONSE ──────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
