import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import { courseMap } from '../../src/courseMap';
import { integratedLessons } from '../../src/lessonContent';
import { vocabulary } from '../../src/curriculum';
import { learningModules } from '../../src/moduleCatalog';
import { curriculumTracks, CurriculumTrack } from '../../src/curriculumMetadata';
import { scoreAssessment, AssessmentScore } from '../../src/assessment';
import SingleStrokePractice from '../../src/SingleStrokePractice';
import { Audio } from 'expo-av';
import { styles } from '../../src/styles';

type ChoiceQuestion = { prompt:string; options:string[]; answer:string; explanation:string };

export default function LearningModule() {
  const { id } = useLocalSearchParams<{id:string}>();
  const db = useSQLiteContext();
  const [selected, setSelected] = useState('');
  const [feedback, setFeedback] = useState('');
  const [search, setSearch] = useState('');
  const [pinyinVisible, setPinyinVisible] = useState(true);
  const [dailyTarget, setDailyTarget] = useState('10');
  const [curriculumTrack, setCurriculumTrack] = useState<CurriculumTrack>('hsk-3-0');
  const [completed, setCompleted] = useState(0);
  const [reviewDue, setReviewDue] = useState(0);
  const [examCount, setExamCount] = useState(0);
  const [bestExamScore, setBestExamScore] = useState<number|null>(null);
  const [settingLoaded, setSettingLoaded] = useState(false);
  const [examLevel, setExamLevel] = useState<1|2|3>(1);
  const [examStarted, setExamStarted] = useState(false);
  const [examTimedOut, setExamTimedOut] = useState(false);
  const [examSeconds, setExamSeconds] = useState(300);
  const [examIndex, setExamIndex] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string,string>>({});
  const [examResult, setExamResult] = useState<AssessmentScore|null>(null);

  const module = learningModules.find(item => item.id === id);
  const firstWord = vocabulary[0];
  const readingLessons = Object.values(integratedLessons);
  const readingStages = readingLessons.flatMap(lesson =>
    lesson.stages.filter(stage => stage.type === 'reading').map(stage => ({lesson, stage})),
  );
  const grammarTargets = courseMap.flatMap(level =>
    level.units.map(unit => ({level:level.level, title:unit.title, goal:unit.goal, grammar:unit.grammar})),
  ).filter(unit => `${unit.title} ${unit.grammar.join(' ')}`.toLowerCase().includes(search.toLowerCase()));
  const cultureNotes = readingLessons.flatMap(lesson =>
    lesson.stages.filter(stage => stage.type === 'learn' && stage.title === 'Cultural pragmatics')
      .map(stage => ({title:lesson.title, note:stage.type === 'learn' ? stage.note : ''})),
  );
  const examQuestions = useMemo(() => vocabulary.filter(word => word.level === examLevel).slice(0,5), [examLevel]);

  useEffect(() => {
    if (!examStarted) return;
    const timer = setInterval(() => {
      setExamSeconds(seconds => {
        if (seconds <= 1) {
          setExamStarted(false);
          setExamTimedOut(true);
          return 0;
        }
        return seconds - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examStarted]);

  useEffect(() => {
    db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'pinyinVisible')
      .then(value => setPinyinVisible(value?.value !== 'false'))
      .catch(error => console.warn('Could not load Pinyin preference.', error));
  }, [db]);

  useEffect(() => {
    if (id === 'progress') {
      Promise.all([
        db.getAllAsync<{lesson_id:string}>('SELECT lesson_id FROM progress'),
        db.getFirstAsync<{count:number}>('SELECT COUNT(*) AS count FROM review_queue WHERE due_at <= ?', new Date().toISOString()),
        db.getFirstAsync<{count:number,best:number|null}>('SELECT COUNT(*) AS count, MAX(ROUND(correct * 100.0 / total)) AS best FROM assessment_results'),
      ]).then(([lessonRows, reviews, assessment]) => {
        const unitIds = new Set(courseMap.flatMap(level => level.units.map(unit => unit.id)));
        setCompleted(lessonRows.filter(row => unitIds.has(row.lesson_id)).length);
        setReviewDue(reviews?.count ?? 0);
        setExamCount(assessment?.count ?? 0);
        setBestExamScore(assessment?.best ?? null);
      }).catch(error => Alert.alert('Could not load progress', String(error)));
    }
    if (id === 'settings') {
      Promise.all([
        db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'pinyinVisible'),
        db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'dailyTarget'),
        db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'curriculumTrack'),
      ]).then(([pinyin, target, track]) => {
        setPinyinVisible(pinyin?.value !== 'false');
        setDailyTarget(target?.value ?? '10');
        setCurriculumTrack(track?.value === 'traditional-hsk-2' ? 'traditional-hsk-2' : 'hsk-3-0');
        setSettingLoaded(true);
      }).catch(error => Alert.alert('Could not load settings', String(error)));
    }
  }, [db, id]);

  const saveSetting = async (key:string, value:string) => {
    try {
      await db.runAsync('INSERT OR REPLACE INTO learner_settings (key, value) VALUES (?, ?)', key, value);
    } catch (error) {
      Alert.alert('Could not save setting', String(error));
    }
  };

  const title = module?.title ?? 'Learning module';
  const checkChoice = (question:ChoiceQuestion) => {
    if (!selected) {
      setFeedback('Choose an answer first.');
      return;
    }
    setFeedback(selected === question.answer ? `Correct. ${question.explanation}` : `Not quite. ${question.explanation}`);
  };

  const renderChoices = (question:ChoiceQuestion) => <View>
    <Text style={styles.section}>{question.prompt}</Text>
    {question.options.map(option => <TouchableOpacity key={option} style={[styles.option, selected === option && styles.optionSelected]} onPress={() => {setSelected(option);setFeedback('');}}>
      <Text style={styles.optionText}>{option}</Text>
    </TouchableOpacity>)}
    <TouchableOpacity style={styles.primary} onPress={() => checkChoice(question)}><Text style={styles.primaryText}>Check answer</Text></TouchableOpacity>
    {!!feedback && <View style={styles.reply}><Text style={styles.body}>{feedback}</Text></View>}
  </View>;

  const exerciseQuestion = useMemo<ChoiceQuestion>(() => {
    const options = [firstWord.meaning, ...vocabulary.slice(1,3).map(word => word.meaning)];
    return {
      prompt:`What does ${firstWord.hanzi} (${firstWord.pinyin}) mean?`,
      options,
      answer:firstWord.meaning,
      explanation:`${firstWord.hanzi} means “${firstWord.meaning}.”`,
    };
  }, [firstWord]);

  const finishExam = async () => {
    const result = scoreAssessment(
      examQuestions.map(word => word.meaning),
      examQuestions.map(word => examAnswers[`${word.lessonId}:${word.hanzi}`] ?? ''),
    );
    setExamStarted(false);
    setExamResult(result);
    try {
      await db.runAsync(
        'INSERT INTO assessment_results (track, level, correct, total, completed_at) VALUES (?, ?, ?, ?, ?)',
        'app-authored-vocabulary-check',
        examLevel,
        result.correct,
        result.total,
        new Date().toISOString(),
      );
    } catch (error) {
      Alert.alert('Result not saved', `Your score is shown, but the result could not be stored on this device. ${String(error)}`);
    }
  };

  if (!module) return <SafeAreaView style={styles.page}><View style={styles.content}><Text style={styles.title}>Module not found</Text><Link href="/modules"><Text style={styles.back}>Back to modules</Text></Link></View></SafeAreaView>;

  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/modules"><Text style={styles.back}>‹  All learning modules</Text></Link>
    <Text style={styles.eyebrow}>{module.state === 'requires-content' ? 'CONTENT REQUIRED' : 'LEARNING TOOL'}</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.heroBody}>{module.summary}</Text>

    {id === 'pronunciation' && <>
      <View style={styles.wordCard}><Text style={styles.hanziBig}>你好</Text>{pinyinVisible && <Text style={styles.pinyin}>nǐ hǎo</Text>}<Text style={styles.wordMeaning}>Hello</Text></View>
      {renderChoices({prompt:'How are the two written syllables marked?',options:['Third tone + third tone','First tone + first tone','Second tone + fourth tone'],answer:'Third tone + third tone',explanation:'你好 is written nǐ hǎo; in natural speech, the first third tone often rises before another third tone. This text quiz is not recorded-audio assessment.'})}
      <Text style={styles.lessonMeta}>Audio comparison and automatic pronunciation feedback require licensed recordings and speech assessment, which are not included yet.</Text>
    </>}

    {id === 'vocabulary' && <><Text style={styles.section}>Build vocabulary in lesson context</Text><Text style={styles.heroBody}>Learn each word with tone-marked Pinyin, meaning, example, and scheduled recall.</Text><Link href="/dictionary" asChild><TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Open vocabulary dictionary</Text></TouchableOpacity></Link></>}

    {id === 'writing' && <>
      <Text style={styles.section}>Character recall practice</Text>
      <View style={styles.wordCard}><Text style={styles.hanziBig}>一</Text><Text style={styles.pinyin}>yī</Text><Text style={styles.wordMeaning}>one · one horizontal stroke, written left to right</Text></View>
      <Text style={styles.heroBody}>Follow the stroke direction, trace it with your finger, and check the shape. Writing coverage is currently a single-character prototype.</Text>
      <SingleStrokePractice />
    </>}

    {id === 'grammar' && <>
      <TextInput value={search} onChangeText={setSearch} style={[styles.input,{marginTop:12}]} placeholder="Search grammar or unit" accessibilityLabel="Search grammar or unit" />
      {grammarTargets.slice(0,30).map((unit,index)=><View key={`${unit.level}-${unit.title}`} style={styles.lesson}><View style={styles.lessonIcon}><Text style={styles.lessonMeta}>L{unit.level}</Text></View><View style={{flex:1}}><Text style={styles.lessonTitle}>{unit.title}</Text><Text style={styles.lessonMeta}>{unit.goal}</Text><Text style={styles.body}>{unit.grammar.join(' · ')}</Text></View></View>)}
      <Text style={styles.lessonMeta}>Targets are drawn from the 45-unit course plan; not every listed pattern has a full reviewed teaching explanation yet.</Text>
    </>}

    {id === 'listening' && <>
      <View style={styles.aiCard}><Text style={styles.aiTitle}>Licensed recordings not available</Text><Text style={styles.heroBody}>This project contains no audio files with documented speaker consent and reuse licenses. No generated voice is presented as native-speaker audio.</Text></View>
      {readingStages.slice(0,5).map(({lesson,stage})=>stage.type === 'reading' ? <View key={lesson.id} style={styles.wordCard}><Text style={styles.lessonTitle}>{lesson.title} · listening script</Text><Text style={styles.hanzi}>{stage.text}</Text><Text style={styles.pinyin}>{stage.pinyin}</Text><Text style={styles.lessonMeta}>Text script only; audio unavailable.</Text></View> : null)}
    </>}

    {id === 'speaking' && <>
      <Text style={styles.section}>Guided speaking prompt</Text><View style={styles.wordCard}><Text style={styles.hanziBig}>你好！</Text><Text style={styles.pinyin}>nǐ hǎo!</Text><Text style={styles.wordMeaning}>Say hello and introduce yourself.</Text></View>
      <Text style={styles.heroBody}>Record your own voice locally and replay it for self-review. The recording is not uploaded and is not scored automatically. Licensed native-speaker comparison audio is not included.</Text>
      <SpeakingRecorder />
    </>}

    {id === 'reading' && readingStages.map(({lesson,stage})=>stage.type === 'reading' ? <View key={lesson.id} style={styles.wordCard}>
      <Text style={styles.lessonTitle}>{lesson.title}</Text><Text style={styles.hanzi}>{stage.text}</Text>{pinyinVisible && <Text style={styles.pinyin}>{stage.pinyin}</Text>}<Text style={styles.wordMeaning}>{stage.question}</Text><Text style={styles.lessonMeta}>Answer key: {stage.answer}</Text>
    </View> : null)}

    {id === 'conversation' && <>
      <Text style={styles.section}>Scenario: meet someone</Text>
      <View style={styles.wordCard}><Text style={styles.hanzi}>A: 你好！</Text><Text style={styles.pinyin}>A: nǐ hǎo!</Text><Text style={styles.wordMeaning}>B: Choose a natural reply.</Text></View>
      {renderChoices({prompt:'How do you respond?',options:['你好！','不客气。','多少钱？'],answer:'你好！',explanation:'Return the greeting with 你好. 不客气 responds to thanks; 多少钱 asks a price.'})}
      <Text style={styles.lessonMeta}>This first branching dialogue is app-authored practice, not recorded role-play.</Text>
    </>}

    {id === 'exercises' && renderChoices(exerciseQuestion)}

    {id === 'review' && <><Text style={styles.heroBody}>Review is scheduled locally using retrieval ratings. Forgetting a word brings it back sooner; successful recall gradually increases its interval.</Text><Link href="/review" asChild><TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Start due reviews</Text></TouchableOpacity></Link></>}

    {id === 'hsk-exams' && <>
      <View style={styles.aiCard}><Text style={styles.aiTitle}>Timed vocabulary check</Text><Text style={styles.heroBody}>Five starter vocabulary questions, five minutes. This app-authored check is not an official HSK mock exam and cannot estimate exam readiness.</Text></View>
      {!examStarted && !examResult && <>
        <Text style={styles.section}>Choose a practice level</Text>
        {[1,2,3].map(level=><TouchableOpacity key={level} style={[styles.option,examLevel===level&&styles.optionSelected]} onPress={() => setExamLevel(level as 1|2|3)}>
          <Text style={styles.optionText}>HSK {level}</Text>
        </TouchableOpacity>)}
        <TouchableOpacity style={styles.primary} onPress={() => {
          if (examQuestions.length < 5) return Alert.alert('Not enough questions', 'This level needs at least five authored vocabulary items before a check can start.');
          setExamAnswers({});setExamIndex(0);setExamSeconds(300);setExamTimedOut(false);setExamResult(null);setExamStarted(true);
        }}><Text style={styles.primaryText}>Start five-question check</Text></TouchableOpacity>
      </>}
      {examStarted && examQuestions[examIndex] && <>
        <Text style={styles.eyebrow}>QUESTION {examIndex+1} OF {examQuestions.length} · {Math.floor(examSeconds/60)}:{String(examSeconds%60).padStart(2,'0')}</Text>
        <View style={styles.wordCard}><Text style={styles.hanziBig}>{examQuestions[examIndex].hanzi}</Text><Text style={styles.pinyin}>{examQuestions[examIndex].pinyin}</Text></View>
        <Text style={styles.section}>Choose the meaning</Text>
        {[examQuestions[examIndex].meaning,...vocabulary.filter(word=>word.level===examLevel&&word.meaning!==examQuestions[examIndex].meaning).map(word=>word.meaning)].filter((value,index,all)=>all.indexOf(value)===index).slice(0,4).map(option=><TouchableOpacity key={option} disabled={examTimedOut} style={[styles.option,examAnswers[`${examQuestions[examIndex].lessonId}:${examQuestions[examIndex].hanzi}`]===option&&styles.optionSelected]} onPress={() => setExamAnswers(previous=>({...previous,[`${examQuestions[examIndex].lessonId}:${examQuestions[examIndex].hanzi}`]:option}))}>
          <Text style={styles.optionText}>{option}</Text>
        </TouchableOpacity>)}
        {examTimedOut && <Text style={styles.lessonMeta}>Time is up. Submit to score the answers you completed.</Text>}
        <TouchableOpacity style={styles.primary} onPress={() => examTimedOut||examIndex===examQuestions.length-1?finishExam():setExamIndex(index=>index+1)}>
          <Text style={styles.primaryText}>{examTimedOut?'Submit timed check':examIndex<examQuestions.length-1?'Next question':'Finish check'}</Text>
        </TouchableOpacity>
      </>}
      {examResult && <View style={styles.wordCard}><Text style={styles.hanziBig}>{examResult.correct}/{examResult.total}</Text><Text style={styles.wordMeaning}>{examResult.percent}% correct</Text><Text style={styles.body}>Review missed words using Smart Revision. This short vocabulary score is not an official HSK score or readiness estimate.</Text><TouchableOpacity style={styles.primary} onPress={() => {setExamResult(null);setExamTimedOut(false);}}><Text style={styles.primaryText}>Take another check</Text></TouchableOpacity></View>}
      <Link href="/course" asChild><TouchableOpacity style={styles.aiButton}><Text style={styles.aiButtonText}>Browse HSK 1–3 learning path</Text></TouchableOpacity></Link>
    </>}

    {id === 'progress' && <>
      <View style={styles.wordCard}><Text style={styles.hanziBig}>{completed}</Text><Text style={styles.wordMeaning}>course-map units completed</Text><Text style={styles.pinyin}>{reviewDue} vocabulary reviews due now</Text></View>
      <View style={styles.lesson}><View style={{flex:1}}><Text style={styles.lessonTitle}>Practice checks completed</Text><Text style={styles.lessonMeta}>{examCount}</Text></View><View style={{flex:1}}><Text style={styles.lessonTitle}>Best vocabulary-check score</Text><Text style={styles.lessonMeta}>{bestExamScore === null?'Not yet available':`${bestExamScore}%`}</Text></View></View>
      <Text style={styles.heroBody}>The course map contains 45 planned units. Progress counts locally saved course completions and app-authored checks; it does not estimate HSK readiness. Study time and weekly trends are not tracked yet.</Text>
      <Link href="/course" asChild><TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Open course map</Text></TouchableOpacity></Link>
    </>}

    {id === 'culture' && cultureNotes.map((item,index)=><View key={`${item.title}-${index}`} style={styles.wordCard}><Text style={styles.lessonTitle}>{item.title}</Text><Text style={styles.body}>{item.note}</Text></View>)}

    {id === 'dictionary' && <><Text style={styles.heroBody}>Search and study the available starter word bank.</Text><Link href="/dictionary" asChild><TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Open personal dictionary</Text></TouchableOpacity></Link></>}

    {id === 'settings' && settingLoaded && <>
      <Text style={styles.section}>Learning preferences</Text>
      <TouchableOpacity style={styles.option} onPress={() => { const next = !pinyinVisible; setPinyinVisible(next); saveSetting('pinyinVisible',String(next)); }}>
        <Text style={styles.optionText}>Pinyin display: {pinyinVisible ? 'On' : 'Off'}</Text>
      </TouchableOpacity>
      <Text style={styles.section}>Daily learning target</Text>
      {['10','20','30','45'].map(target=><TouchableOpacity key={target} style={[styles.option,dailyTarget===target&&styles.optionSelected]} onPress={() => {setDailyTarget(target);saveSetting('dailyTarget',target);}}>
        <Text style={styles.optionText}>{target} minutes</Text>
      </TouchableOpacity>)}
      <Text style={styles.section}>Curriculum reference track</Text>
      {curriculumTracks.map(track=><TouchableOpacity key={track.id} style={[styles.option,curriculumTrack===track.id&&styles.optionSelected]} onPress={() => {setCurriculumTrack(track.id);saveSetting('curriculumTrack',track.id);}}>
        <Text style={styles.optionText}>{track.name}</Text>
      </TouchableOpacity>)}
      {curriculumTracks.filter(track=>track.id===curriculumTrack).map(track=><View key={track.id} style={styles.reply}>
        <Text style={styles.lessonTitle}>{track.syllabus}</Text>
        <Text style={styles.body}>{track.status}</Text>
        <Text style={styles.lessonMeta}>Reference: {track.source}</Text>
      </View>)}
      <Text style={styles.lessonMeta}>Preferences are stored on this device. Theme and audio-speed settings will be added when those features are available.</Text>
    </>}
  </ScrollView></SafeAreaView>;
}

