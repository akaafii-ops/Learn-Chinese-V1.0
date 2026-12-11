import { courseMap } from './courseMap';

export type LessonStage =
  | { type: 'learn'; title: string; prompt: string; chinese: string; pinyin: string; english: string; note: string }
  | { type: 'choice'; title: string; prompt: string; chinese?: string; pinyin?: string; options: string[]; answer: string; explanation: string }
  | { type: 'reading'; title: string; prompt: string; text: string; pinyin: string; question: string; answer: string; explanation: string }
  | { type: 'speak'; title: string; prompt: string; target: string; pinyin: string; scaffold: string }
  | { type: 'writing'; title: string; prompt: string; target: string; pinyin: string; meaning: string; explanation: string }
  | { type: 'conversation'; title: string; prompt: string; options: string[]; answer: string; explanation: string }
  | { type: 'mission'; title: string; prompt: string; actions: string[] }
  | { type: 'listening'; title: string; prompt: string; script: string; question: string; options: string[]; answer: string; explanation: string }
  | { type: 'review'; title: string; prompt: string; chinese: string; pinyin: string; options: string[]; answer: string; explanation: string }
  | { type: 'assessment'; title: string; prompt: string; chinese: string; pinyin: string; options: string[]; answer: string; explanation: string };

export type IntegratedLesson = {
  id: string;
  unitId: string;
  title: string;
  objective: string;
  prerequisites: string[];
  hskLevel: 1 | 2 | 3;
  courseStage?: 'foundation' | 'hsk';
  syllabusSource: 'App-authored enrichment' | 'HSK 3.0 syllabus';
  reviewStatus: 'draft' | 'educator_reviewed';
  audio: { status: 'unavailable'; note: string };
  stages: LessonStage[];
};

export const greetingsLesson: IntegratedLesson = {
  id: 'greetings',
  unitId: 'l1-greetings',
  title: 'Greetings and polite exchanges',
  objective: 'Greet someone, say thank you, and respond politely in a short everyday exchange.',
  prerequisites: ['Recognize that Mandarin syllables may carry tone marks', 'Identify the Han characters 你 and 好'],
  hskLevel: 1,
  syllabusSource: 'HSK 3.0 syllabus',
  reviewStatus: 'draft',
  audio: {
    status: 'unavailable',
    note: 'Native audio is not included. This lesson uses text only and must not claim to provide native-speaker pronunciation.',
  },
  stages: [
    {
      type: 'learn',
      title: 'Learn',
      prompt: 'Start with the most useful greeting.',
      chinese: '你好',
      pinyin: 'nǐ hǎo',
      english: 'Hello',
      note: 'Use 你好 for a simple greeting in a neutral or polite everyday situation.',
    },
    {
      type: 'choice',
      title: 'Tone perception',
      prompt: 'Which tone pattern is 你好?',
      options: ['Third tone + third tone', 'Second tone + third tone', 'Third tone + neutral tone'],
      answer: 'Third tone + third tone',
      explanation: '你好 is written nǐ hǎo: both syllables begin as third tones. In natural speech, the first nǐ often has a rising contour.',
    },
    {
      type: 'learn',
      title: 'Characters',
      prompt: 'Break the greeting into its two characters.',
      chinese: '你 好',
      pinyin: 'nǐ  ·  hǎo',
      english: 'you · good',
      note: '你 uses the person radical 亻 (rén, “person”). 好 combines 女 (“woman”) and 子 (“child”), and means good or well.',
    },
    {
      type: 'choice',
      title: 'Grammar',
      prompt: 'Which response answers “谢谢”？',
      options: ['你好', '不客气', '再见'],
      answer: '不客气',
      explanation: '不客气 (bú kè qi) means “you’re welcome.” It is a polite response to thank you.',
    },
    {
      type: 'reading',
      title: 'Reading',
      prompt: 'Read the short exchange.',
      text: 'A：你好！\nB：你好！谢谢。',
      pinyin: 'A: nǐ hǎo!\nB: nǐ hǎo! xiè xie.',
      question: 'What is person B doing?',
      answer: 'Greeting and saying thank you',
      explanation: '你好 is the greeting, and 谢谢 is the way to say thank you.',
    },
    {
      type: 'speak',
      title: 'Speaking and role-play',
      prompt: 'Practise the exchange aloud. Use the Chinese text as your speaking target.',
      target: '你好！谢谢！',
      pinyin: 'nǐ hǎo! xiè xie!',
      scaffold: 'A: 你好！ / B: 你好！',
    },
    {
      type: 'assessment',
      title: 'Check',
      prompt: 'Choose the best response to “你好！”',
      chinese: '你好',
      pinyin: 'nǐ hǎo',
      options: ['你好', '不客气', '多少钱'],
      answer: '你好',
      explanation: '你好 is a natural reciprocal greeting. Use 不客气 only to respond to thanks.',
    },
  ],
};

export const integratedLessons: Record<string, IntegratedLesson> = {
  greetings: greetingsLesson,
};

export const foundationUnitIds = [
  'foundation-pinyin',
  'foundation-tones',
  'foundation-tone-pairs',
  'foundation-first-sentence',
] as const;

