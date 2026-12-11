import { useLocalSearchParams, router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { lessons } from '../../src/curriculum';
import { styles } from '../../src/styles';
import { useAuth } from '../../src/auth';
import { saveProgress } from '../../src/progress';
import { integratedLessons } from '../../src/lessonContent';
export default function Lesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const { session } = useAuth();
  const sampleLesson = lessons.find(x => x.id === id) ?? lessons[0];
  const integrated = integratedLessons[id] ?? integratedLessons[sampleLesson.id];
  const [stageIndex, setStageIndex] = useState(0);
  const [choice, setChoice] = useState('');
  const [written, setWritten] = useState('');
  const [score, setScore] = useState(100);
  const [pinyinVisible, setPinyinVisible] = useState(true);

  useEffect(() => {
    db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'pinyinVisible')
      .then(value => setPinyinVisible(value?.value !== 'false'))
      .catch(error => console.warn('Could not load Pinyin preference.', error));
  }, [db]);

  if (integrated) {
    const stage = integrated.stages[stageIndex];
    const advance = async (correct = true) => {
      if (!correct) setScore(value => Math.max(0, value - 20));
      if (stageIndex < integrated.stages.length - 1) {
        setChoice('');
        setStageIndex(value => value + 1);
        return;
      }
      try {
        await saveProgress(db, integrated.unitId, score, session?.user.id);
        Alert.alert('太棒了！', `Lesson completed with a ${score}% score.`, [
          { text: 'Continue', onPress: () => router.replace('/') },
        ]);
      } catch {
        Alert.alert('Saved on this device', 'Cloud sync failed for now. Your lesson is safely stored locally.');
      }
    };

    const checkChoice = (answer: string, explanation: string) => {
      if (!choice) return Alert.alert('Choose an answer first');
      if (choice !== answer) {
        setScore(value => Math.max(0, value - 20));
        Alert.alert('Check the explanation', explanation);
        return;
      }
      Alert.alert('Correct', explanation, [{ text: 'Continue', onPress: () => advance(true) }]);
    };

    return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.lessonPage}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹  Back to learning</Text></TouchableOpacity>
      <Text style={styles.muted}>HSK 1 · STAGE {stageIndex + 1} OF {integrated.stages.length}</Text>
      <Text style={styles.title}>{integrated.title}</Text>
      <Text style={styles.prompt}>Objective: {integrated.objective}</Text>
      {integrated.audio.status === 'unavailable' && <Text style={[styles.lessonMeta, { marginTop: 8 }]}>Audio unavailable: text-only practice</Text>}

      {stage.type === 'learn' && <>
        <View style={styles.wordCard}><Text style={styles.hanziBig}>{stage.chinese}</Text>{pinyinVisible&&<Text style={styles.pinyin}>{stage.pinyin}</Text>}<Text style={styles.wordMeaning}>{stage.english}</Text></View>
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text><Text style={styles.body}>{stage.note}</Text>
        <TouchableOpacity style={styles.primary} onPress={() => advance()}><Text style={styles.primaryText}>Continue</Text></TouchableOpacity>
      </>}

      {(stage.type === 'choice' || stage.type === 'assessment' || stage.type === 'review' || stage.type === 'conversation') && <>
        {'chinese' in stage && stage.chinese && <View style={styles.wordCard}><Text style={styles.hanziBig}>{stage.chinese}</Text>{'pinyin' in stage && pinyinVisible && <Text style={styles.pinyin}>{stage.pinyin}</Text>}</View>}
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text>
        {stage.options.map(option => <TouchableOpacity key={option} onPress={() => setChoice(option)} style={[styles.option, choice === option && styles.optionSelected]}><Text style={styles.optionText}>{option}</Text></TouchableOpacity>)}
        <TouchableOpacity style={styles.primary} onPress={() => checkChoice(stage.answer, stage.explanation)}><Text style={styles.primaryText}>Check answer</Text></TouchableOpacity>
      </>}

      {stage.type === 'reading' && <>
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text>
        <View style={styles.wordCard}><Text style={styles.hanziBig}>{stage.text}</Text>{pinyinVisible&&<Text style={styles.pinyin}>{stage.pinyin}</Text>}</View>
        <Text style={styles.section}>{stage.question}</Text>
        {[stage.answer, 'Asking for the time', 'Buying a train ticket'].map(option => <TouchableOpacity key={option} onPress={() => setChoice(option)} style={[styles.option, choice === option && styles.optionSelected]}><Text style={styles.optionText}>{option}</Text></TouchableOpacity>)}
        <TouchableOpacity style={styles.primary} onPress={() => checkChoice(stage.answer, stage.explanation)}><Text style={styles.primaryText}>Check reading</Text></TouchableOpacity>
      </>}

      {stage.type === 'speak' && <>
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text>
        <View style={styles.wordCard}><Text style={styles.hanziBig}>{stage.target}</Text>{pinyinVisible&&<Text style={styles.pinyin}>{stage.pinyin}</Text>}</View>
        <View style={styles.reply}><Text style={styles.section}>Conversation scaffold</Text><Text style={styles.body}>{stage.scaffold}</Text></View>
        <TouchableOpacity style={styles.primary} onPress={() => advance()}><Text style={styles.primaryText}>I practised aloud</Text></TouchableOpacity>
      </>}

      {stage.type === 'writing' && <>
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text>
        <View style={styles.wordCard}><Text style={styles.hanziBig}>{stage.target}</Text>{pinyinVisible&&<Text style={styles.pinyin}>{stage.pinyin}</Text>}<Text style={styles.wordMeaning}>{stage.meaning}</Text></View>
        <TextInput value={written} onChangeText={setWritten} style={styles.input} placeholder="Type the character or phrase from memory" accessibilityLabel="Type the character or phrase from memory" />
        <TouchableOpacity style={styles.primary} onPress={() => {
          if (!written.trim()) return Alert.alert('Try writing it first');
          const correct = written.trim() === stage.target;
          Alert.alert(correct ? 'Correct' : 'Review the model', stage.explanation, [{text:'Continue',onPress:()=>{setWritten('');advance(correct);}}]);
        }}><Text style={styles.primaryText}>Check writing</Text></TouchableOpacity>
        <Text style={styles.lessonMeta}>Keyboard recall is checked. Stroke order and handwriting shape are not automatically evaluated.</Text>
      </>}

      {stage.type === 'listening' && <>
        <View style={styles.aiCard}><Text style={styles.aiTitle}>Audio unavailable</Text><Text style={styles.heroBody}>{stage.prompt}</Text></View>
        <Text style={styles.section}>{stage.title}</Text>
        <View style={styles.wordCard}><Text style={styles.hanzi}>{stage.script}</Text></View>
        <Text style={styles.section}>{stage.question}</Text>
        {stage.options.map(option => <TouchableOpacity key={option} onPress={() => setChoice(option)} style={[styles.option,choice===option&&styles.optionSelected]}><Text style={styles.optionText}>{option}</Text></TouchableOpacity>)}
        <TouchableOpacity style={styles.primary} onPress={() => checkChoice(stage.answer,stage.explanation)}><Text style={styles.primaryText}>Check script comprehension</Text></TouchableOpacity>
      </>}

      {stage.type === 'mission' && <>
        <Text style={styles.section}>{stage.title}</Text><Text style={styles.prompt}>{stage.prompt}</Text>
        {stage.actions.map((action,index)=><View key={action} style={styles.lesson}><View style={styles.lessonIcon}><Text style={styles.lessonMeta}>{index+1}</Text></View><Text style={[styles.body,{flex:1}]}>{action}</Text></View>)}
        <TouchableOpacity style={styles.primary} onPress={() => advance()}><Text style={styles.primaryText}>Complete mission</Text></TouchableOpacity>
      </>}
    </ScrollView></SafeAreaView>;
  }

  const word = sampleLesson.words[0];
  return <SafeAreaView style={styles.page}><View style={styles.lessonPage}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹  Back to learning</Text></TouchableOpacity><Text style={styles.muted}>BEGINNER · {sampleLesson.minutes} MIN</Text><Text style={styles.title}>{sampleLesson.title}</Text><Text style={styles.prompt}>{sampleLesson.prompt}</Text><View style={styles.wordCard}><Text style={styles.hanziBig}>{word.hanzi}</Text><Text style={styles.pinyin}>{word.pinyin}</Text><Text style={styles.wordMeaning}>{word.meaning}</Text></View><Text style={styles.section}>Choose the meaning</Text>{word.options.map(option => <TouchableOpacity key={option} onPress={() => setChoice(option)} style={[styles.option, choice === option && styles.optionSelected]}><Text style={styles.optionText}>{option}</Text></TouchableOpacity>)}<TouchableOpacity style={styles.primary} onPress={async()=>{if(!choice)return Alert.alert('Choose an answer first');if(choice!==word.meaning)return Alert.alert('Try once more','Review the character and its meaning.');try{await saveProgress(db,sampleLesson.id,100,session?.user.id);Alert.alert('太棒了！','Lesson completed. Great work!',[{text:'Continue',onPress:()=>router.replace('/') }]);}catch{Alert.alert('Saved on this device','Cloud sync failed for now. Your lesson is safely stored locally.');}}}><Text style={styles.primaryText}>Check answer</Text></TouchableOpacity></View></SafeAreaView>;
}
