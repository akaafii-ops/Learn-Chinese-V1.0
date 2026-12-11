import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SQLiteProvider } from 'expo-sqlite';
import { AuthProvider } from '../src/auth';

export default function RootLayout() {
  return <SQLiteProvider databaseName="learn-chinese.db" onInit={async db => { await db.execAsync(`
    CREATE TABLE IF NOT EXISTS progress (lesson_id TEXT PRIMARY KEY, score INTEGER NOT NULL, completed_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS review_queue (
      word_id TEXT PRIMARY KEY,
      lesson_id TEXT NOT NULL,
      hanzi TEXT NOT NULL,
      pinyin TEXT NOT NULL,
      meaning TEXT NOT NULL,
      due_at TEXT NOT NULL,
      repetitions INTEGER NOT NULL DEFAULT 0,
      interval_days INTEGER NOT NULL DEFAULT 0,
      ease_factor REAL NOT NULL DEFAULT 2.5,
      last_quality INTEGER
    );
    CREATE TABLE IF NOT EXISTS learner_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS assessment_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      track TEXT NOT NULL,
      level INTEGER NOT NULL,
      correct INTEGER NOT NULL,
      total INTEGER NOT NULL,
      completed_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS dictionary_favorites (
      word_key TEXT PRIMARY KEY,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS dictionary_search_history (
      query TEXT PRIMARY KEY,
      searched_at TEXT NOT NULL
    );
  `); }}><AuthProvider><StatusBar style="dark"/><Stack screenOptions={{headerShown:false}}/></AuthProvider></SQLiteProvider>;
}