const foundationLessons: IntegratedLesson[] = [
  {
    id:'foundation-pinyin',unitId:'foundation-pinyin',courseStage:'foundation',title:'Pinyin: initials and finals',
    objective:'Read a Pinyin syllable as an initial, final, and tone mark.',
    prerequisites:['No prior Mandarin required'],hskLevel:1,syllabusSource:'App-authored enrichment',reviewStatus:'draft',
    audio:{status:'unavailable',note:'Audio is unavailable; this unit teaches written Pinyin only.'},
    stages:[
      {type:'learn',title:'Syllable parts',prompt:'Look at the syllable mā.',chinese:'妈',pinyin:'mā',english:'mother',note:'m is the initial, a is the final, and the macron marks the first tone.'},
      {type:'choice',title:'Initial and final',prompt:'In mā, which letter is the initial?',options:['m','a','ā'],answer:'m',explanation:'m is the initial consonant; a is the final vowel.'},
      {type:'reading',title:'Read a syllable in context',prompt:'Read the character and Pinyin.',text:'妈',pinyin:'mā',question:'Which syllable is shown?',answer:'mā',explanation:'妈 is read mā, with the first tone.'},
      {type:'writing',title:'Write the Pinyin',prompt:'Type the tone-marked Pinyin for 妈.',target:'mā',pinyin:'mā',meaning:'mother',explanation:'The first tone is written with a macron: mā.'},
      {type:'speak',title:'Say the syllable',prompt:'Say mā aloud with a high, steady pitch. No recording is collected.',target:'妈',pinyin:'mā',scaffold:'Initial m + final a + first tone.'},
      {type:'listening',title:'Audio limitation',prompt:'There is no licensed recording. Use the printed syllable only; this is not listening practice.',script:'妈 mā',question:'Which syllable is printed?',options:['mā','mǎ','mà'],answer:'mā',explanation:'The printed first-tone form is mā. Authentic audio is not bundled.'},
      {type:'mission',title:'Real-life task',prompt:'Read one familiar name or word written in Pinyin.',actions:['Find the initial','Read the final','Notice the tone mark']},
      {type:'review',title:'Quick recall',prompt:'Recall the Pinyin for 妈.',chinese:'妈',pinyin:'mā',options:['mā','mǎ','mà'],answer:'mā',explanation:'妈 is mā, first tone.'},
    ],
  },
  {
    id:'foundation-tones',unitId:'foundation-tones',courseStage:'foundation',title:'The four tones and neutral tone',
    objective:'Match the four main tone marks and neutral tone to their written Pinyin forms.',
    prerequisites:['Complete Pinyin: initials and finals'],hskLevel:1,syllabusSource:'App-authored enrichment',reviewStatus:'draft',
    audio:{status:'unavailable',note:'Tone marks are shown in text; licensed audio examples are not included.'},
    stages:[
      {type:'learn',title:'Tone marks',prompt:'Compare the written syllables.',chinese:'mā má mǎ mà ma',pinyin:'first · second · third · fourth · neutral',english:'five written tone patterns',note:'Tone marks show lexical tone. The neutral tone has no tone mark.'},
      {type:'choice',title:'Tone recognition',prompt:'Which form carries the fourth-tone grave accent?',options:['mā','má','mà'],answer:'mà',explanation:'The fourth tone uses the falling mark: mà.'},
      {type:'reading',title:'Read tone marks',prompt:'Identify the tone patterns shown.',text:'mā · má · mǎ · mà · ma',pinyin:'first · second · third · fourth · neutral',question:'Which form has no tone mark?',answer:'ma',explanation:'The neutral-tone syllable is written without a tone mark.'},
      {type:'writing',title:'Tone-mark recall',prompt:'Type the Pinyin for the fourth-tone syllable.',target:'mà',pinyin:'mà',meaning:'fourth-tone syllable',explanation:'The fourth-tone mark is the grave accent: mà.'},
      {type:'speak',title:'Tone contour practice',prompt:'Say each written pattern slowly; use a qualified speaker or teacher for feedback.',target:'妈',pinyin:'mā · má · mǎ · mà · ma',scaffold:'High level · rising · low/dipping · falling · light/unstressed.'},
      {type:'listening',title:'Audio limitation',prompt:'No licensed recordings are available; the following is a visual tone-mark exercise only.',script:'mā · má · mǎ · mà · ma',question:'Which item is the neutral-tone form?',options:['mā','ma','mà'],answer:'ma',explanation:'ma is unmarked and represents the neutral tone in this written exercise.'},
      {type:'mission',title:'Real-life task',prompt:'Read Pinyin in a beginner dictionary without ignoring the tone marks.',actions:['Find the vowel carrying the tone mark','Name the written tone','Avoid treating tone marks as decoration']},
      {type:'review',title:'Quick recall',prompt:'Which written form has a second-tone rising mark?',chinese:'麻',pinyin:'má',options:['mā','má','mǎ'],answer:'má',explanation:'The acute accent marks the second tone: má.'},
    ],
  },
  {
    id:'foundation-tone-pairs',unitId:'foundation-tone-pairs',courseStage:'foundation',title:'Tone pairs and tone changes',
    objective:'Notice how a third-tone syllable may change in connected speech.',
    prerequisites:['Learn the four tone marks'],hskLevel:1,syllabusSource:'App-authored enrichment',reviewStatus:'draft',
    audio:{status:'unavailable',note:'No speaker recording is provided; this lesson explains a written pronunciation pattern.'},
    stages:[
      {type:'learn',title:'Third-tone sequence',prompt:'Read the written greeting 你好.',chinese:'你好',pinyin:'nǐ hǎo',english:'hello',note:'Both characters are written with third-tone marks. Before another third tone, the first is commonly pronounced with a rising contour; the spelling stays nǐ hǎo.'},
      {type:'choice',title:'Written tone marks',prompt:'How is the first syllable written?',options:['nǐ','ní','nì'],answer:'nǐ',explanation:'The standard Pinyin spelling is nǐ hǎo. Tone change in speech does not change the written tone mark.'},
      {type:'reading',title:'Read in context',prompt:'Read the greeting in Pinyin.',text:'你好',pinyin:'nǐ hǎo',question:'Which syllable comes first?',answer:'nǐ',explanation:'The sequence is nǐ followed by hǎo.'},
      {type:'writing',title:'Write the phrase',prompt:'Type the standard tone-marked Pinyin.',target:'nǐ hǎo',pinyin:'nǐ hǎo',meaning:'hello',explanation:'Write the underlying tones: nǐ hǎo.'},
      {type:'speak',title:'Speak the greeting',prompt:'Practise the connected-speech contour without changing the written Pinyin.',target:'你好',pinyin:'nǐ hǎo',scaffold:'Written form: third tone + third tone; first syllable often rises in connected speech.'},
      {type:'listening',title:'Audio limitation',prompt:'The app has no licensed recording, so this is not an audio tone-pair test.',script:'你好 nǐ hǎo',question:'How many syllables are in the Pinyin?',options:['One','Two','Three'],answer:'Two',explanation:'nǐ hǎo has two syllables. Listen to a qualified speaker when authentic audio is available.'},
      {type:'mission',title:'Real-life task',prompt:'Greet a person and keep the standard spelling in your notes.',actions:['Write 你好','Read nǐ hǎo','Notice the natural connected-speech contour']},
      {type:'review',title:'Quick recall',prompt:'Choose the correct spelling for “hello.”',chinese:'你好',pinyin:'nǐ hǎo',options:['nǐ hǎo','ní hào','nì hǎo'],answer:'nǐ hǎo',explanation:'The standard spelling is nǐ hǎo.'},
    ],
  },
  {
    id:'foundation-first-sentence',unitId:'foundation-first-sentence',courseStage:'foundation',title:'Build your first Mandarin sentence',
    objective:'Recognize a basic subject–verb–object sentence and identify its characters.',
    prerequisites:['Read basic Pinyin and tone marks'],hskLevel:1,syllabusSource:'App-authored enrichment',reviewStatus:'draft',
    audio:{status:'unavailable',note:'No audio recording is supplied for this sentence.'},
    stages:[
      {type:'learn',title:'Sentence model',prompt:'Read a basic subject–verb–object sentence.',chinese:'我喝水。',pinyin:'wǒ hē shuǐ.',english:'I drink water.',note:'我 is the subject, 喝 is the verb, and 水 is the object.'},
      {type:'choice',title:'Word order',prompt:'Which character means “I”?',options:['我','喝','水'],answer:'我',explanation:'我 means “I/me”; it comes before the verb in this sentence.'},
      {type:'reading',title:'Read for meaning',prompt:'Read the sentence and identify the action.',text:'我喝水。',pinyin:'wǒ hē shuǐ.',question:'What is the speaker doing?',answer:'Drinking water',explanation:'喝 means drink; 水 means water.'},
      {type:'writing',title:'Write from memory',prompt:'Type the Chinese sentence for “I drink water.”',target:'我喝水。',pinyin:'wǒ hē shuǐ.',meaning:'I drink water.',explanation:'The sentence is 我喝水。 Keep subject, verb, and object in that order.'},
      {type:'speak',title:'Say your first sentence',prompt:'Read the sentence aloud, then substitute another familiar object if you know one.',target:'我喝水。',pinyin:'wǒ hē shuǐ.',scaffold:'我 + verb + object.'},
      {type:'listening',title:'Audio limitation',prompt:'No licensed speaker audio is available; read the script as text, not as listening comprehension.',script:'我喝水。',question:'Who is drinking?',options:['I','You','Mother'],answer:'I',explanation:'我 means “I.” The sentence means “I drink water.”'},
      {type:'conversation',title:'Simple exchange',prompt:'Choose a natural response to “你喝水吗？”',options:['我喝水。','再见。','多少钱？'],answer:'我喝水。',explanation:'我喝水 answers the question with a simple subject–verb–object sentence.'},
      {type:'mission',title:'Real-life task',prompt:'Introduce one everyday action in Chinese.',actions:['Name who: 我','Choose a verb','Add an object if needed']},
      {type:'review',title:'Quick recall',prompt:'Which is the correct order for “I drink water”?',chinese:'我喝水。',pinyin:'wǒ hē shuǐ.',options:['我喝水。','喝我水。','水我喝。'],answer:'我喝水。',explanation:'The beginner model uses subject + verb + object.'},
    ],
  },
];

