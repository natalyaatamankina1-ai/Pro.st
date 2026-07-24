import { sqliteTable, text, real } from "drizzle-orm/sqlite-core";

export const schemes = sqliteTable("schemes", {
  id: text("id").primaryKey(), // UUID
  name: text("name").notNull().default("Untitled Scheme"),
  nodes: text("nodes").notNull(), // JSON
  edges: text("edges").notNull(), // JSON
  settings: text("settings"), // JSON
  updatedAt: real("updated_at").notNull(), // Timestamp
});
