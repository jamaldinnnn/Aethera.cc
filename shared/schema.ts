import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Types pour le contenu éducatif enrichi
export const ContentType = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  DIAGRAM: 'diagram',
  INTERACTIVE: 'interactive',
  QUIZ: 'quiz'
} as const;

// Difficulté des questions de quiz
export const QuizDifficulty = {
  BASIC: 'basic',
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard',
  EXPERT: 'expert'
} as const;

export type QuizDifficulty = typeof QuizDifficulty[keyof typeof QuizDifficulty];

export type ContentType = typeof ContentType[keyof typeof ContentType];

export interface ContentBlock {
  id: string;
  type: ContentType;
  title?: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  diagramData?: DiagramData;
  quizData?: QuizData;
}

export interface DiagramData {
  type: 'flowchart' | 'anatomy' | 'process';
  elements: DiagramElement[];
  connections?: DiagramConnection[];
  svgContent?: string;
}

export interface DiagramElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  description?: string;
  color?: string;
}

export interface DiagramConnection {
  from: string;
  to: string;
  label?: string;
  color?: string;
}

export interface QuizData {
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'matching';
  options?: QuizOption[];
  correctAnswer: string | string[];
  explanation: string;
  points: number;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface ModuleSection {
  id: string;
  title: string;
  order: number;
  blocks: ContentBlock[];
}

export interface DetailedClinicalCase {
  id: number;
  title: string;
  description: string;
  patientDetails: string;
  history: string;
  physicalExam: string;
  investigations: string;
  diagnosis: string;
  treatment: string;
  followUp: string;
  difficulty: string;
  xpReward: number;
  imageUrls?: string[];
  quizData?: QuizData;
}

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  yearOfStudy: integer("year_of_study").notNull(),
  xpPoints: integer("xp_points").default(0).notNull(),
  level: text("level").default("Externe").notNull(),
});

export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  quizCount: integer("quiz_count").notNull(),
  order: integer("order").notNull(),
  isAvailable: boolean("is_available").default(true).notNull(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  moduleId: integer("module_id").notNull(),
  progress: integer("progress").default(0).notNull(),
  completed: boolean("completed").default(false).notNull(),
  lastAccessed: timestamp("last_accessed").defaultNow(),
});

export const badges = pgTable("badges", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull().default('achievement'),
  xpRequired: integer("xp_required").default(0),
  modulesRequired: integer("modules_required").default(0),
  casesRequired: integer("cases_required").default(0),
  quizzesRequired: integer("quizzes_required").default(0),
  rarity: text("rarity").notNull().default('common'), // common, rare, epic, legendary
  isActive: boolean("is_active").default(true).notNull(),
});

export const userBadges = pgTable("user_badges", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  badgeId: integer("badge_id").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const clinicalCases = pgTable("clinical_cases", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  patientDetails: text("patient_details").notNull(),
  difficulty: text("difficulty").notNull(),
  xpReward: integer("xp_reward").notNull(),
});

export const auscultationSounds = pgTable("auscultation_sounds", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  soundUrl: text("sound_url").notNull(),
  duration: text("duration").notNull(),
});

export const moduleContent = pgTable("module_content", {
  id: serial("id").primaryKey(), 
  moduleId: integer("module_id").notNull(),
  content: jsonb("content").$type<ModuleSection[]>().notNull(),
});

export const moduleQuizzes = pgTable("module_quizzes", {
  id: serial("id").primaryKey(),
  moduleId: integer("module_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  questions: jsonb("questions").$type<QuizQuestion[]>().notNull(),
  order: integer("order").notNull(),
});

export const detailedClinicalCases = pgTable("detailed_clinical_cases", {
  id: serial("id").primaryKey(),
  caseId: integer("case_id").notNull(),
  history: text("history").notNull(),
  physicalExam: text("physical_exam").notNull(),
  investigations: text("investigations").notNull(),
  diagnosis: text("diagnosis").notNull(),
  treatment: text("treatment").notNull(),
  followUp: text("follow_up").notNull(),
  imageUrls: jsonb("image_urls").$type<string[]>(),
  quizData: jsonb("quiz_data").$type<QuizData>(),
});

export const adaptiveQuizQuestions = pgTable("adaptive_quiz_questions", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  options: jsonb("options").$type<QuizOption[]>().notNull(),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  xpReward: integer("xp_reward").notNull(),
  imageUrl: text("image_url"),
});

export const quizSessions = pgTable("quiz_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  score: integer("score"),
  questionsAnswered: integer("questions_answered").notNull().default(0),
  correctAnswers: integer("correct_answers").notNull().default(0),
  difficulty: text("difficulty").notNull().default('basic'),
  xpEarned: integer("xp_earned").notNull().default(0),
});

export const quizSessionQuestions = pgTable("quiz_session_questions", {
  id: serial("id").primaryKey(),
  sessionId: integer("session_id").notNull(),
  questionId: integer("question_id").notNull(),
  userAnswer: text("user_answer"),
  isCorrect: boolean("is_correct"),
  answeredAt: timestamp("answered_at"),
});

export const userCaseProgress = pgTable("user_case_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  caseId: integer("case_id").notNull(),
  completed: boolean("completed").default(true).notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  firstName: true,
  lastName: true,
  yearOfStudy: true,
});

export const insertModuleSchema = createInsertSchema(modules);
export const insertUserProgressSchema = createInsertSchema(userProgress);
export const insertBadgeSchema = createInsertSchema(badges);
export const insertUserBadgeSchema = createInsertSchema(userBadges);
export const insertClinicalCaseSchema = createInsertSchema(clinicalCases);
export const insertAuscultationSoundSchema = createInsertSchema(auscultationSounds);

// Insert schemas pour le nouveau contenu
export const insertModuleContentSchema = createInsertSchema(moduleContent);
export const insertModuleQuizSchema = createInsertSchema(moduleQuizzes);
export const insertDetailedClinicalCaseSchema = createInsertSchema(detailedClinicalCases);
export const insertAdaptiveQuizQuestionSchema = createInsertSchema(adaptiveQuizQuestions);
export const insertQuizSessionSchema = createInsertSchema(quizSessions);
export const insertQuizSessionQuestionSchema = createInsertSchema(quizSessionQuestions);

// Insert schema pour user case progress
export const insertUserCaseProgressSchema = createInsertSchema(userCaseProgress);

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Module = typeof modules.$inferSelect;
export type UserProgress = typeof userProgress.$inferSelect;
export type Badge = typeof badges.$inferSelect;
export type UserBadge = typeof userBadges.$inferSelect;
export type ClinicalCase = typeof clinicalCases.$inferSelect;
export type AuscultationSound = typeof auscultationSounds.$inferSelect;
export type ModuleContentData = typeof moduleContent.$inferSelect;
export type ModuleQuiz = typeof moduleQuizzes.$inferSelect;
export type DetailedClinicalCaseData = typeof detailedClinicalCases.$inferSelect;
export type AdaptiveQuizQuestion = typeof adaptiveQuizQuestions.$inferSelect;
export type QuizSession = typeof quizSessions.$inferSelect;
export type QuizSessionQuestion = typeof quizSessionQuestions.$inferSelect;
export type UserCaseProgress = typeof userCaseProgress.$inferSelect;