for (const lesson of foundationLessons) integratedLessons[lesson.id] = lesson;

const first15Seeds: Array<{
  id: string;
  title: string;
  objective: string;
  chinese: string;
  pinyin: string;
  english: string;
  grammar: string;
  contrast: string;
  reading: string;
  readingPinyin: string;
  question: string;
  answer: string;
  cultural: string;
  target: string;
  assessmentAnswer: string;
}> = [
  { id:'l1-pronunciation',title:'Sounds, Pinyin, and tones',objective:'Decode a Mandarin syllable with its initial, final, and tone.',chinese:'妈妈',pinyin:'māma',english:'mother',grammar:'Pinyin separates each syllable into an initial and final; mā uses the first tone.',contrast:'mā (mother) vs. ma (question particle)',reading:'妈妈好。',readingPinyin:'māma hǎo.',question:'Who is described here?',answer:'Mother',cultural:'Use 妈妈 in everyday family speech; avoid switching to English titles in Mandarin conversation.',target:'mā ma',assessmentAnswer:'māma'},
  { id:'l1-greetings',title:'Greetings and polite exchanges',objective:'Greet someone and respond politely.',chinese:'你好',pinyin:'nǐ hǎo',english:'hello',grammar:'你好 joins 你 (you) and 好 (good).',contrast:'谢谢 (thank you) vs. 不客气 (you’re welcome)',reading:'A：你好！ B：你好，谢谢。',readingPinyin:'A: nǐ hǎo! B: nǐ hǎo, xièxie.',question:'What does person B say after greeting?',answer:'Thank you',cultural:'A brief 你好 is appropriate for most neutral encounters.',target:'nǐ hǎo',assessmentAnswer:'nǐ hǎo'},
  { id:'l1-identity',title:'Name and personal identity',objective:'Give and ask for a name using 是 and 叫.',chinese:'我叫李明',pinyin:'Wǒ jiào Lǐ Míng',english:'My name is Li Ming',grammar:'我叫 + name means “I am called…”',contrast:'我叫李明 (My name is Li Ming) vs. 我是老师 (I am a teacher)',reading:'他叫李明。你呢？',readingPinyin:'Tā jiào Lǐ Míng. Nǐ ne?',question:'What is the person’s name?',answer:'Li Ming',cultural:'In Mandarin, ask 你叫什么名字？ when a simple name exchange is appropriate.',target:'wǒ jiào',assessmentAnswer:'我叫'},
  { id:'l1-numbers',title:'Numbers and contact details',objective:'Understand numbers and ask a simple age or number question.',chinese:'二十三',pinyin:'èr shí sān',english:'23',grammar:'Use number words in tens: 十 + unit; add the unit before 十 for 23.',contrast:'几 (which/how many) vs. 多少 (how many/how much)',reading:'我二十三岁。',readingPinyin:'Wǒ èr shí sān suì.',question:'How old is the speaker?',answer:'23',cultural:'For phone numbers, read digits clearly and confirm each number when needed.',target:'èr shí sān',assessmentAnswer:'二十三'},
  { id:'l1-family',title:'Family and people',objective:'Name family members and use possessive 的.',chinese:'我的妈妈',pinyin:'wǒ de māma',english:'my mother',grammar:'Possessor + 的 + noun expresses “my mother.”',contrast:'妈妈 (mother) vs. 我的妈妈 (my mother)',reading:'他有爸爸和妈妈。',readingPinyin:'Tā yǒu bàba hé māma.',question:'Who does the sentence mention?',answer:'A father and mother',cultural:'Family titles are important: 明确 who and the relationship is useful in conversation.',target:'wǒ de māma',assessmentAnswer:'我的妈妈'},
  { id:'l1-time',title:'Calendar and daily time',objective:'Ask and answer a basic time or date question.',chinese:'今天几号',pinyin:'jīntiān jǐ hào',english:'What is today’s date?',grammar:'今天 (today) comes before the question; 几号 asks for a date number.',contrast:'今天 (today) vs. 明天 (tomorrow)',reading:'今天星期五，三点。',readingPinyin:'Jīntiān xīngqīwǔ, sān diǎn.',question:'What is today called in the sentence?',answer:'Friday',cultural:'Keep Chinese dates in year-month-day order in writing.',target:'jīn tiān',assessmentAnswer:'今天'},
  { id:'l1-routine',title:'Daily routines and habits',objective:'Place a time phrase before a routine verb.',chinese:'每天学习',pinyin:'měitiān xuéxí',english:'study every day',grammar:'Time phrase + subject/verb: 每天 + learning activity.',contrast:'每天 (every day) vs. 常常 (often)',reading:'我每天上午工作。',readingPinyin:'Wǒ měitiān shàngwǔ gōngzuò.',question:'When does the speaker work?',answer:'Every morning',cultural:'Time words are commonly placed before the verb in Mandarin.',target:'měi tiān',assessmentAnswer:'每天'},
  { id:'l1-food',title:'Food, drink, and preferences',objective:'Express a preference and make a simple request.',chinese:'我喜欢茶',pinyin:'wǒ xǐhuan chá',english:'I like tea',grammar:'喜欢 before a noun or verb: 喜欢 + tea.',contrast:'喜欢 (like) vs. 不喜欢 (don’t like)',reading:'你喜欢喝茶还是咖啡？',readingPinyin:'Nǐ xǐhuan hē chá háishi kāfēi?',question:'Which drinks are offered?',answer:'Tea or coffee',cultural:'Polite preference answers can be brief; 还是 presents a choice.',target:'wǒ xǐhuan chá',assessmentAnswer:'我喜欢茶'},
  { id:'l1-places',title:'Home, school, and public places',objective:'Identify a place and say where something is.',chinese:'在学校',pinyin:'zài xuéxiào',english:'at school',grammar:'在 marks location: 在 + place.',contrast:'在学校 (at school) vs. 去学校 (go to school)',reading:'书在桌子上。',readingPinyin:'Shū zài zhuōzi shàng.',question:'Where is the book?',answer:'On the desk',cultural:'Use location words like 上、下 and 里 to specify position naturally.',target:'zài xué xiào',assessmentAnswer:'在学校'},
  { id:'l1-weather',title:'Weather and basic descriptions',objective:'Describe weather and use 很 in a linking sentence.',chinese:'天气很好',pinyin:'tiānqì hěn hǎo',english:'The weather is good',grammar:'Adjectives can directly describe a noun: 天气很好.',contrast:'好天气 (good weather) vs. 天气很好 (the weather is good)',reading:'今天不冷，也不热。',readingPinyin:'Jīntiān bú lěng, yě bú rè.',question:'How is the weather?',answer:'Not cold, not hot',cultural:'天气很好 is a common small-talk opening.',target:'tiān qì hěn hǎo',assessmentAnswer:'天气很好'},
  { id:'l1-questions',title:'Questions and clarification',objective:'Ask who, what, where, and when questions.',chinese:'你去哪儿',pinyin:'nǐ qù nǎr',english:'Where are you going?',grammar:'哪儿 is a where-word; place it where the answer would go.',contrast:'什么 (what) vs. 哪儿 (where)',reading:'你什么时候来？我明天来。',readingPinyin:'Nǐ shénme shíhou lái? Wǒ míngtiān lái.',question:'When will the person come?',answer:'Tomorrow',cultural:'Use 呢 to follow up: 你呢？',target:'nǐ qù nǎr',assessmentAnswer:'你去哪儿'},
  { id:'l1-requests',title:'Simple requests and choices',objective:'Make a polite request and offer a choice.',chinese:'请再说一遍',pinyin:'qǐng zài shuō yí biàn',english:'Please say it again',grammar:'请 marks politeness; 再说一遍 means say it one more time.',contrast:'再说一次 vs. 请再说一遍',reading:'可以再说一遍吗？',readingPinyin:'Kěyǐ zài shuō yí biàn ma?',question:'What request is being made?',answer:'Say it again',cultural:'请 and 可以吗 add politeness without sounding overly formal.',target:'qǐng zài shuō yí biàn',assessmentAnswer:'请再说一遍'},
  { id:'l1-transport',title:'Getting around',objective:'Ask for a destination and use 去 or 来.',chinese:'我去学校',pinyin:'wǒ qù xuéxiào',english:'I am going to school',grammar:'去 indicates movement away toward a destination.',contrast:'来学校 (come to school) vs. 去学校 (go to school)',reading:'你坐火车去北京吗？',readingPinyin:'Nǐ zuò huǒchē qù Běijīng ma?',question:'How is the person travelling?',answer:'By train',cultural:'Name both transport and destination to make directions clear.',target:'wǒ qù xué xiào',assessmentAnswer:'我去学校'},
  { id:'l1-study',title:'Learning and classroom language',objective:'Discuss learning goals and ask to repeat or clarify.',chinese:'我想学习汉语',pinyin:'wǒ xiǎng xuéxí Hànyǔ',english:'I want to learn Chinese',grammar:'想 expresses intention or desire before a verb.',contrast:'会 (can due to ability) vs. 想 (want)',reading:'老师说：请再说一遍。',readingPinyin:'Lǎoshī shuō: qǐng zài shuō yí biàn.',question:'What instruction does the teacher give?',answer:'Please say it again',cultural:'Please is often delivered by 请 + verb in learning situations.',target:'wǒ xiǎng xué xí hàn yǔ',assessmentAnswer:'我想学习汉语'},
  { id:'l1-checkpoint',title:'HSK 1 integrated checkpoint',objective:'Combine greetings, identity, numbers, places, and requests.',chinese:'你好，我叫安娜',pinyin:'nǐ hǎo, wǒ jiào Ānnà',english:'Hello, my name is Anna',grammar:'A greeting can be followed by 我叫 + name.',contrast:'我叫安娜 (I am Anna) vs. 我是安娜 (I am Anna)',reading:'你好！我叫安娜。我在学校。',readingPinyin:'Nǐ hǎo! Wǒ jiào Ānnà. Wǒ zài xuéxiào.',question:'Where is Anna?',answer:'At school',cultural:'A short self-introduction is useful in both work and social settings.',target:'nǐ hǎo, wǒ jiào ān nà',assessmentAnswer:'你好，我叫安娜'},
];

