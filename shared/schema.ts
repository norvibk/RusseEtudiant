import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type VocabularyWord = {
  id: string;
  russian: string;
  french: string;
  exampleRussian: string;
  exampleFrench: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
};

export type TranslationDirection = 'FR_RU' | 'RU_FR';

export type SearchHistoryItem = {
  word: string;
  direction: TranslationDirection;
  timestamp: number;
};