function SpeakingRecorder() {
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [recordingUri, setRecordingUri] = useState<string|null>(null);
  const recordingRef = useRef<Audio.Recording|null>(null);
  const soundRef = useRef<Audio.Sound|null>(null);

  useEffect(() => () => {
    if (recordingRef.current) {
      recordingRef.current.stopAndUnloadAsync().catch(error => console.warn('Could not stop speaking recording on exit.',error));
    }
    if (soundRef.current) {
      soundRef.current.unloadAsync().catch(error => console.warn('Could not close speaking playback on exit.',error));
    }
  }, []);

  const start = async () => {
    setBusy(true);
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Microphone permission needed','Allow microphone access to record your own practice on this device.');
        return;
      }
      await Audio.setAudioModeAsync({allowsRecordingIOS:true,playsInSilentModeIOS:true});
      const result = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      recordingRef.current = result.recording;
      setRecording(true);
      setRecordingUri(null);
    } catch (error) {
      Alert.alert('Could not start recording',String(error));
    } finally {
      setBusy(false);
    }
  };

  const stop = async () => {
    const active = recordingRef.current;
    if (!active) return;
    setBusy(true);
    try {
      await active.stopAndUnloadAsync();
      setRecordingUri(active.getURI());
      recordingRef.current = null;
      setRecording(false);
      await Audio.setAudioModeAsync({allowsRecordingIOS:false,playsInSilentModeIOS:true});
    } catch (error) {
      Alert.alert('Could not finish recording',String(error));
    } finally {
      setBusy(false);
    }
  };

  const play = async () => {
    if (!recordingUri) return;
    setBusy(true);
    try {
      if (soundRef.current) await soundRef.current.unloadAsync();
      const {sound} = await Audio.Sound.createAsync({uri:recordingUri},{shouldPlay:true});
      soundRef.current = sound;
      sound.setOnPlaybackStatusUpdate(status => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync().catch(error => console.warn('Could not close completed speaking playback.',error));
          soundRef.current = null;
        }
      });
    } catch (error) {
      Alert.alert('Could not play recording',String(error));
    } finally {
      setBusy(false);
    }
  };

  return <View style={{marginTop:16}}>
    <TouchableOpacity style={styles.primary} disabled={busy} onPress={recording?stop:start} accessibilityRole="button">
      <Text style={styles.primaryText}>{busy?'Please wait…':recording?'Stop recording':'Record my voice'}</Text>
    </TouchableOpacity>
    {recordingUri&&<TouchableOpacity style={styles.option} disabled={busy} onPress={play} accessibilityRole="button"><Text style={styles.optionText}>Replay my recording</Text></TouchableOpacity>}
    <Text style={styles.lessonMeta}>Recordings remain in the app’s local cache; they are not sent to a server. No automatic pronunciation score is provided.</Text>
  </View>;
}