const laterUnitSeeds = [
  {id:'l2-review',hanzi:'复习',pinyin:'fùxí',meaning:'to review',example:'先复习，再学习新词。',examplePinyin:'xiān fùxí, zài xuéxí xīn cí.',grammarDistractor:'先学习，再复习。',pragmatics:'先…再… helps make the order of steps clear.'},
  {id:'l2-appointments',hanzi:'见面',pinyin:'jiànmiàn',meaning:'to meet in person',example:'我们星期五下午三点见面。',examplePinyin:'wǒmen xīngqīwǔ xiàwǔ sān diǎn jiànmiàn.',grammarDistractor:'我们见面星期五下午三点。',pragmatics:'Confirm the day and time clearly when making an arrangement.'},
  {id:'l2-shopping',hanzi:'便宜',pinyin:'piányi',meaning:'inexpensive',example:'这件衣服比那件便宜一点儿。',examplePinyin:'zhè jiàn yīfu bǐ nà jiàn piányi yìdiǎnr.',grammarDistractor:'这件衣服比那件一点儿便宜。',pragmatics:'Ask about price and compare options politely before deciding.'},
  {id:'l2-directions',hanzi:'车站',pinyin:'chēzhàn',meaning:'station',example:'从学校到车站怎么走？',examplePinyin:'cóng xuéxiào dào chēzhàn zěnme zǒu?',grammarDistractor:'到车站从怎么走学校？',pragmatics:'State your starting point and destination when asking for directions.'},
  {id:'l2-health',hanzi:'不舒服',pinyin:'bù shūfu',meaning:'to feel unwell',example:'我有点儿不舒服，应该休息一下。',examplePinyin:'wǒ yǒudiǎnr bù shūfu, yīnggāi xiūxi yíxià.',grammarDistractor:'我不舒服有点儿，应该一下休息。',pragmatics:'Use a simple symptom description and seek qualified medical help when needed.'},
  {id:'l2-hobbies',hanzi:'一起',pinyin:'yìqǐ',meaning:'together',example:'你要不要和我一起去看电影？',examplePinyin:'nǐ yào bu yào hé wǒ yìqǐ qù kàn diànyǐng?',grammarDistractor:'你一起和我去看电影要不要？',pragmatics:'要不要… is a friendly way to invite someone; accept or decline clearly.'},
  {id:'l2-travel',hanzi:'等车',pinyin:'děng chē',meaning:'to wait for a vehicle',example:'我们正在车站等车。',examplePinyin:'wǒmen zhèngzài chēzhàn děng chē.',grammarDistractor:'我们车站正在等车。',pragmatics:'正在 marks an action in progress; confirm the correct stop before boarding.'},
  {id:'l2-comparisons',hanzi:'高一点儿',pinyin:'gāo yìdiǎnr',meaning:'a little taller',example:'弟弟比哥哥高一点儿。',examplePinyin:'dìdi bǐ gēge gāo yìdiǎnr.',grammarDistractor:'弟弟高一点儿比哥哥。',pragmatics:'Compare respectfully; avoid unnecessary comments about someone’s body.'},
  {id:'l2-experiences',hanzi:'去过',pinyin:'qù guo',meaning:'have been to',example:'你去过北京吗？',examplePinyin:'nǐ qù guo Běijīng ma?',grammarDistractor:'你过北京去吗？',pragmatics:'过 marks experience; answer with a relevant personal experience.'},
  {id:'l2-weather',hanzi:'下雨',pinyin:'xiàyǔ',meaning:'to rain',example:'如果明天下雨，我们就不去公园。',examplePinyin:'rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù gōngyuán.',grammarDistractor:'如果下雨明天，就公园我们不去。',pragmatics:'如果…就… links a condition and its result.'},
  {id:'l2-home',hanzi:'放着',pinyin:'fàngzhe',meaning:'to be placed and remain',example:'桌子上放着一本书。',examplePinyin:'zhuōzi shàng fàngzhe yì běn shū.',grammarDistractor:'桌子上放一本书着。',pragmatics:'着 can describe a continuing state; add the location for clarity.'},
  {id:'l2-work-study',hanzi:'一边…一边…',pinyin:'yìbiān…yìbiān…',meaning:'while doing one thing, do another',example:'她一边听音乐，一边做作业。',examplePinyin:'tā yìbiān tīng yīnyuè, yìbiān zuò zuòyè.',grammarDistractor:'她听一边音乐，一边做作业。',pragmatics:'Use 一边…一边… for two simultaneous activities.'},
  {id:'l2-stories',hanzi:'后来',pinyin:'hòulái',meaning:'later; afterwards',example:'我先买票，后来坐火车回家。',examplePinyin:'wǒ xiān mǎi piào, hòulái zuò huǒchē huí jiā.',grammarDistractor:'后来我先买票，先坐火车后来回家。',pragmatics:'后来 helps move a story forward in time.'},
  {id:'l2-messages',hanzi:'欢迎',pinyin:'huānyíng',meaning:'to welcome',example:'欢迎你星期六来我家。',examplePinyin:'huānyíng nǐ xīngqīliù lái wǒ jiā.',grammarDistractor:'你来欢迎星期六我家。',pragmatics:'State the invitation’s time and place so the other person can respond.'},
  {id:'l2-checkpoint',hanzi:'因为…所以…',pinyin:'yīnwèi…suǒyǐ…',meaning:'because…therefore…',example:'因为下雨，所以我们坐车去。',examplePinyin:'yīnwèi xiàyǔ, suǒyǐ wǒmen zuò chē qù.',grammarDistractor:'所以因为下雨，我们去坐车。',pragmatics:'Because/reason commonly comes before the result.'},
  {id:'l3-home-community',hanzi:'小区',pinyin:'xiǎoqū',meaning:'residential community',example:'我家附近的小区很安静。',examplePinyin:'wǒ jiā fùjìn de xiǎoqū hěn ānjìng.',grammarDistractor:'我家小区附近很安静的。',pragmatics:'Use specific place words to describe where you live.'},
  {id:'l3-education',hanzi:'练习',pinyin:'liànxí',meaning:'to practise',example:'他每天练习写汉字。',examplePinyin:'tā měitiān liànxí xiě Hànzì.',grammarDistractor:'他练习每天汉字写。',pragmatics:'A regular short practice routine is easier to maintain than cramming.'},
  {id:'l3-work',hanzi:'负责',pinyin:'fùzé',meaning:'to be responsible for',example:'她负责安排会议。',examplePinyin:'tā fùzé ānpái huìyì.',grammarDistractor:'她安排负责会议。',pragmatics:'Use clear, respectful language to describe responsibilities at work.'},
  {id:'l3-nature',hanzi:'环境',pinyin:'huánjìng',meaning:'environment; surroundings',example:'这里的环境比以前安静多了。',examplePinyin:'zhèlǐ de huánjìng bǐ yǐqián ānjìng duō le.',grammarDistractor:'这里环境以前比安静多了的。',pragmatics:'Describe changes with a clear comparison point.'},
  {id:'l3-food-culture',hanzi:'饺子',pinyin:'jiǎozi',meaning:'dumplings',example:'春节时，家人常常一起包饺子。',examplePinyin:'Chūnjié shí, jiārén chángcháng yìqǐ bāo jiǎozi.',grammarDistractor:'家人春节饺子包一起常常时。',pragmatics:'Food traditions vary by family and region; ask rather than assume.'},
  {id:'l3-social',hanzi:'邻居',pinyin:'línjū',meaning:'neighbour',example:'新邻居很热情，我们常常聊天。',examplePinyin:'xīn línjū hěn rèqíng, wǒmen chángcháng liáotiān.',grammarDistractor:'新邻居聊天热情很常常我们。',pragmatics:'A friendly greeting is a natural way to begin a neighbourly exchange.'},
  {id:'l3-travel',hanzi:'行李',pinyin:'xíngli',meaning:'luggage',example:'请把行李放在这里。',examplePinyin:'qǐng bǎ xíngli fàng zài zhèlǐ.',grammarDistractor:'请行李把这里放在。',pragmatics:'Ask before moving another traveller’s belongings.'},
  {id:'l3-health',hanzi:'习惯',pinyin:'xíguàn',meaning:'habit',example:'早睡早起是一个好习惯。',examplePinyin:'zǎo shuì zǎo qǐ shì yí ge hǎo xíguàn.',grammarDistractor:'早睡早起一个习惯好是。',pragmatics:'Advice is more considerate when phrased as a suggestion, not a diagnosis.'},
  {id:'l3-plans',hanzi:'决定',pinyin:'juédìng',meaning:'to decide',example:'我们决定下星期出发。',examplePinyin:'wǒmen juédìng xià xīngqī chūfā.',grammarDistractor:'我们下星期出发决定。',pragmatics:'Confirm plans with the people affected by the decision.'},
  {id:'l3-description',hanzi:'方便',pinyin:'fāngbiàn',meaning:'convenient',example:'这家商店离我家很近，买东西很方便。',examplePinyin:'zhè jiā shāngdiàn lí wǒ jiā hěn jìn, mǎi dōngxi hěn fāngbiàn.',grammarDistractor:'这家商店很方便离我家近买东西。',pragmatics:'Describe a place with a useful detail such as distance or opening hours.'},
  {id:'l3-narration',hanzi:'突然',pinyin:'tūrán',meaning:'suddenly',example:'我们走到路口时，突然下起雨来。',examplePinyin:'wǒmen zǒu dào lùkǒu shí, tūrán xià qǐ yǔ lái.',grammarDistractor:'突然我们时走到路口下起雨来。',pragmatics:'Use time markers to help listeners follow an event sequence.'},
  {id:'l3-opinions',hanzi:'认为',pinyin:'rènwéi',meaning:'to think; to consider',example:'我认为每天读一点儿中文很有用。',examplePinyin:'wǒ rènwéi měitiān dú yìdiǎnr Zhōngwén hěn yǒuyòng.',grammarDistractor:'每天认为我读中文一点儿很有用。',pragmatics:'Support an opinion with a brief reason or example.'},
  {id:'l3-reading',hanzi:'主要',pinyin:'zhǔyào',meaning:'main; chiefly',example:'这篇文章主要介绍一个中国城市。',examplePinyin:'zhè piān wénzhāng zhǔyào jièshào yí ge Zhōngguó chéngshì.',grammarDistractor:'这篇文章介绍主要一个中国城市。',pragmatics:'Look for repeated ideas and topic sentences to identify a text’s main point.'},
  {id:'l3-writing-speaking',hanzi:'计划',pinyin:'jìhuà',meaning:'plan; to plan',example:'我计划每天用中文写几句话。',examplePinyin:'wǒ jìhuà měitiān yòng Zhōngwén xiě jǐ jù huà.',grammarDistractor:'我每天中文几句话计划用写。',pragmatics:'Short, clear messages are useful when sharing a plan.'},
  {id:'l3-mock',hanzi:'根据',pinyin:'gēnjù',meaning:'according to; based on',example:'请根据短文回答问题。',examplePinyin:'qǐng gēnjù duǎnwén huídá wèntí.',grammarDistractor:'请短文根据问题回答。',pragmatics:'Base answers on the provided text rather than guessing.'},
];

