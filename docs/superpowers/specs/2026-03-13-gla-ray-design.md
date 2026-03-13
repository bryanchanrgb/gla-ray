# Gla-Ray: Design Spec

**Date:** 2026-03-13
**Tagline:** May the galaxy give you a ray of power.
**Purpose:** A daily lucky charm app that gives the user peace of mind.

---

## Overview

A single-screen React Native (Expo) mobile app for iOS and Android. The user presses a button once per day to generate their lucky charm. An animation and sound play, then a charm card is revealed. The charm expires at midnight and the button reappears the next day.

---

## Stack

- **Framework:** Expo managed workflow (TypeScript)
- **Audio:** `expo-av`
- **Animation:** `react-native-reanimated`
- **Persistence:** `@react-native-async-storage/async-storage`
- **Routing:** Expo Router (single screen)

---

## Project Structure

```
gla-ray/
├── app/
│   └── index.tsx          # Single home screen
├── components/
│   ├── CharmButton.tsx    # Generate button with shake + ascent animation
│   └── CharmDisplay.tsx   # Charm image + date + mystical message card
├── hooks/
│   └── useCharm.ts        # Charm state: load, save, expiry check
├── assets/
│   ├── charm.jpg          # Static placeholder image (user-supplied)
│   └── bowl-chime.m4a     # Meditation bowl chime sound
└── constants/
    └── messages.ts        # Placeholder mystical message string
```

---

## App States

Two states managed by `useCharm`:

| State | Condition | UI |
|---|---|---|
| `idle` | No charm stored, or stored date ≠ today | Button visible |
| `charmed` | Stored date = today | Charm card visible |

On app open/foreground, the stored `YYYY-MM-DD` date is compared to today's local date. Mismatch or missing = `idle`.

---

## User Flow

1. User opens app → `idle` state → button displayed.
2. User presses button:
   - Button disabled immediately (prevents double-tap).
   - Bowl chime plays via `expo-av`.
   - **Shake animation** — button shakes horizontally (~400ms, `withSequence` + `withTiming`).
   - **Ascent animation** — background layer translates downward (`translateY: 0 → +300`) while a starfield layer enters from above, creating the illusion of the camera rising toward the stars (~600ms). Button fades out during ascent.
   - Charm card fades and drifts upward into position (~500ms).
3. `useCharm` writes `{ date: "YYYY-MM-DD" }` to AsyncStorage → state becomes `charmed`.
4. App remains on charm display until next open after midnight.

---

## Animation Detail

### Camera-Pan Ascent
The effect simulates the user's point of view rising to the stars — not objects flying upward. Implementation:
- Background layer: `translateY` animates from `0` to `+300` (world scrolls down).
- Starfield/sky layer: enters from top of screen, drifting into view.
- Button: fades out with `opacity: 1 → 0` during ascent.
- Total ascent duration: ~600ms.

### Charm Card Entrance
- Starts slightly below final position and at `opacity: 0`.
- Animates to final position at `opacity: 1` over ~500ms.

---

## Charm Display

- **Card style:** Dark, earthy-mystical (deep teal / warm amber-dark tones), soft shadow and golden border glow.
- **Charm image:** `charm.jpg` centered, roughly square, with glowing golden shadow border.
- **Date:** Formatted as `Month DD, YYYY` (e.g., `March 13, 2026`), muted gold serif-style font, below image.
- **Mystical message:** Static placeholder string: `"The cosmos holds your path in light."` Centered, soft italic, below date.
- No interactions on the charm display — view only.

---

## Visual Aesthetic

**Mystical/earthy** — warm amber and deep teal palette, crystal/gem texture feel, grounded spiritual atmosphere.

---

## Persistence

- `AsyncStorage` key: `gla-ray-charm`
- Value: `{ date: "YYYY-MM-DD" }`
- Read on app open; write after animation completes.

---

## Error Handling

| Scenario | Behavior |
|---|---|
| AsyncStorage read/write fails | Default to `idle` state, no error UI |
| Audio fails to load/play | Animation proceeds silently |
| Multiple taps | Button disabled on first press, re-enabled never (charm generated) |
| First launch | No stored charm → `idle` state immediately |

---

## Out of Scope (v1)

- Push notifications for charm expiry
- Dynamic/AI-generated images
- Date-seeded or randomized mystical messages
- App store distribution setup (EAS Build)
- Onboarding / splash screen beyond Expo default
