# Gla-Ray

> May the galaxy give you a ray of power.

A daily lucky charm app for iOS and Android. Press a button once a day to receive your charm — a meditation bowl chime plays, the screen rises toward the stars, and your charm card is revealed. The charm lasts until midnight.

## Features

- One button, one charm, one day
- Bowl chime sound + shake animation + camera-ascent transition
- Charm card with image, today's date, and a mystical message
- Charm persists across app restarts; expires at midnight
- Graceful fallback if audio or storage is unavailable

## Stack

- [Expo](https://expo.dev) SDK 55 (managed workflow, TypeScript)
- [Expo Router](https://expo.github.io/router) — single screen
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) — animations
- [expo-av](https://docs.expo.dev/versions/latest/sdk/av/) — audio
- [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/) — persistence

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) (v55+) or open in a simulator.

## Project Structure

```
app/
  index.tsx          # Home screen: animation orchestration
  _layout.tsx        # Root layout (header hidden)
components/
  CharmButton.tsx    # Generate button (presentational)
  CharmDisplay.tsx   # Charm card: image + date + message (presentational)
hooks/
  useCharm.ts        # State machine + AsyncStorage persistence
constants/
  messages.ts        # Placeholder mystical message
assets/
  charm.jpg          # Charm image
  bowl-chime.m4a     # Meditation bowl chime audio
```

## Running Tests

```bash
npx jest
```

15 tests across 3 suites (useCharm, CharmButton, CharmDisplay).