for (const seed of laterUnitSeeds) {
  const level = Number(seed.id.charAt(1)) as 2|3;
  const unit = courseMap[level-1].units.find(item => item.id === seed.id);
  if (!unit) continue;
  const grammar = unit.grammar[0] ?? 'Sentence order';
  const answer = seed.example;
  const explanation = `${unit.goal} ${grammar}. Example: ${seed.example} (${seed.examplePinyin})`;
  integratedLessons[seed.id] = {
    id: seed.id,
    unitId: seed.id,
    title: unit.title,
    objective: unit.goal,
    prerequisites: [`Complete the HSK ${level-1} pathway`, 'Review the Pinyin and vocabulary introduced in this unit'],
    hskLevel: level,
    syllabusSource: 'App-authored enrichment',
    reviewStatus: 'draft',
    audio: {status:'unavailable',note:'No licensed recording is included. This lesson provides text scripts only.'},
    stages: [
      {type:'learn',title:'Vocabulary',prompt:`Learn this unit word in a sentence. Grammar focus: ${grammar}.`,chinese:seed.hanzi,pinyin:seed.pinyin,english:seed.meaning,note:explanation},
      {type:'choice',title:'Vocabulary retrieval',prompt:`What does ${seed.hanzi} mean?`,options:[seed.meaning,'to buy a ticket','to be late'],answer:seed.meaning,explanation:`${seed.hanzi} (${seed.pinyin}) means “${seed.meaning}.”`},
      {type:'choice',title:'Grammar and sentence building',prompt:`Which sentence best demonstrates this unit’s grammar target: ${grammar}?`,options:[seed.example,seed.grammarDistractor,'我喜欢学习汉语。'],answer:seed.example,explanation},
      {type:'reading',title:'Reading',prompt:'Read the short example and answer its meaning.',text:seed.example,pinyin:seed.examplePinyin,question:'Which sentence did you read?',answer,explanation:`Read the sentence aloud: ${seed.example} (${seed.examplePinyin}).`},
      {type:'writing',title:'Writing and character recall',prompt:'Write the target phrase from memory, then compare its characters.',target:seed.hanzi,pinyin:seed.pinyin,meaning:seed.meaning,explanation:`The written target is ${seed.hanzi}. Stroke order for this full word is not yet animated.`},
      {type:'listening',title:'Listening script',prompt:'Audio is unavailable. Use the script as reading and dictation preparation, not as an audio comprehension claim.',script:seed.example,question:'Which sentence is the target example?',options:[seed.example,seed.grammarDistractor,'你好'],answer:seed.example,explanation:`The text script is ${seed.example}. A licensed speaker recording is still required for listening practice.`},
      {type:'speak',title:'Speaking prompt',prompt:'Read the sentence aloud, then make one substitution of your own.',target:seed.example,pinyin:seed.examplePinyin,scaffold:`Model: ${seed.example} / Your turn: replace one detail.`},
      {type:'conversation',title:'Conversation practice',prompt:'Choose the response that best continues the unit exchange.',options:[seed.example,seed.grammarDistractor,'再见。'],answer:seed.example,explanation:`This unit practices “${seed.meaning}.” ${seed.pragmatics}`},
      {type:'learn',title:'Culture and pragmatics',prompt:'Notice the usage context.',chinese:seed.hanzi,pinyin:seed.pinyin,english:seed.meaning,note:seed.pragmatics},
      {type:'mission',title:'Real-life task',prompt:`Mission: ${unit.goal}`,actions:[`Use the expression: ${seed.hanzi}`,`Read the example: ${seed.example}`,`Apply the pragmatic note: ${seed.pragmatics}`]},
      {type:'assessment',title:'Unit check',prompt:`Select the meaning of ${seed.hanzi}.`,chinese:seed.hanzi,pinyin:seed.pinyin,options:[seed.meaning,'to buy a ticket','to be late'],answer:seed.meaning,explanation:`${seed.hanzi} means “${seed.meaning}.”`},
      {type:'review',title:'Spaced retrieval',prompt:'Recall the meaning before revealing it.',chinese:seed.hanzi,pinyin:seed.pinyin,options:[seed.meaning,'to buy a ticket','I do not remember'],answer:seed.meaning,explanation:`${seed.hanzi} (${seed.pinyin}) means “${seed.meaning}.”`},
    ],
  };
}

