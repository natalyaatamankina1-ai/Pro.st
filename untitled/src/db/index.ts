import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";
import fs from "fs";

// Ensure .data directory exists for persistent storage in our environment
const DATA_DIR = "./.data";
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Open the SQLite database
const sqlite = new Database(`${DATA_DIR}/database.sqlite`);

// Create table manually to avoid needing a separate migration step for this simple prototype
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS schemes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT 'Untitled Scheme',
    nodes TEXT NOT NULL,
    edges TEXT NOT NULL,
    settings TEXT,
    updated_at REAL NOT NULL
  );
`);

export const db = drizzle(sqlite, { schema });
