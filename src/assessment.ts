export type AssessmentScore = {
  correct: number;
  total: number;
  percent: number;
};

export function scoreAssessment(correctAnswers: string[], selectedAnswers: string[]): AssessmentScore {
  if (correctAnswers.length !== selectedAnswers.length) {
    throw new RangeError('Each assessment question must have one selected answer');
  }
  const correct = correctAnswers.reduce((count, answer, index) =>
    count + (selectedAnswers[index] === answer ? 1 : 0), 0);
  return {
    correct,
    total: correctAnswers.length,
    percent: correctAnswers.length ? Math.round((correct / correctAnswers.length) * 100) : 0,
  };
}
