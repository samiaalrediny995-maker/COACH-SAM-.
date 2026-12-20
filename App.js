import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>COACH SAM 💪</Text>
      <Text style={styles.subtitle}>
        مرحباً بك في تطبيقك الرياضي
      </Text>
      <Text>ابدأ رحلتك نحو اللياقة!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111111',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  subtitle: {
    fontSize: 20,
    color: '#FFFFFF',
    marginVertical: 20,
  },
});
