import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Share, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const QUOTES = [
  { text: 'The only thing we have to fear is fear itself.', author: 'Franklin D. Roosevelt' },
  { text: 'I think, therefore I am.', author: 'René Descartes' },
  { text: 'The unexamined life is not worth living.', author: 'Socrates' },
  { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
  { text: 'Well done is better than well said.', author: 'Benjamin Franklin' },
  { text: 'The journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
  { text: 'Imagination is more important than knowledge.', author: 'Albert Einstein' },
  { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
  { text: 'Genius is one percent inspiration and ninety-nine percent perspiration.', author: 'Thomas Edison' },
  { text: 'Nothing in life is to be feared, it is only to be understood.', author: 'Marie Curie' },
  { text: 'If I have seen further, it is by standing on the shoulders of giants.', author: 'Isaac Newton' },
  { text: 'Injustice anywhere is a threat to justice everywhere.', author: 'Martin Luther King Jr.' },
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein' },
  { text: 'Light tomorrow with today.', author: 'Elizabeth Barrett Browning' },
  { text: 'Dream big and dare to fail.', author: 'Norman Vaughan' },
  { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
];

// Each quote gets a new background colour
const COLORS = ['#0f766e', '#7c3aed', '#be185d', '#b45309', '#1d4ed8', '#15803d', '#9f1239', '#334155'];

const randomIndex = (exclude, max) => {
  let i;
  do { i = Math.floor(Math.random() * max); } while (i === exclude && max > 1);
  return i;
};

export default function App() {
  const [q, setQ] = useState(() => randomIndex(-1, QUOTES.length)); // random quote on open
  const [c, setC] = useState(() => randomIndex(-1, COLORS.length));
  const fade = useRef(new Animated.Value(1)).current;
  const quote = QUOTES[q];

  const next = () => {
    Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
      setQ((i) => randomIndex(i, QUOTES.length));
      setC((i) => randomIndex(i, COLORS.length));
      Animated.timing(fade, { toValue: 1, duration: 260, useNativeDriver: true }).start();
    });
  };

  const share = () => Share.share({ message: `"${quote.text}" — ${quote.author}` }).catch(() => {});

  return (
    <View style={[s.screen, { backgroundColor: COLORS[c] }]}>
      <StatusBar style="light" />
      <Text style={s.brand}>QUOTE OF THE MOMENT</Text>

      <Animated.View style={[s.center, { opacity: fade }]}>
        <Text style={s.mark}>“</Text>
        <Text style={s.quote}>{quote.text}</Text>
        <View style={s.line} />
        <Text style={s.author}>{quote.author}</Text>
      </Animated.View>

      <View style={s.bottom}>
        <TouchableOpacity onPress={share}>
          <Text style={s.share}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.fab} onPress={next} activeOpacity={0.8}>
          <Text style={s.fabText}>New{'\n'}Quote</Text>
        </TouchableOpacity>
        <View style={{ width: 50 }} />
      </View>
    </View>
  );
}

const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';

const s = StyleSheet.create({
  screen: { flex: 1, paddingTop: 70, paddingBottom: 40, paddingHorizontal: 28 },
  brand: { color: 'rgba(255,255,255,0.7)', letterSpacing: 3, fontSize: 12, textAlign: 'center', fontWeight: '700' },
  center: { flex: 1, justifyContent: 'center' },
  mark: { color: 'rgba(255,255,255,0.35)', fontSize: 110, lineHeight: 100, fontFamily: serif },
  quote: { color: '#fff', fontSize: 32, lineHeight: 44, fontFamily: serif, fontWeight: '600' },
  line: { width: 50, height: 3, backgroundColor: '#fff', marginTop: 28, marginBottom: 14, opacity: 0.8 },
  author: { color: 'rgba(255,255,255,0.9)', fontSize: 18, letterSpacing: 1 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  share: { color: '#fff', fontSize: 16, fontWeight: '600', width: 50 },
  fab: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', elevation: 6, shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  fabText: { color: '#1f2937', fontWeight: '800', textAlign: 'center', fontSize: 15, lineHeight: 19 },
});