for (const seed of first15Seeds) {
  integratedLessons[seed.id] = {
    id: seed.id,
    unitId: seed.id,
    title: seed.title,
    objective: seed.objective,
    prerequisites: ['Recognize the target Han characters', 'Hear and read basic Pinyin tone marks'],
    hskLevel: 1,
    syllabusSource: 'HSK 3.0 syllabus',
    reviewStatus: 'draft',
    audio: { status:'unavailable', note:'Native audio is not included. Text-only practice must not claim native-speaker pronunciation.' },
    stages: [
      { type:'learn', title:'Vocabulary', prompt:'Learn the target phrase.', chinese:seed.chinese, pinyin:seed.pinyin, english:seed.english, note:`Character and Pinyin: ${seed.pinyin}.` },
      { type:'learn', title:'Characters and handwriting', prompt:'Notice the character form and practise in order.', chinese:seed.chinese, pinyin:seed.pinyin, english:seed.english, note:'Trace slowly on paper or in a character-writing app. Review each radical and stroke direction before recall.' },
      { type:'choice', title:'Tone-mark awareness', prompt:`Which Pinyin is written for ${seed.chinese}?`, chinese:seed.chinese, pinyin:seed.pinyin, options:[seed.pinyin,'Pinyin with no tone marks','A different tone pattern'], answer:seed.pinyin, explanation:`The target is written ${seed.pinyin}. Written tone marks do not replace listening to authentic speech.` },
      { type:'choice', title:'Grammar', prompt:`Choose the correct form for this pattern: ${seed.grammar}`, options:[seed.chinese, seed.contrast, seed.assessmentAnswer], answer:seed.assessmentAnswer, explanation:seed.grammar },
      { type:'reading', title:'Reading', prompt:'Read the short text and answer the question.', text:seed.reading, pinyin:seed.readingPinyin, question:seed.question, answer:seed.answer, explanation:`The text supports the answer: ${seed.answer}.` },
      { type:'speak', title:'Speaking and role-play', prompt:'Say the phrase clearly, then repeat it with a partner or the AI tutor.', target:seed.target, pinyin:seed.pinyin, scaffold:`A: ${seed.chinese}  /  B: ${seed.assessmentAnswer}` },
      { type:'learn', title:'Cultural pragmatics', prompt:'Choose an appropriate real-life response.', chinese:seed.chinese, pinyin:seed.pinyin, english:seed.english, note:seed.cultural },
      { type:'assessment', title:'Unit assessment', prompt:`Choose the correct phrase for “${seed.english}.”`, chinese:seed.chinese, pinyin:seed.pinyin, options:[seed.assessmentAnswer, seed.contrast, '暂无'], answer:seed.assessmentAnswer, explanation:`${seed.assessmentAnswer} is the correct written form for ${seed.english}.` },
      { type:'writing', title:'Handwriting and recall', prompt:'Practise writing the target on paper, then type it from memory to check the form.', target:seed.chinese, pinyin:seed.pinyin, meaning:seed.english, explanation:`The target is ${seed.chinese}. Trace carefully and check character components; digital stroke-order feedback is not included yet.` },
      { type:'listening', title:'Listening script', prompt:'Native-speaker audio is unavailable. Read this licensed-audio-free text script and answer the comprehension question as a transcript exercise.', script:seed.reading, question:seed.question, options:[seed.answer, 'Asking the price', 'Saying goodbye'], answer:seed.answer, explanation:`The written script supports “${seed.answer}.” This is reading comprehension, not an audio listening test.` },
      { type:'conversation', title:'Conversation practice', prompt:'Choose the response that best fits the everyday exchange.', options:[seed.assessmentAnswer, seed.contrast, '多少钱？'], answer:seed.assessmentAnswer, explanation:`Use ${seed.assessmentAnswer} in this unit’s scenario. ${seed.cultural}` },
      { type:'mission', title:'Real-life mission', prompt:`Mission: use Mandarin to ${seed.objective.toLowerCase()}`, actions:[`Say or write: ${seed.chinese}`, `Understand: ${seed.english}`, `Check the usage note: ${seed.cultural}`] },
      { type:'review', title:'Spaced retrieval', prompt:'Recall the target phrase before revealing its meaning.', chinese:seed.chinese, pinyin:seed.pinyin, options:[seed.english, seed.contrast, 'I do not remember yet'], answer:seed.english, explanation:`${seed.chinese} means ${seed.english}. Completed lesson vocabulary is also placed into the local review queue.` },
    ],
  };
}

export function validateIntegratedLesson(lesson: IntegratedLesson): string[] {
  const errors: string[] = [];
  if (!lesson.objective.trim()) errors.push('A measurable objective is required');
  if (lesson.stages.length < 5) errors.push('An integrated lesson needs at least five practice stages');
  if (!lesson.audio.note.trim()) errors.push('Audio status and policy note are required');
  if (lesson.reviewStatus === 'educator_reviewed' && !lesson.syllabusSource) {
    errors.push('Educator-reviewed content also needs syllabus provenance');
  }
  return errors;
}
