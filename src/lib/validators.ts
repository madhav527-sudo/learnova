import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
  role: z.enum(['STUDENT', 'TEACHER']).default('STUDENT'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const onboardingSchema = z.object({
  year: z.number().min(1).max(5),
  semester: z.number().min(1).max(10),
  collegeId: z.string().min(1, 'College is required'),
  subjectIds: z.array(z.string()).min(1, 'Select at least one subject'),
});

export const feedbackSchema = z.object({
  conceptId: z.string().optional(),
  sessionId: z.string().optional(),
  understandingLevel: z.number().min(1).max(5),
  notes: z.string().max(500).optional(),
});

export const subjectCreateSchema = z.object({
  name: z.string().min(2).max(200),
  code: z.string().min(2).max(20),
  description: z.string().max(1000).optional(),
  semester: z.number().min(1).max(10),
  credits: z.number().min(1).max(10).default(3),
  color: z.string().optional(),
  departmentId: z.string().optional(),
});

export const topicCreateSchema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().max(1000).optional(),
  subjectId: z.string().min(1),
  order: z.number().min(0).default(0),
});

export const conceptCreateSchema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().max(1000).optional(),
  content: z.string().optional(),
  topicId: z.string().min(1),
  order: z.number().min(0).default(0),
});

export const sessionCreateSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(1000).optional(),
  topicId: z.string().min(1),
  scheduledAt: z.string().transform(s => new Date(s)),
  duration: z.number().min(15).max(300).default(60),
  type: z.enum(['LECTURE', 'LAB', 'TUTORIAL', 'REVISION']).default('LECTURE'),
  meetingUrl: z.string().url().optional().nullable(),
});

export const quizCreateSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(1000).optional(),
  subjectId: z.string().min(1),
  topicId: z.string().optional(),
  timeLimit: z.number().min(1).max(180).optional(),
  passingScore: z.number().min(0).max(100).default(60),
  questions: z.array(z.object({
    text: z.string().min(1),
    options: z.array(z.string().min(1)).min(2).max(6),
    correctAnswer: z.number().min(0),
    explanation: z.string().optional(),
    points: z.number().min(1).default(10),
  })).min(1),
});

export const quizSubmitSchema = z.object({
  answers: z.record(z.string(), z.number()),
});

export const aiChatSchema = z.object({
  conversationId: z.string().optional(),
  message: z.string().min(1).max(4000),
  subjectId: z.string().optional(),
  topicId: z.string().optional(),
  conceptId: z.string().optional(),
});

export const resourceCreateSchema = z.object({
  title: z.string().min(2).max(200),
  type: z.enum(['NOTE', 'PDF', 'VIDEO', 'LINK', 'SLIDE']).default('NOTE'),
  url: z.string().url().optional(),
  content: z.string().optional(),
  subjectId: z.string().min(1),
  topicId: z.string().optional(),
});

export const userUpdateSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  role: z.enum(['STUDENT', 'TEACHER', 'ADMIN']).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
export type FeedbackInput = z.infer<typeof feedbackSchema>;
export type SubjectCreateInput = z.infer<typeof subjectCreateSchema>;
export type TopicCreateInput = z.infer<typeof topicCreateSchema>;
export type ConceptCreateInput = z.infer<typeof conceptCreateSchema>;
export type SessionCreateInput = z.infer<typeof sessionCreateSchema>;
export type QuizCreateInput = z.infer<typeof quizCreateSchema>;
export type QuizSubmitInput = z.infer<typeof quizSubmitSchema>;
export type AIChatInput = z.infer<typeof aiChatSchema>;
export type ResourceCreateInput = z.infer<typeof resourceCreateSchema>;
export type UserUpdateInput = z.infer<typeof userUpdateSchema>;
