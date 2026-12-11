export type ReviewState = {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
};

export type ReviewSchedule = ReviewState & {
  dueAt: string;
};

export function scheduleReview(
  previous: ReviewState,
  quality: number,
  reviewedAt: Date = new Date(),
): ReviewSchedule {
  if (!Number.isInteger(quality) || quality < 0 || quality > 5) {
    throw new RangeError('Review quality must be an integer from 0 to 5');
  }

  const easeFactor = Math.max(
    1.3,
    previous.easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02),
  );
  const repetitions = quality < 3 ? 0 : previous.repetitions + 1;
  const intervalDays = quality < 3
    ? 1
    : repetitions === 1
      ? 1
      : repetitions === 2
        ? 6
        : Math.max(1, Math.round(previous.intervalDays * easeFactor));

  const due = new Date(reviewedAt);
  due.setDate(due.getDate() + intervalDays);
  return { repetitions, intervalDays, easeFactor, dueAt: due.toISOString() };
}
