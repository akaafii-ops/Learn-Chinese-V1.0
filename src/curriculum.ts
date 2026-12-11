export type Word = { hanzi: string; pinyin: string; meaning: string; options: string[] };
export type Lesson = { id: string; title: string; subtitle: string; minutes: number; icon: string; color: string; prompt: string; words: Word[]; hsk: number };
import { integratedLessons } from './lessonContent';

const colors = ['#D9F4EA','#FFF0CD','#FDE1DC','#E9E2FF','#DDEAFF'];
const makeLesson = (id:string,title:string,subtitle:string,hanzi:string,pinyin:string,meaning:string,options:string[],hsk=1):Lesson => ({id,title,subtitle,minutes:5,icon:hanzi[0],color:colors[id.length%colors.length],prompt:`What does ${hanzi} mean?`,words:[{hanzi,pinyin,meaning,options}],hsk});

export const lessons: Lesson[] = [
 makeLesson('greetings','Say hello','Your first Mandarin greetings','你好','nǐ hǎo','Hello',['Hello','Thank you','Goodbye']),
 makeLesson('thanks','Be polite','Please and thank you','谢谢','xiè xie','Thank you',['Good morning','Thank you','Excuse me']),
 makeLesson('introductions','Introduce yourself','Share your name','我叫','wǒ jiào','My name is',['I am leaving','My name is','Where are you?']),
 makeLesson('numbers','Count to three','Your first numbers','三','sān','Three',['One','Two','Three']),
 makeLesson('questions','Ask a question','Meet the question particle 吗','吗','ma','Turns it into a yes/no question',['Shows the past','Turns it into a yes/no question','Means “and”']),
 makeLesson('pronouns','People words','I, you, and he','我们','wǒ men','We',['They','We','You']),
 makeLesson('family','My family','Talk about family','妈妈','mā ma','Mother',['Mother','Father','Older brother']),
 makeLesson('countries','Where are you from?','Countries and nationality','中国','zhōng guó','China',['China','School','Friend']),
 makeLesson('food','Order food','Say what you like','水','shuǐ','Water',['Tea','Water','Rice']),
 makeLesson('time','Tell the time','Days and simple time','今天','jīn tiān','Today',['Yesterday','Today','Tomorrow']),
 makeLesson('places','Places around town','Find everyday places','学校','xué xiào','School',['Hospital','School','Shop']),
 makeLesson('directions','Ask the way','Useful direction words','哪里','nǎ lǐ','Where',['When','Who','Where']),
 makeLesson('shopping','At the shop','Prices and quantities','多少钱','duō shao qián','How much money?',['How much money?','What time?','How many people?']),
 makeLesson('routine','Daily routine','Talk about what you do','工作','gōng zuò','Work',['Study','Work','Sleep']),
 makeLesson('weather','Weather talk','Describe the weather','天气','tiān qì','Weather',['Weather','Season','Clothes']),
 makeLesson('health','How do you feel?','Simple health phrases','医生','yī shēng','Doctor',['Teacher','Doctor','Student']),
 makeLesson('transport','Getting around','Transport and travel','火车','huǒ chē','Train',['Bus','Train','Bicycle']),
 makeLesson('hobbies','Free time','Talk about hobbies','喜欢','xǐ huan','To like',['To want','To like','To know']),
 makeLesson('comparisons','Compare things','More, less, and better','比较','bǐ jiào','Relatively; comparatively',['Relatively; comparatively','Together','Because']),
 makeLesson('plans','Make a plan','Talk about future plans','准备','zhǔn bèi','To prepare',['To prepare','To finish','To arrive']),
 makeLesson('experiences','Past experiences','Say what you have done','已经','yǐ jīng','Already',['Still','Already','Often']),
 makeLesson('reasons','Give a reason','Use because and so','因为','yīn wèi','Because',['Although','Because','If']),
 makeLesson('opinions','Share an opinion','Explain what you think','觉得','jué de','To think; to feel',['To remember','To think; to feel','To decide']),
 makeLesson('connectors','Connect your ideas','Build longer sentences','虽然','suī rán','Although',['Although','Therefore','However']),
 makeLesson('hsk3-reading','Reading practice','Read a short HSK 3 passage','比赛','bǐ sài','Competition',['Competition','Holiday','Experience']),
].map((lesson,index)=>({...lesson,hsk:index<10?1:index<20?2:3}));

const sampleVocabulary = lessons.flatMap(lesson => lesson.words.map(word => ({...word,lessonId:lesson.id,level:lesson.hsk})));
const integratedVocabulary = Object.values(integratedLessons).flatMap(lesson =>
 lesson.stages.flatMap(stage => stage.type === 'learn'
  ? [{hanzi:stage.chinese,pinyin:stage.pinyin,meaning:stage.english,options:[stage.english],lessonId:lesson.id,level:lesson.hskLevel}]
  : []),
);
const uniqueVocabulary = new Map<string, (typeof sampleVocabulary)[number]>();
for (const word of [...sampleVocabulary, ...integratedVocabulary]) {
 const key = `${word.lessonId}:${word.hanzi}`;
 if (!uniqueVocabulary.has(key)) uniqueVocabulary.set(key, word);
}
export const vocabulary = [...uniqueVocabulary.values()];
