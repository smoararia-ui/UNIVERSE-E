import { z } from "zod";
import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

// Database Tables
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").references(() => users.id),
  sectionId: text("section_id").notNull(),
  completed: boolean("completed").default(false).notNull(),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;

// Chapter content structure (client-side schemas)
export const chapterSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  duration: z.string(),
  content: z.string(),
  completed: z.boolean().default(false),
});

export const timelineEventSchema = z.object({
  year: z.string(),
  title: z.string(),
  description: z.string(),
  color: z.string(),
});

export const vocabularyTermSchema = z.object({
  term: z.string(),
  definition: z.string(),
});

export const chapterDataSchema = z.object({
  title: z.string(),
  sections: z.array(chapterSectionSchema),
  timeline: z.array(timelineEventSchema),
  vocabulary: z.array(vocabularyTermSchema),
});

export type ChapterSection = z.infer<typeof chapterSectionSchema>;
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type VocabularyTerm = z.infer<typeof vocabularyTermSchema>;
export type ChapterData = z.infer<typeof chapterDataSchema>;
