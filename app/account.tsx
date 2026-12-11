import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { styles } from '../src/styles';
import { useAuth } from '../src/auth';
import { supabase } from '../src/supabase';

export default function Account() {
  const { session, configured } = useAuth();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  async function sendLink() {
    if (!supabase) return Alert.alert('Cloud setup needed', 'Add your Supabase project URL and public anon key to the app configuration.');
    if (!email.trim()) return Alert.alert('Enter your email address');
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim() });
    setBusy(false);
    Alert.alert(error ? 'Could not send sign-in link' : 'Check your email', error?.message ?? 'Tap the secure sign-in link to connect your account.');
  }
  return <SafeAreaView style={styles.page}><View style={styles.lessonPage}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>‹  Back</Text></TouchableOpacity><Text style={styles.eyebrow}>YOUR ACCOUNT</Text><Text style={styles.title}>{session ? 'You’re signed in' : 'Sync your progress'}</Text><Text style={styles.heroBody}>{session ? session.user.email : 'Sign in with a secure email link to back up your lesson progress and continue across devices.'}</Text>{!session && <><TextInput autoCapitalize="none" keyboardType="email-address" style={styles.input} placeholder="Email address" value={email} onChangeText={setEmail}/><TouchableOpacity style={styles.primary} disabled={busy} onPress={sendLink}><Text style={styles.primaryText}>{busy ? 'Sending…' : 'Email me a sign-in link'}</Text></TouchableOpacity>{!configured && <Text style={styles.lessonMeta}>Cloud sync becomes available after Supabase setup.</Text>}</>}</View></SafeAreaView>;
}
