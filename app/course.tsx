import { useCallback, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { courseMap, courseTotals } from '../src/courseMap';
import { learningDimensions } from '../src/learningDesign';
import { foundationUnitIds, integratedLessons } from '../src/lessonContent';
import { styles } from '../src/styles';

export default function Course() {
  const db = useSQLiteContext();
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const foundationComplete = foundationUnitIds.every(id => completedIds.has(id));

  useFocusEffect(useCallback(() => {
    let active = true;
    db.getAllAsync<{lesson_id:string}>('SELECT lesson_id FROM progress')
      .then(rows => { if (active) setCompletedIds(new Set(rows.map(row => row.lesson_id))); })
      .catch(error => console.warn('Could not load course progress.', error));
    return () => { active = false; };
  }, [db]));

  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>LEARNING PATH · {courseTotals.units} PLANNED UNITS</Text>
    <Text style={styles.title}>Beginner to HSK 3</Text>
    <Text style={styles.heroBody}>The 45 mapped units now open as draft lesson flows. They are authored practice, not a fully reviewed or exhaustive HSK curriculum; educator review and complete word inventories remain outstanding.</Text>
    <Text style={[styles.section,{marginTop:24}]}>Level 0 · Foundations</Text>
    <Text style={styles.heroBody}>Start with Pinyin, tones, tone pairs, and a first sentence before the HSK sequence.</Text>
    {foundationUnitIds.map((id,index)=>{
      const lesson=integratedLessons[id];
      const unlocked=index===0||completedIds.has(foundationUnitIds[index-1]);
      const complete=completedIds.has(id);
      const card=<TouchableOpacity style={[styles.lesson,!unlocked&&{opacity:0.55}]} disabled={!unlocked} accessibilityRole="button" accessibilityState={{disabled:!unlocked}}>
        <View style={[styles.lessonIcon,{backgroundColor:'#DFF4E9'}]}><Text style={styles.lessonMeta}>{complete?'✓':`0${index+1}`}</Text></View>
        <View style={{flex:1}}><Text style={styles.lessonTitle}>{lesson.title}</Text><Text style={styles.lessonMeta}>{lesson.objective}</Text><Text style={styles.lessonMeta}>{complete?'Completed':unlocked?'Lesson ready':'Complete the previous foundation unit to unlock'}</Text></View>
        <Text style={styles.chevron}>{unlocked?'›':'•'}</Text>
      </TouchableOpacity>;
      return unlocked?<Link key={id} href={{pathname:'/lesson/[id]',params:{id}}} asChild>{card}</Link>:<View key={id}>{card}</View>;
    })}
    <Text style={[styles.section,{marginTop:24}]}>15 dimensions of learning</Text>
    {learningDimensions.map((dimension,index)=><View key={dimension.id} style={styles.lesson}>
      <View style={styles.lessonIcon}><Text style={styles.lessonMeta}>{String(index+1).padStart(2,'0')}</Text></View>
      <View style={{flex:1}}><Text style={styles.lessonTitle}>{dimension.name}</Text><Text style={styles.lessonMeta}>{dimension.beginnerOutcome}</Text><Text style={styles.lessonMeta}>Practice: {dimension.activity}</Text></View>
    </View>)}
    {courseMap.map(level=><View key={level.level} style={{marginTop:26}}>
      <Text style={styles.section}>{level.name}</Text>
      <Text style={styles.heroBody}>{level.outcomes.join(' · ')}</Text>
      {level.units.map((unit,index)=>{
        const complete = completedIds.has(unit.id);
        const lessonAvailable = !!integratedLessons[unit.id];
        const previousUnit = index > 0 ? level.units[index-1] : undefined;
        const levelUnlocked = level.level === 1
          ? foundationComplete
          : courseMap[level.level-2].units.every(previous => completedIds.has(previous.id));
        const unlocked = levelUnlocked && (!previousUnit || completedIds.has(previousUnit.id));
        const content = <TouchableOpacity style={[styles.lesson,!unlocked&&{opacity:0.55}]} disabled={!unlocked} accessibilityRole="button" accessibilityState={{disabled:!unlocked}}>
          <View style={[styles.lessonIcon,{backgroundColor:['#D9F4EA','#FFF0CD','#E9E2FF'][level.level-1]}]}><Text style={styles.lessonMeta}>{complete?'✓':String(index+1).padStart(2,'0')}</Text></View>
          <View style={{flex:1}}>
            <Text style={styles.lessonTitle}>{unit.title}</Text>
            <Text style={styles.lessonMeta}>{unit.goal}</Text>
            <Text style={styles.lessonMeta}>Grammar: {unit.grammar.join(' · ')}</Text>
            <Text style={styles.lessonMeta}>{!unlocked?(levelUnlocked?'Complete the previous unit to unlock':`Complete the previous level to unlock`):complete?'Completed':lessonAvailable?'Lesson ready':'Lesson content planned'}</Text>
          </View>
          <Text style={styles.chevron}>{lessonAvailable&&unlocked?'›':'•'}</Text>
        </TouchableOpacity>;
        return lessonAvailable && unlocked
          ? <Link key={unit.id} href={{pathname:'/lesson/[id]',params:{id:unit.id}}} asChild>{content}</Link>
          : <View key={unit.id}>{content}</View>;
      })}
    </View>)}
  </ScrollView></SafeAreaView>;
}
