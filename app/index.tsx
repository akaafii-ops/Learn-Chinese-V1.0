import { useCallback, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useFocusEffect } from 'expo-router';
import { styles } from '../src/styles';
import { useAuth } from '../src/auth';
import { useSQLiteContext } from 'expo-sqlite';
import { syncProgress } from '../src/progress';
import { courseMap } from '../src/courseMap';
import { foundationUnitIds, integratedLessons } from '../src/lessonContent';

export default function Home() {
  const [tab,setTab]=useState('Home');
  const { session }=useAuth();
  const db=useSQLiteContext();
  const [completed,setCompleted]=useState(0);
  const [completedIds,setCompletedIds]=useState<Set<string>>(new Set());
  const [dailyTarget,setDailyTarget]=useState('10');
  useFocusEffect(useCallback(()=>{let active=true;db.getAllAsync<{lesson_id:string}>('SELECT lesson_id FROM progress').then(rows=>{if(!active)return;const ids=new Set(rows.map(row=>row.lesson_id));const unitIds=new Set(courseMap.flatMap(level=>level.units.map(unit=>unit.id)));setCompletedIds(ids);setCompleted(rows.filter(row=>unitIds.has(row.lesson_id)).length);}).catch(error=>console.warn('Could not refresh course progress.',error));db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?','dailyTarget').then(value=>{if(active)setDailyTarget(value?.value??'10');}).catch(error=>console.warn('Could not load daily target.',error));if(session)syncProgress(db,session.user.id).catch(error=>console.warn('Progress sync failed; local progress remains available.',error));return()=>{active=false;};},[db,session]));
  const nextFoundation=foundationUnitIds.find(id=>!completedIds.has(id));
  const nextLevel=courseMap.find(level=>level.units.some(unit=>!completedIds.has(unit.id)));
  const nextUnit=nextLevel?.units.find(unit=>!completedIds.has(unit.id));
  const nextLesson=nextFoundation?integratedLessons[nextFoundation]:nextUnit?integratedLessons[nextUnit.id]:undefined;
  const tabs=[{name:'Home',href:'/' as const},{name:'Course',href:'/course' as const},{name:'Review',href:'/review' as const},{name:'Dictionary',href:'/dictionary' as const}];
  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.top}><View><Text style={styles.eyebrow}>你好 · NI HAO</Text><Text style={styles.title}>Your Mandarin journey</Text></View><Link href="/account" asChild><TouchableOpacity style={styles.streak}><Text style={styles.streak}>{session?'☁ Synced':'👤 Sign in'}</Text></TouchableOpacity></Link></View>
    <View style={styles.hero}><Text style={styles.heroLabel}>YOUR COURSE PROGRESS</Text><Text style={styles.heroTitle}>A little Chinese, every day.</Text><Text style={styles.heroBody}>{completed} of 45 planned units completed.</Text><View style={styles.progressTrack}><View style={[styles.progressFill,{width:`${Math.min(100,Math.round(completed/45*100))}%`}]}/></View><Text style={styles.heroBody}>Daily target: {dailyTarget} minutes. Study time is not automatically timed yet.</Text></View>
    <View style={styles.sectionRow}><Text style={styles.section}>Continue learning</Text><Text style={styles.muted}>{nextFoundation?'FOUNDATIONS':nextLevel?`${nextLevel.name.split('·')[0].trim()} · ${nextLevel.units.filter(unit=>completedIds.has(unit.id)).length} / ${nextLevel.units.length}`:'COURSE COMPLETE'}</Text></View>
    {nextLesson ? <Link href={{pathname:'/lesson/[id]',params:{id:nextLesson.unitId}}} asChild><TouchableOpacity style={styles.lesson}><View style={[styles.lessonIcon,{backgroundColor:'#D9F4EA'}]}><Text style={styles.hanzi}>学</Text></View><View style={{flex:1}}><Text style={styles.lessonTitle}>{nextLesson.title}</Text><Text style={styles.lessonMeta}>{nextLesson.objective}</Text></View><Text style={styles.chevron}>›</Text></TouchableOpacity></Link> : <View style={styles.aiCard}><Text style={styles.aiTitle}>HSK 1 units complete</Text><Text style={styles.heroBody}>Review your vocabulary or explore the full course map to continue.</Text></View>}
    <Link href="/course" asChild><TouchableOpacity style={styles.aiButton}><Text style={styles.aiButtonText}>View full 45-unit course map →</Text></TouchableOpacity></Link>
    <Link href="/modules" asChild><TouchableOpacity style={styles.aiButton}><Text style={styles.aiButtonText}>Explore all 15 learning modules →</Text></TouchableOpacity></Link>
    <View style={styles.aiCard}><Text style={styles.aiTitle}>Practice with your AI tutor</Text><Text style={styles.heroBody}>Ask questions and try a real conversation in Chinese.</Text><Link href="/tutor" asChild><TouchableOpacity style={styles.aiButton}><Text style={styles.aiButtonText}>Meet your tutor  →</Text></TouchableOpacity></Link></View>
  </ScrollView><View style={styles.nav}>{tabs.map(t=><Link key={t.name} href={t.href} asChild><TouchableOpacity onPress={()=>setTab(t.name)}><Text style={[styles.navText,tab===t.name&&styles.navActive]}>{t.name}</Text></TouchableOpacity></Link>)}</View></SafeAreaView>;
}
