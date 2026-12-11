export type LearningDimension = { id: string; name: string; beginnerOutcome: string; activity: string };

export const learningDimensions: LearningDimension[] = [
 {id:'pronunciation',name:'Pronunciation and Pinyin',beginnerOutcome:'Decode syllables using initials, finals, and tone marks.',activity:'Hear a model, identify the syllable parts, then read aloud.'},
 {id:'tones',name:'Tones and listening discrimination',beginnerOutcome:'Hear and distinguish four lexical tones, neutral tone, and common tone changes.',activity:'Minimal-pair listening, tone contour choice, and shadowing.'},
 {id:'characters',name:'Characters and radicals',beginnerOutcome:'Recognize high-frequency characters and understand basic components.',activity:'Match character to meaning and identify its components in context.'},
 {id:'stroke-order',name:'Stroke order and handwriting',beginnerOutcome:'Follow standard stroke order and write target characters legibly.',activity:'Animated stroke model followed by guided tracing and recall.'},
 {id:'vocabulary',name:'Vocabulary and word formation',beginnerOutcome:'Recall useful words with pinyin, meaning, measure words, and examples.',activity:'Spaced recall in both Chinese-to-English and English-to-Chinese directions.'},
 {id:'grammar',name:'Grammar and sentence building',beginnerOutcome:'Build accurate beginner sentences and notice common word order.',activity:'Reorder sentence tiles, choose a form, and make a personal sentence.'},
 {id:'listening',name:'Listening comprehension',beginnerOutcome:'Understand key words, intent, and details in short everyday speech.',activity:'Native-speaker clip, first-listen gist task, then detail questions.'},
 {id:'speaking',name:'Speaking and pronunciation feedback',beginnerOutcome:'Produce short phrases with intelligible sounds and tones.',activity:'Record a phrase, compare to a licensed native recording, receive actionable feedback.'},
 {id:'conversation',name:'Conversation and interaction',beginnerOutcome:'Open, maintain, and close short real-life exchanges.',activity:'Branching role-play with greetings, clarification, turn-taking, and repair phrases.'},
 {id:'reading',name:'Reading',beginnerOutcome:'Read signs, messages, dialogues, and graded passages at the learner level.',activity:'Read for gist, locate details, and infer meaning from context.'},
 {id:'writing',name:'Writing',beginnerOutcome:'Write characters, complete sentences, and short practical messages.',activity:'Trace, recall from memory, then compose a guided message.'},
 {id:'culture',name:'Culture and pragmatics',beginnerOutcome:'Choose natural, respectful expressions for the social situation.',activity:'Compare two responses in context and explain which is appropriate.'},
 {id:'real-life',name:'Real-life tasks',beginnerOutcome:'Use Mandarin to complete practical tasks such as introductions, ordering, directions, and scheduling.',activity:'Scenario mission with listening, speaking, reading, and vocabulary goals.'},
 {id:'memory',name:'Spaced review and error correction',beginnerOutcome:'Retain words and structures through scheduled retrieval and targeted retry.',activity:'Adaptive review queue based on confidence, accuracy, and last practice.'},
 {id:'assessment',name:'Progress checks and HSK preparation',beginnerOutcome:'Show skill growth and identify the next useful practice target.',activity:'Short formative checks, cumulative review, and level-aligned mock tasks.'}
];

export const integratedUnitRequirements = {
 everyUnitIncludes: ['clear can-do outcome','target words with tone-marked pinyin and reviewed English gloss','grammar explanation and contrasting examples','listening task','speaking or role-play task','reading task','writing or character task','cultural/pragmatic note where relevant','retrieval practice','formative assessment with explanations'],
 audioPolicy: 'Use only recordings with documented licenses and speaker consent. Store attribution and license metadata per asset. Missing audio must be marked unavailable; do not substitute unlicensed recordings or generated speech.',
 contentReview: 'Require Mandarin educator review for vocabulary, tones, grammar, character forms, example sentences, cultural notes, and test-answer keys before release.'
} as const;
