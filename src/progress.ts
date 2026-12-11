import type { SQLiteDatabase } from 'expo-sqlite';
import { supabase } from './supabase';
import { vocabulary } from './curriculum';
import { scheduleReview } from './reviewSchedule';

export type ReviewItem = {
  word_id: string;
  lesson_id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  due_at: string;
  repetitions: number;
  interval_days: number;
  ease_factor: number;
};

export async function saveProgress(db: SQLiteDatabase, lessonId: string, score: number, userId?: string) {
  const completedAt = new Date().toISOString();
  await db.runAsync('INSERT OR REPLACE INTO progress (lesson_id, score, completed_at) VALUES (?, ?, ?)', lessonId, score, completedAt);
  const lessonWords = vocabulary.filter(word => word.lessonId === lessonId);
  for (const [index, word] of lessonWords.entries()) {
    await db.runAsync(
      `INSERT OR IGNORE INTO review_queue
       (word_id, lesson_id, hanzi, pinyin, meaning, due_at, repetitions, interval_days, ease_factor)
       VALUES (?, ?, ?, ?, ?, ?, 0, 0, 2.5)`,
      `${lessonId}:${index}`,
      lessonId,
      word.hanzi,
      word.pinyin,
      word.meaning,
      completedAt,
    );
  }
  if (!supabase || !userId) return;
  const { error } = await supabase.from('lesson_progress').upsert({
    user_id: userId, lesson_id: lessonId, score, completed_at: completedAt,
  }, { onConflict: 'user_id,lesson_id' });
  if (error) throw error;
}

export async function getDueReviews(db: SQLiteDatabase, now: Date = new Date()) {
  return db.getAllAsync<ReviewItem>(
    'SELECT * FROM review_queue WHERE due_at <= ? ORDER BY due_at ASC',
    now.toISOString(),
  );
}

export async function saveReviewResult(db: SQLiteDatabase, wordId: string, quality: number, now: Date = new Date()) {
  const previous = await db.getFirstAsync<ReviewStateRow>(
    'SELECT repetitions, interval_days, ease_factor FROM review_queue WHERE word_id = ?',
    wordId,
  );
  if (!previous) throw new Error(`Review item not found: ${wordId}`);
  const next = scheduleReview({
    repetitions: previous.repetitions,
    intervalDays: previous.interval_days,
    easeFactor: previous.ease_factor,
  }, quality, now);
  await db.runAsync(
    `UPDATE review_queue SET due_at = ?, repetitions = ?, interval_days = ?, ease_factor = ?, last_quality = ?
     WHERE word_id = ?`,
    next.dueAt,
    next.repetitions,
    next.intervalDays,
    next.easeFactor,
    quality,
    wordId,
  );
  return next;
}

type ReviewStateRow = Pick<ReviewItem, 'repetitions' | 'interval_days' | 'ease_factor'>;

export async function syncProgress(db: SQLiteDatabase, userId: string) {
  if (!supabase) return;
  const { data, error } = await supabase.from('lesson_progress').select('lesson_id,score,completed_at').eq('user_id', userId);
  if (error) throw error;
  for (const row of data ?? []) {
    const local = await db.getFirstAsync<{ completed_at: string }>('SELECT completed_at FROM progress WHERE lesson_id = ?', row.lesson_id);
    if (!local || local.completed_at < row.completed_at) {
      await db.runAsync('INSERT OR REPLACE INTO progress (lesson_id, score, completed_at) VALUES (?, ?, ?)', row.lesson_id, row.score, row.completed_at);
    }
  }
  const localRows = await db.getAllAsync<{ lesson_id: string; score: number; completed_at: string }>('SELECT lesson_id,score,completed_at FROM progress');
  if (localRows.length) {
    const { error: uploadError } = await supabase.from('lesson_progress').upsert(localRows.map(row => ({ ...row, user_id: userId })), { onConflict: 'user_id,lesson_id' });
    if (uploadError) throw uploadError;
  }
}
