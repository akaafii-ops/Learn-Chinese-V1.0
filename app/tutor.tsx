import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { styles } from '../src/styles';
import { useAuth } from '../src/auth';

export default function Tutor() {
  const { session } = useAuth();
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  async function ask() {
    if (!question.trim()) return;
    if (!session) return router.push('/account');
    const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
    if (!url) return Alert.alert('Tutor setup needed', 'Connect the secure Supabase backend to enable your AI tutor.');
    setBusy(true);
    try {
      const response = await fetch(`${url}/functions/v1/tutor`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '', Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ message: question }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Tutor is temporarily unavailable');
      setReply(data.reply);
    } catch (error) { Alert.alert('Could not reach tutor', error instanceof Error ? error.message : 'Please try again.'); }
    finally { setBusy(false); }
  }
  return <SafeAreaView style={styles.page}><View style={styles.lessonPage}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹  Back</Text></TouchableOpacity><Text style={styles.eyebrow}>你的中文伙伴</Text><Text style={styles.title}>AI Mandarin tutor</Text><Text style={styles.heroBody}>Ask in English or Chinese. Get friendly corrections, explanations, and beginner-level conversation practice.</Text><TextInput style={styles.input} multiline placeholder="For example: When do I use 你好吗?" value={question} onChangeText={setQuestion}/><TouchableOpacity style={styles.primary} onPress={ask}><Text style={styles.primaryText}>{busy ? 'Thinking…' : 'Ask your tutor'}</Text></TouchableOpacity>{!!reply && <View style={styles.reply}><Text style={styles.section}>Your tutor</Text><Text style={styles.body}>{reply}</Text></View>}</View></SafeAreaView>;
}
