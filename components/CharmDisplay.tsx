import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface CharmDisplayProps {
  date: string;
  message: string;
}

export function CharmDisplay({ date, message }: CharmDisplayProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          testID="charm-image"
          source={require('../assets/charm.jpg')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0f2e2e',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#c9a84c',
    padding: 28,
    alignItems: 'center',
    shadowColor: '#c9a84c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 18,
    elevation: 12,
    width: 300,
  },
  imageWrapper: {
    shadowColor: '#c9a84c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  image: {
    width: 240,
    height: 240,
    borderRadius: 12,
  },
  date: {
    marginTop: 20,
    color: '#c9a84c',
    fontSize: 15,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  message: {
    marginTop: 10,
    color: '#d4c9a8',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },
});
