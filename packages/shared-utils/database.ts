import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { initialBanner, type Banner } from "../shared-types/banner.ts";

export function initializeDatabase(db: DatabaseSync, seed: Banner = initialBanner) {
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS cms_banner (
      id INTEGER PRIMARY KEY CHECK (id = 1), revision INTEGER NOT NULL,
      proposal TEXT, draft TEXT
    );
    CREATE TABLE IF NOT EXISTS edge_banner (
      id INTEGER PRIMARY KEY CHECK (id = 1), version INTEGER NOT NULL,
      content TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS activity (
      id INTEGER PRIMARY KEY, at TEXT NOT NULL, message TEXT NOT NULL
    );
  `);
  db.prepare("INSERT OR IGNORE INTO cms_banner (id, revision) VALUES (1, 0)").run();
  db.prepare("INSERT OR IGNORE INTO edge_banner VALUES (1, 1, ?)").run(JSON.stringify(seed));
  return db;
}

const runtime = globalThis as typeof globalThis & { alderwellDatabase?: DatabaseSync };

export function getDatabase() {
  if (runtime.alderwellDatabase) return runtime.alderwellDatabase;
  const filename = process.env.ALDERWELL_DB_PATH?.trim()
    || (process.env.NODE_TEST_CONTEXT ? ":memory:" : resolve(".alderwell", "content.sqlite"));
  if (filename !== ":memory:") mkdirSync(dirname(filename), { recursive: true });
  runtime.alderwellDatabase = initializeDatabase(new DatabaseSync(filename));
  return runtime.alderwellDatabase;
}

export function readEdgeBanner(db = getDatabase()) {
  const row = db.prepare("SELECT content, version FROM edge_banner WHERE id = 1").get() as {
    content: string;
    version: number;
  };
  return { ...JSON.parse(row.content) as Banner, version: row.version };
}

export function recordActivity(message: string, db = getDatabase()) {
  db.prepare("INSERT INTO activity (at, message) VALUES (?, ?)").run(new Date().toISOString(), message);
  db.exec("DELETE FROM activity WHERE id <= (SELECT MAX(id) - 100 FROM activity)");
}
