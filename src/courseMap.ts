export type CourseUnit = { id: string; title: string; goal: string; grammar: string[]; skills: string[]; assessment: string };
export type CourseLevel = { level: 1 | 2 | 3; name: string; outcomes: string[]; units: CourseUnit[] };

const unit = (id:string,title:string,goal:string,grammar:string[],skills=['listen','speak','read','write']):CourseUnit => ({id,title,goal,grammar,skills,assessment:'Vocabulary recall, a listening check, a short guided response, and a cumulative checkpoint.'});

export const courseMap: CourseLevel[] = [
 {level:1,name:'HSK 1 · Foundations',outcomes:['Exchange basic personal information','Handle common everyday greetings and requests','Understand simple times, numbers, places, and descriptions','Read and write short, familiar sentences'],units:[
  unit('l1-pronunciation','Sounds, Pinyin, and tones','Recognize initials, finals, tone contours, and syllable structure',['Pinyin initials and finals','Four tones and neutral tone','Tone change awareness']),
  unit('l1-greetings','Greetings and polite exchanges','Greet people, thank them, apologize, and say goodbye',['你好、谢谢、对不起','吗 yes/no questions']),
  unit('l1-identity','Name and personal identity','Give and ask for name, nationality, and language',['是 identity sentences','叫 naming','也 and 都']),
  unit('l1-numbers','Numbers and contact details','Recognize numbers, ages, and simple phone digits',['Numbers','几 and 多少','岁']),
  unit('l1-family','Family and people','Name family members and describe simple relationships',['Possessive 的','Plural 们','有 possession']),
  unit('l1-time','Calendar and daily time','Ask and answer about dates, weekdays, and clock time',['Time word order','点、分、星期','今天/明天']),
  unit('l1-routine','Daily routines and habits','Describe simple routines and frequency',['Time before verb','常常/每天','在 location/action']),
  unit('l1-food','Food, drink, and preferences','Name common food and express a basic preference',['喜欢 and 不喜欢','要 requests','Measure words 个/杯']),
  unit('l1-places','Home, school, and public places','Identify familiar places and where things are',['在 location','这/那','的 possession']),
  unit('l1-weather','Weather and basic descriptions','Describe simple weather, colors, size, and condition',['Adjective predicates','很 as linking adverb','不 negation']),
  unit('l1-questions','Questions and clarification','Ask who, what, where, when, and why',['谁/什么/哪儿/什么时候/为什么','呢 follow-up','吗 questions']),
  unit('l1-requests','Simple requests and choices','Ask for help, make a choice, and respond politely',['请','可以吗','还是 choices']),
  unit('l1-transport','Getting around','Understand simple transport and destination exchanges',['去/来','到 destinations','跟 and 和']),
  unit('l1-study','Learning and classroom language','Follow simple classroom instructions and discuss study',['会 ability','想 intention','请再说一遍']),
  unit('l1-checkpoint','HSK 1 integrated checkpoint','Complete beginner listening, reading, writing, and speaking tasks',['Review of HSK 1 structures'])
 ]},
 {level:2,name:'HSK 2 · Everyday communication',outcomes:['Describe routine experiences and plans','Compare people and things in familiar contexts','Make arrangements, invitations, and simple explanations','Understand short conversations and practical notices'],units:[
  unit('l2-review','Fluency bridge and tone review','Retrieve foundational phrases accurately',['Question review','Tone pairs','Sentence order']),
  unit('l2-appointments','Appointments and schedules','Arrange a time and explain availability',['先…再…','以后/以前','的时候']),
  unit('l2-shopping','Shopping and prices','Ask prices, quantities, sizes, and make purchases',['Measure words','太…了','一点儿']),
  unit('l2-directions','Directions and locations','Ask for and follow simple directions',['从…到…','离','往']),
  unit('l2-health','Health and feelings','Describe simple symptoms and feelings',['身体/感觉','有点儿','应该']),
  unit('l2-hobbies','Hobbies and invitations','Discuss interests, invite, accept, and decline',['喜欢/感兴趣','一起','要不要']),
  unit('l2-travel','Travel and transport plans','Make a simple trip plan and handle transport',['正在','就/才','怎么去']),
  unit('l2-comparisons','Comparing people and things','Compare quality, quantity, and preference',['比 comparisons','没有那么','最']),
  unit('l2-experiences','Past events and experiences','Describe completed actions and experiences',['了 completion','过 experience','已经…了']),
  unit('l2-weather','Weather, seasons, and plans','Connect weather descriptions to plans',['因为…所以…','如果…就…','虽然…但是…']),
  unit('l2-home','Home and daily tasks','Describe rooms, possessions, and simple chores',['着 state','把 introductory exposure','先…然后…']),
  unit('l2-work-study','Study and work routines','Describe responsibilities and recent activity',['正在…呢','一边…一边…','得 complements']),
  unit('l2-stories','Short narratives','Sequence a short familiar story',['后来','然后','结果']),
  unit('l2-messages','Messages and practical notices','Read and write a short invitation or message',['Time/place sequencing','请/别 requests','是…的 introductory']),
  unit('l2-checkpoint','HSK 2 integrated checkpoint','Handle everyday listening, reading, writing, and speaking tasks',['Review of HSK 1–2 structures'])
 ]},
 {level:3,name:'HSK 3 · Independent everyday Mandarin',outcomes:['Handle more varied daily, study, travel, and work situations','Understand connected speech and short graded texts','Give reasons, describe changes, and narrate experiences','Write connected short messages and speak with less support'],units:[
  unit('l3-home-community','Home and community life','Describe living arrangements, neighborhood, and services',['把 construction','除了…以外','越来越']),
  unit('l3-education','Courses, study, and learning experiences','Explain study plans, progress, and challenges',['对…感兴趣','不仅…而且…','一边…一边…']),
  unit('l3-work','Workplace communication','Discuss duties, schedules, and work experiences',['被 introductory awareness','如果…的话','只要…就…']),
  unit('l3-nature','Nature, seasons, and environment','Describe climate, scenery, and environmental conditions',['比起','因此','虽然…仍然…']),
  unit('l3-food-culture','Food culture and customs','Discuss dishes, preferences, and simple customs',['除了…还…','不但…还…','对…来说']),
  unit('l3-social','Modern life and social interaction','Understand common social situations and everyday services',['一…就…','既然…就…','无论…都…']),
  unit('l3-travel','Travel problems and solutions','Ask for help and explain travel issues',['把 with objects','差点儿','来得及/来不及']),
  unit('l3-health','Health, advice, and wellbeing','Describe a problem and understand simple advice',['最好','应该/必须','如果…就…']),
  unit('l3-plans','Plans, decisions, and changes','Explain plans, reasons, and changed circumstances',['原来','后来','于是']),
  unit('l3-description','People, objects, and places in detail','Give a connected description and comparison',['结果 complements','又…又…','跟…一样']),
  unit('l3-narration','Narrating an event','Tell a short event with clear sequence and outcome',['起初/后来/最后','一边…一边…','把/被 recognition']),
  unit('l3-opinions','Opinions and reasons','State and support a simple opinion',['我认为','因为…所以…','虽然…但是…']),
  unit('l3-reading','Reading graded informational texts','Find main idea, detail, sequence, and inference',['Discourse connectors','Reference words','Context clues'],['read','listen','write']),
  unit('l3-writing-speaking','Connected writing and speaking','Write a short message and deliver a prepared account',['Topic-comment review','Paragraph sequencing','Self-correction']),
  unit('l3-mock','HSK 3 integrated mock assessment','Complete timed listening, reading, writing, and speaking practice',['Cumulative HSK 1–3 review'])
 ]}
];

export const courseTotals = { levels: courseMap.length, units: courseMap.reduce((sum, level) => sum + level.units.length, 0), syllabus: 'HSK 3.0 syllabus published November 2025; implementation July 2026' };
