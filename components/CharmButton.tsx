import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';

interface CharmButtonProps {
  onPress: () => void;
  disabled: boolean;
}

export function CharmButton({ onPress, disabled }: CharmButtonProps) {
  return (
    <Pressable
      testID="charm-button"
      onPress={() => { if (!disabled) onPress(); }}
      style={({ pressed }) => [
        styles.button,
        pressed && !disabled && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
    >
      <View style={styles.inner}>
        <Text style={styles.symbol}>✦</Text>
        <Text style={styles.label}>Reveal Your Charm</Text>
        <Text style={styles.subtitle}>May the galaxy give you a ray of power</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: '#c9a84c',
    backgroundColor: 'rgba(15, 46, 46, 0.85)',
    paddingVertical: 24,
    paddingHorizontal: 40,
    alignItems: 'center',
    shadowColor: '#c9a84c',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonPressed: {
    shadowOpacity: 0.9,
    shadowRadius: 30,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  inner: {
    alignItems: 'center',
    gap: 6,
  },
  symbol: {
    fontSize: 28,
    color: '#c9a84c',
  },
  label: {
    color: '#e8dfc0',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#7a9e9e',
    fontSize: 11,
    fontStyle: 'italic',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
