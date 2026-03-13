import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Dimensions, StatusBar } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Audio } from 'expo-av';
import { useCharm } from '../hooks/useCharm';
import { CharmButton } from '../components/CharmButton';
import { CharmDisplay } from '../components/CharmDisplay';
import { DAILY_MESSAGE } from '../constants/messages';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Static star positions — deterministic so they don't re-randomize on render
const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: ((i * 73 + 17) % 100) + '%',
  top: ((i * 37 + 53) % 100) + '%',
  size: (i % 3) + 1,
  opacity: 0.3 + (i % 6) * 0.08,
}));

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function HomeScreen() {
  const { state, generateCharm } = useCharm();
  const [isAnimating, setIsAnimating] = useState(false);
  // Tracks whether the current 'charmed' state was set by an animation (true)
  // or loaded from storage (false). Used to skip the snap logic after animation.
  const fromAnimationRef = useRef(false);

  // Animation shared values — all start at "idle" position
  const bgTranslateY = useSharedValue(0);
  const starsTranslateY = useSharedValue(-SCREEN_HEIGHT);
  const buttonOpacity = useSharedValue(0); // starts invisible, fades in when loaded
  const shakeX = useSharedValue(0);
  const charmOpacity = useSharedValue(0);
  const charmTranslateY = useSharedValue(50);

  // Respond to state changes from storage or after animation completes
  useEffect(() => {
    if (state === 'idle') {
      setIsAnimating(false);
      buttonOpacity.value = withTiming(1, { duration: 400 });
    } else if (state === 'charmed') {
      setIsAnimating(false);
      if (!fromAnimationRef.current) {
        // Came from storage on app open — snap directly to charmed position
        bgTranslateY.value = SCREEN_HEIGHT;
        starsTranslateY.value = 0;
        buttonOpacity.value = 0;
        charmOpacity.value = 1;
        charmTranslateY.value = 0;
      }
      fromAnimationRef.current = false;
    }
  }, [state]);

  const bgStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bgTranslateY.value }],
  }));

  const starsStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: starsTranslateY.value }],
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ translateX: shakeX.value }],
  }));

  const charmStyle = useAnimatedStyle(() => ({
    opacity: charmOpacity.value,
    transform: [{ translateY: charmTranslateY.value }],
  }));

  const handlePress = async () => {
    if (isAnimating || state !== 'idle') return;
    fromAnimationRef.current = true;
    setIsAnimating(true);

    // Play bowl chime — fire and forget, silent on failure
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../assets/bowl-chime.m4a'),
        { shouldPlay: true }
      );
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch {
      // silent
    }

    // Phase 1: Shake (~400ms)
    shakeX.value = withSequence(
      withTiming(-14, { duration: 55 }),
      withTiming(14, { duration: 55 }),
      withTiming(-10, { duration: 55 }),
      withTiming(10, { duration: 55 }),
      withTiming(-6, { duration: 55 }),
      withTiming(6, { duration: 55 }),
      withTiming(-3, { duration: 40 }),
      withTiming(0, { duration: 30 })
    );

    // Phase 2: Camera ascent — world scrolls down, stars enter from above (~600ms)
    bgTranslateY.value = withDelay(400, withTiming(SCREEN_HEIGHT, { duration: 600 }));
    starsTranslateY.value = withDelay(400, withTiming(0, { duration: 600 }));
    buttonOpacity.value = withDelay(400, withTiming(0, { duration: 300 }));

    // Phase 3: Charm card rises up into place (~500ms, after ascent)
    // On completion: call generateCharm() which sets state → 'charmed' →
    // triggers useEffect above → setIsAnimating(false). This ordering ensures
    // isAnimating is never reset before state becomes 'charmed' (no re-press race).
    charmOpacity.value = withDelay(1100, withTiming(1, { duration: 500 }));
    charmTranslateY.value = withDelay(
      1100,
      withTiming(0, { duration: 500 }, () => {
        runOnJS(generateCharm)();
      })
    );
  };

  const today = formatDate(new Date());

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Earth background layer — scrolls downward during ascent */}
      <Animated.View style={[StyleSheet.absoluteFill, styles.earthBg, bgStyle]} />

      {/* Starfield layer — enters from above during ascent */}
      <Animated.View style={[StyleSheet.absoluteFill, styles.starsBg, starsStyle]}>
        {STARS.map((star) => (
          <View
            key={star.id}
            style={{
              position: 'absolute',
              left: star.left as any,
              top: star.top as any,
              width: star.size,
              height: star.size,
              borderRadius: star.size / 2,
              backgroundColor: '#ffffff',
              opacity: star.opacity,
            }}
          />
        ))}
      </Animated.View>

      {/* Button layer — pointerEvents blocks interaction during animation or charmed state */}
      <Animated.View
        style={[styles.centered, buttonStyle]}
        pointerEvents={state === 'idle' && !isAnimating ? 'auto' : 'none'}
      >
        <CharmButton onPress={handlePress} disabled={isAnimating} />
      </Animated.View>

      {/* Charm card layer */}
      <Animated.View
        style={[styles.centered, charmStyle]}
        pointerEvents={state === 'charmed' ? 'auto' : 'none'}
      >
        <CharmDisplay date={today} message={DAILY_MESSAGE} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1a1a',
  },
  earthBg: {
    backgroundColor: '#1a2e1a',
  },
  starsBg: {
    backgroundColor: '#060612',
  },
  centered: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
