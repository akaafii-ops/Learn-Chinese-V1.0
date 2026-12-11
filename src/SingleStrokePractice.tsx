import { useMemo, useState } from 'react';
import { PanResponder, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

type Point = { x:number; y:number };

export default function SingleStrokePractice() {
  const [points, setPoints] = useState<Point[]>([]);
  const [message, setMessage] = useState('');
  const responder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: event => {
      const { locationX, locationY } = event.nativeEvent;
      setPoints([{x:locationX,y:locationY}]);
      setMessage('');
    },
    onPanResponderMove: event => {
      const { locationX, locationY } = event.nativeEvent;
      setPoints(current => [...current,{x:locationX,y:locationY}]);
    },
  }), []);

  const checkStroke = () => {
    if (points.length < 2) {
      setMessage('Draw the stroke from the left side to the right side.');
      return;
    }
    const first = points[0];
    const last = points[points.length-1];
    const rightward = last.x-first.x > 80;
    const mostlyHorizontal = Math.max(...points.map(point=>point.y))-Math.min(...points.map(point=>point.y)) < 45;
    setMessage(rightward && mostlyHorizontal
      ? 'Good: one horizontal stroke moving left to right.'
      : 'Try again: use one steady left-to-right horizontal stroke.');
  };

  return <View style={{marginTop:16}}>
    <Text style={styles.section}>Trace 一 (yī) · one stroke</Text>
    <Text style={styles.lessonMeta}>Start on the left and draw one horizontal stroke toward the right.</Text>
    <View {...responder.panHandlers} style={{height:170,backgroundColor:'white',borderRadius:18,borderWidth:1,borderColor:'#E9E4DA',overflow:'hidden',marginTop:12}}>
      <Text pointerEvents="none" style={{position:'absolute',alignSelf:'center',top:36,fontSize:90,color:'#E7E2D9'}}>一</Text>
      {points.map((point,index)=><View key={index} pointerEvents="none" style={{position:'absolute',left:point.x-4,top:point.y-4,width:8,height:8,borderRadius:4,backgroundColor:'#398965'}} />)}
    </View>
    <View style={{flexDirection:'row',gap:10}}>
      <TouchableOpacity style={[styles.option,{flex:1}]} onPress={() => {setPoints([]);setMessage('');}}><Text style={styles.optionText}>Clear</Text></TouchableOpacity>
      <TouchableOpacity style={[styles.option,{flex:1}]} onPress={checkStroke}><Text style={styles.optionText}>Check stroke</Text></TouchableOpacity>
    </View>
    {!!message && <Text style={styles.body}>{message}</Text>}
    <Text style={styles.lessonMeta}>This starter recognizer checks stroke direction and shape for 一 only. It is not a full handwriting system.</Text>
  </View>;
}
