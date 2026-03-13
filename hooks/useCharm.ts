import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'gla-ray-charm';

export type CharmState = 'loading' | 'idle' | 'charmed';

interface StoredCharm {
  date: string; // YYYY-MM-DD
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

interface UseCharmReturn {
  state: CharmState;
  generateCharm: () => Promise<void>;
}

export function useCharm(): UseCharmReturn {
  const [state, setState] = useState<CharmState>('loading');

  useEffect(() => {
    async function load() {
      if (__DEV__) {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setState('idle');
        return;
      }
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const stored: StoredCharm = JSON.parse(raw);
          if (stored.date === getTodayString()) {
            setState('charmed');
            return;
          }
        }
      } catch {
        // fall through to idle
      }
      setState('idle');
    }
    load();
  }, []);

  const generateCharm = async (): Promise<void> => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ date: getTodayString() })
      );
    } catch {
      // silent — still mark as charmed in memory
    }
    setState('charmed');
  };

  return { state, generateCharm };
}
