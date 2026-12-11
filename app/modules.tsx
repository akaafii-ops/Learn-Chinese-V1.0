import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { learningModules } from '../src/moduleCatalog';
import { styles } from '../src/styles';

const stateLabel = {
  available: 'READY',
  partial: 'IN PROGRESS',
  'requires-content': 'NEEDS LICENSED CONTENT',
} as const;

export default function Modules() {
  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>LEARNING TOOLKIT · 15 MODULES</Text>
    <Text style={styles.title}>Choose what to practise</Text>
    <Text style={styles.heroBody}>The course combines language skills, review, culture, and exam practice. Some advanced tools are still being built; audio and speech tools stay clearly marked until licensed assets and assessment are ready.</Text>
    {learningModules.map(module => <Link key={module.id} href={{ pathname:'/module/[id]', params:{id:module.id} }} asChild>
      <TouchableOpacity style={styles.lesson} accessibilityRole="button">
        <View style={[styles.lessonIcon,{backgroundColor:'#DFF4E9'}]}><Text style={styles.hanzi}>{module.icon}</Text></View>
        <View style={{flex:1}}>
          <Text style={styles.lessonTitle}>{module.title}</Text>
          <Text style={styles.lessonMeta}>{module.summary}</Text>
          <Text style={[styles.muted,{marginTop:6}]}>{stateLabel[module.state]}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>
    </Link>)}
  </ScrollView></SafeAreaView>;
}
