CREATE TABLE "auscultation_sounds" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" text NOT NULL,
        "description" text NOT NULL,
        "sound_url" text NOT NULL,
        "duration" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "badges" (
        "id" serial PRIMARY KEY NOT NULL,
        "name" text NOT NULL,
        "description" text NOT NULL,
        "image_url" text NOT NULL,
        "category" text DEFAULT 'achievement' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clinical_cases" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" text NOT NULL,
        "description" text NOT NULL,
        "patient_details" text NOT NULL,
        "difficulty" text NOT NULL,
        "xp_reward" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "detailed_clinical_cases" (
        "id" serial PRIMARY KEY NOT NULL,
        "case_id" integer NOT NULL,
        "history" text NOT NULL,
        "physical_exam" text NOT NULL,
        "investigations" text NOT NULL,
        "diagnosis" text NOT NULL,
        "treatment" text NOT NULL,
        "follow_up" text NOT NULL,
        "image_urls" jsonb,
        "quiz_data" jsonb
);
--> statement-breakpoint
CREATE TABLE "module_content" (
        "id" serial PRIMARY KEY NOT NULL,
        "module_id" integer NOT NULL,
        "content" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "module_quizzes" (
        "id" serial PRIMARY KEY NOT NULL,
        "module_id" integer NOT NULL,
        "title" text NOT NULL,
        "description" text NOT NULL,
        "questions" jsonb NOT NULL,
        "order" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modules" (
        "id" serial PRIMARY KEY NOT NULL,
        "title" text NOT NULL,
        "description" text NOT NULL,
        "duration" text NOT NULL,
        "quiz_count" integer NOT NULL,
        "order" integer NOT NULL,
        "is_available" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_badges" (
        "id" serial PRIMARY KEY NOT NULL,
        "user_id" integer NOT NULL,
        "badge_id" integer NOT NULL,
        "earned_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user_progress" (
        "id" serial PRIMARY KEY NOT NULL,
        "user_id" integer NOT NULL,
        "module_id" integer NOT NULL,
        "progress" integer DEFAULT 0 NOT NULL,
        "completed" boolean DEFAULT false NOT NULL,
        "last_accessed" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
        "id" serial PRIMARY KEY NOT NULL,
        "username" text NOT NULL,
        "password" text NOT NULL,
        "email" text NOT NULL,
        "first_name" text NOT NULL,
        "last_name" text NOT NULL,
        "year_of_study" integer NOT NULL,
        "xp_points" integer DEFAULT 0 NOT NULL,
        "level" text DEFAULT 'Externe' NOT NULL,
        CONSTRAINT "users_username_unique" UNIQUE("username")
);
