export type LearningModule = {
  id: string;
  title: string;
  summary: string;
  icon: string;
  state: 'available' | 'partial' | 'requires-content';
};

export const learningModules: LearningModule[] = [
  { id:'pronunciation', title:'Pronunciation Academy', summary:'Pinyin, initials, finals, tones, and tone-pair practice.', icon:'声', state:'partial' },
  { id:'vocabulary', title:'Vocabulary Builder', summary:'Learn words in lesson context and revise with spaced retrieval.', icon:'词', state:'available' },
  { id:'writing', title:'Character Writing Studio', summary:'Character components, handwriting prompts, and stroke-order practice.', icon:'写', state:'partial' },
  { id:'grammar', title:'Grammar Academy', summary:'Explore grammar targets by course unit and build example sentences.', icon:'文', state:'partial' },
  { id:'listening', title:'Listening Laboratory', summary:'Listening scripts and comprehension; licensed recordings are not included yet.', icon:'听', state:'requires-content' },
  { id:'speaking', title:'Speaking Studio', summary:'Guided spoken prompts and self-check; speech recognition is not included yet.', icon:'说', state:'partial' },
  { id:'reading', title:'Reading Library', summary:'Short, level-linked dialogues with Pinyin and comprehension questions.', icon:'读', state:'partial' },
  { id:'conversation', title:'Real-life Conversations', summary:'Practice short everyday exchanges with response choices.', icon:'聊', state:'partial' },
  { id:'exercises', title:'Interactive Exercises', summary:'Vocabulary retrieval, meaning checks, and quick practice.', icon:'练', state:'available' },
  { id:'review', title:'Smart Revision', summary:'Due-word queue with recall ratings and adaptive intervals.', icon:'复', state:'available' },
  { id:'hsk-exams', title:'HSK Examination Centre', summary:'Short app-authored checks; these are not official mock examinations.', icon:'考', state:'partial' },
  { id:'progress', title:'Progress Dashboard', summary:'Local lesson completion and review-queue activity.', icon:'进', state:'partial' },
  { id:'culture', title:'Chinese Culture', summary:'Pragmatics and usage notes linked to lesson language.', icon:'礼', state:'partial' },
  { id:'dictionary', title:'Personal Dictionary', summary:'Search the current starter vocabulary list.', icon:'典', state:'available' },
  { id:'settings', title:'Personal Learning Settings', summary:'Choose display preferences and a daily study target.', icon:'设', state:'partial' },
];
