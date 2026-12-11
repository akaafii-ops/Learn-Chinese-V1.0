import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { getDueReviews, ReviewItem, saveReviewResult } from '../src/progress';
import { styles } from '../src/styles';

export default function Review() {
  const db = useSQLiteContext();
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    let active = true;
    setLoading(true);
    getDueReviews(db)
      .then(rows => { if (active) setItems(rows); })
      .catch(error => Alert.alert('Could not load review queue', String(error)))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [db]);

  useFocusEffect(refresh);

  const rate = async (quality: number) => {
    const item = items[0];
    if (!item) return;
    try {
      await saveReviewResult(db, item.word_id, quality);
      setItems(rows => rows.slice(1));
      setRevealed(false);
    } catch (error) {
      Alert.alert('Could not save review', String(error));
    }
  };

  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>SMART REVISION · DUE ITEMS {items.length}</Text>
    <Text style={styles.title}>Review words</Text>
    <Text style={styles.heroBody}>Retrieve each word before revealing its meaning. Rate honestly so the next review is scheduled at a useful interval.</Text>
    {loading ? <Text style={styles.lessonMeta}>Loading your local review queue…</Text> : items.length === 0
      ? <View style={styles.aiCard}><Text style={styles.aiTitle}>You’re up to date</Text><Text style={styles.heroBody}>Complete a lesson to add its vocabulary to spaced review. New words enter the queue immediately.</Text></View>
      : <View style={styles.wordCard}>
        <Text style={styles.muted}>CARD {items.length} DUE</Text>
        <Text style={styles.hanziBig}>{items[0].hanzi}</Text>
        {revealed ? <>
          <Text style={styles.pinyin}>{items[0].pinyin}</Text>
          <Text style={styles.wordMeaning}>{items[0].meaning}</Text>
          <Text style={styles.lessonMeta}>How well did you recall it?</Text>
          <View style={{ width:'100%' }}>
            {[{label:'Again',quality:1},{label:'Hard',quality:3},{label:'Good',quality:4},{label:'Easy',quality:5}].map(option =>
              <TouchableOpacity key={option.label} style={styles.option} onPress={() => rate(option.quality)} accessibilityRole="button">
                <Text style={styles.optionText}>{option.label}</Text>
              </TouchableOpacity>
            )}
          </View>
        </> : <TouchableOpacity style={styles.primary} onPress={() => setRevealed(true)} accessibilityRole="button"><Text style={styles.primaryText}>Reveal meaning</Text></TouchableOpacity>}
      </View>}
  </ScrollView></SafeAreaView>;
}
