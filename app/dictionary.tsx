import { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import { vocabulary } from '../src/curriculum';
import { styles } from '../src/styles';

export default function Dictionary() {
  const db = useSQLiteContext();
  const [query, setQuery] = useState('');
  const [pinyinVisible, setPinyinVisible] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const rows = useMemo(
    () => vocabulary.filter(word =>
      (!showFavorites || favorites.has(`${word.lessonId}:${word.hanzi}`)) &&
      `${word.hanzi} ${word.pinyin} ${word.meaning}`.toLowerCase().includes(query.toLowerCase()),
    ),
    [favorites,query,showFavorites],
  );

  useEffect(() => {
    Promise.all([
      db.getFirstAsync<{value:string}>('SELECT value FROM learner_settings WHERE key = ?', 'pinyinVisible'),
      db.getAllAsync<{word_key:string}>('SELECT word_key FROM dictionary_favorites'),
      db.getAllAsync<{query:string}>('SELECT query FROM dictionary_search_history ORDER BY searched_at DESC LIMIT 8'),
    ]).then(([setting,favoriteRows,historyRows]) => {
      setPinyinVisible(setting?.value !== 'false');
      setFavorites(new Set(favoriteRows.map(row=>row.word_key)));
      setHistory(historyRows.map(row=>row.query));
    }).catch(error => console.warn('Could not load dictionary preferences.', error));
  }, [db]);

  const submitSearch = async () => {
    const value=query.trim();
    if (!value) return;
    try {
      await db.runAsync('INSERT OR REPLACE INTO dictionary_search_history (query, searched_at) VALUES (?, ?)',value,new Date().toISOString());
      const recent=await db.getAllAsync<{query:string}>('SELECT query FROM dictionary_search_history ORDER BY searched_at DESC LIMIT 8');
      setHistory(recent.map(row=>row.query));
    } catch (error) {
      Alert.alert('Search not saved',String(error));
    }
  };

  const toggleFavorite = async (wordKey:string) => {
    try {
      if (favorites.has(wordKey)) await db.runAsync('DELETE FROM dictionary_favorites WHERE word_key = ?',wordKey);
      else await db.runAsync('INSERT OR IGNORE INTO dictionary_favorites (word_key, created_at) VALUES (?, ?)',wordKey,new Date().toISOString());
      setFavorites(current=>{
        const next=new Set(current);
        if(next.has(wordKey)) next.delete(wordKey); else next.add(wordKey);
        return next;
      });
    } catch (error) {
      Alert.alert('Favorite not saved',String(error));
    }
  };

  return <SafeAreaView style={styles.page}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>WORD BANK · {vocabulary.length} STARTER ENTRIES</Text>
    <Text style={styles.title}>Dictionary</Text>
    <TextInput style={styles.input} placeholder="Search Chinese, Pinyin, English" value={query} onChangeText={setQuery} onSubmitEditing={submitSearch} accessibilityLabel="Search Chinese, Pinyin, or English" returnKeyType="search" />
    <View style={{flexDirection:'row',gap:10}}>
      <TouchableOpacity style={[styles.option,{flex:1},!showFavorites&&styles.optionSelected]} onPress={()=>setShowFavorites(false)}><Text style={styles.optionText}>All words</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.option,{flex:1},showFavorites&&styles.optionSelected]} onPress={()=>setShowFavorites(true)}><Text style={styles.optionText}>Saved {favorites.size}</Text></TouchableOpacity>
    </View>
    {!!history.length&&<View style={{marginTop:16}}><Text style={styles.lessonMeta}>RECENT SEARCHES</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginTop:8}}>{history.map(item=><TouchableOpacity key={item} style={styles.option} onPress={()=>setQuery(item)}><Text style={styles.optionText}>{item}</Text></TouchableOpacity>)}</View></View>}
    {rows.map(word=>{
      const wordKey=`${word.lessonId}:${word.hanzi}`;
      return <View key={wordKey} style={styles.lesson}>
        <Text style={styles.hanzi}>{word.hanzi}</Text>
        <View style={{flex:1,marginLeft:14}}>
          <Text style={styles.lessonTitle}>{word.meaning}</Text>
          <Text style={styles.lessonMeta}>{pinyinVisible ? `${word.pinyin} · ` : ''}HSK {word.level}</Text>
        </View>
        <TouchableOpacity onPress={()=>toggleFavorite(wordKey)} accessibilityRole="button" accessibilityLabel={favorites.has(wordKey)?'Remove saved word':'Save word'}>
          <Text style={styles.hanzi}>{favorites.has(wordKey)?'★':'☆'}</Text>
        </TouchableOpacity>
      </View>;
    })}
    {!rows.length&&<Text style={styles.heroBody}>{showFavorites&&!favorites.size?'No saved words yet. Tap the star on any entry to add it.':'No matching entries in the current starter word bank.'}</Text>}
  </ScrollView></SafeAreaView>;
}
