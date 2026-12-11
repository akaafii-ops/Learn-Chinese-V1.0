export type CurriculumTrack = 'traditional-hsk-2' | 'hsk-3-0';

export const curriculumTracks: Array<{
  id: CurriculumTrack;
  name: string;
  syllabus: string;
  status: string;
  source: string;
}> = [
  {
    id: 'traditional-hsk-2',
    name: 'Traditional HSK 2.0 pathway',
    syllabus: 'HSK 2.0 vocabulary progression; commonly described as a 600-word cumulative HSK 3 target.',
    status: 'Reference track; the current app lessons are not yet fully aligned to its complete inventories.',
    source: 'https://www.chinesetest.cn/',
  },
  {
    id: 'hsk-3-0',
    name: 'HSK 3.0 pathway',
    syllabus: 'Three-stage, nine-level framework covering tasks, topics, vocabulary, grammar, and characters.',
    status: 'The current 45-unit course map uses this as its planning reference; full lesson-to-syllabus mapping remains in progress.',
    source: 'https://www.chinesetest.cn/hsk',
  },
];
