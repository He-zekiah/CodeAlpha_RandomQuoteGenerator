import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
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

const pick = (exclude) => {
  let i;
  do {
    i = Math.floor(Math.random() * QUOTES.length);
  } while (i === exclude && QUOTES.length > 1);
  return i;
};

export default function App() {
  // A random quote is chosen every time the app opens
  const [index, setIndex] = useState(() => pick(-1));
  const quote = QUOTES[index];

  return (
    <SafeAreaView style={s.screen}>
      <StatusBar style="dark" />
      <Text style={s.title}>Daily Quote</Text>

      <View style={s.card}>
        <Text style={s.mark}>“</Text>
        <Text style={s.quote}>{quote.text}</Text>
        <Text style={s.author}>— {quote.author}</Text>
      </View>

      <TouchableOpacity style={s.button} onPress={() => setIndex(pick(index))}>
        <Text style={s.buttonText}>New Quote</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f7fb', padding: 24, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '700', textAlign: 'center', color: '#1f2a44', marginBottom: 24 },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 28, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
  mark: { fontSize: 56, color: '#4f6bed', lineHeight: 56 },
  quote: { fontSize: 24, color: '#1f2a44', lineHeight: 34, marginTop: 4 },
  author: { fontSize: 16, color: '#6b7794', marginTop: 20, textAlign: 'right', fontStyle: 'italic' },
  button: { backgroundColor: '#4f6bed', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 28 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 17 },
});
