# Pioneer DJ DDJ-FLX2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 103 mappings, plus 16 preset launching pads. 90 controls echo. Not yet tried on a real Pioneer DJ DDJ-FLX2.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-FLX2.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left CFX | CC 23 ch7 | Deck A: effect 1 mix | none |
| CHANNEL FADER 1 | CC 19 ch1 | Deck A: opacity | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right CFX | CC 24 ch7 | Deck B: effect 1 mix | none |
| CHANNEL FADER 2 | CC 19 ch2 | Deck B: opacity | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Left PAD 1 · HOT CUE | Note 8 ch8 | Deck A: effect 1 on / off | Note 8 ch8, velocity 127 |
| Slicer: Left PAD 2 · PAD FX | Note 9 ch8 | Deck A: effect 2 on / off | Note 9 ch8, velocity 127 |
| Slicer: Left PAD 3 · LOOP | Note 10 ch8 | Deck A: effect 3 on / off | Note 10 ch8, velocity 127 |
| Slicer: Left PAD 4 · SAMPLER | Note 11 ch8 | Deck A: effect 4 on / off | Note 11 ch8, velocity 127 |
| Slicer: Left PAD 5 | Note 12 ch8 | Deck A: tile FX on / off | Note 12 ch8, velocity 127 |
| Slicer: Left PAD 6 | Note 13 ch8 | Deck A: 3D FX on / off | Note 13 ch8, velocity 127 |
| Slicer: Left PAD 7 | Note 14 ch8 | Deck A: edge detect on / off | Note 14 ch8, velocity 127 |
| Slicer: Left PAD 8 | Note 15 ch8 | Deck A: luma key on / off | Note 15 ch8, velocity 127 |

### Right Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Right PAD 1 · HOT CUE | Note 8 ch10 | Deck B: effect 1 on / off | Note 8 ch10, velocity 127 |
| Slicer: Right PAD 2 · PAD FX | Note 9 ch10 | Deck B: effect 2 on / off | Note 9 ch10, velocity 127 |
| Slicer: Right PAD 3 · LOOP | Note 10 ch10 | Deck B: effect 3 on / off | Note 10 ch10, velocity 127 |
| Slicer: Right PAD 4 · SAMPLER | Note 11 ch10 | Deck B: effect 4 on / off | Note 11 ch10, velocity 127 |
| Slicer: Right PAD 5 | Note 12 ch10 | Deck B: tile FX on / off | Note 12 ch10, velocity 127 |
| Slicer: Right PAD 6 | Note 13 ch10 | Deck B: 3D FX on / off | Note 13 ch10, velocity 127 |
| Slicer: Right PAD 7 | Note 14 ch10 | Deck B: edge detect on / off | Note 14 ch10, velocity 127 |
| Slicer: Right PAD 8 | Note 15 ch10 | Deck B: luma key on / off | Note 15 ch10, velocity 127 |

### Left Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Left PAD 1 · HOT CUE | Note 24 ch8 | Strobe (hold) | Note 24 ch8, velocity 127 |
| Freeze: Left PAD 2 · PAD FX | Note 25 ch8 | One flash | Note 25 ch8, velocity 127 |
| Freeze: Left PAD 3 · LOOP | Note 26 ch8 | Blackout (hold) | Note 26 ch8, velocity 127 |
| Freeze: Left PAD 4 · SAMPLER | Note 27 ch8 | One blackout | Note 27 ch8, velocity 127 |
| Freeze: Left PAD 5 | Note 28 ch8 | Invert the picture (hold) | Note 28 ch8, velocity 127 |
| Freeze: Left PAD 6 | Note 29 ch8 | Tap the tempo | Note 29 ch8, velocity 127 |
| Freeze: Left PAD 7 | Note 30 ch8 | Random colours on both decks | Note 30 ch8, velocity 127 |
| Freeze: Left PAD 8 | Note 31 ch8 | Auto-cut on / off | Note 31 ch8, velocity 127 |

### Right Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Right PAD 1 · HOT CUE | Note 24 ch10 | Cut to the other deck | Note 24 ch10, velocity 127 |
| Freeze: Right PAD 2 · PAD FX | Note 25 ch10 | Fade to the other deck | Note 25 ch10, velocity 127 |
| Freeze: Right PAD 3 · LOOP | Note 26 ch10 | Crossfader to the middle | Note 26 ch10, velocity 127 |
| Freeze: Right PAD 4 · SAMPLER | Note 27 ch10 | TAKE the waiting preset | Note 27 ch10, velocity 127 |
| Freeze: Right PAD 5 | Note 28 ch10 | Previous blend mode | Note 28 ch10, velocity 127 |
| Freeze: Right PAD 6 | Note 29 ch10 | Next blend mode | Note 29 ch10, velocity 127 |
| Freeze: Right PAD 7 | Note 30 ch10 | Auto-cut half as often | Note 30 ch10, velocity 127 |
| Freeze: Right PAD 8 | Note 31 ch10 | Auto-cut twice as often | Note 31 ch10, velocity 127 |

### Left Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Left PAD 1 · HOT CUE | Note 16 ch8 | Deck A: mirror horizontal on / off | Note 16 ch8, velocity 127 |
| Pad FX 1: Left PAD 2 · PAD FX | Note 17 ch8 | Deck A: mirror vertical on / off | Note 17 ch8, velocity 127 |
| Pad FX 1: Left PAD 3 · LOOP | Note 18 ch8 | Deck A: flip horizontal on / off | Note 18 ch8, velocity 127 |
| Pad FX 1: Left PAD 4 · SAMPLER | Note 19 ch8 | Deck A: flip vertical on / off | Note 19 ch8, velocity 127 |
| Pad FX 1: Left PAD 5 | Note 20 ch8 | Deck A: play the frames backwards (hold) | Note 20 ch8, velocity 127 |
| Pad FX 1: Left PAD 6 | Note 21 ch8 | Deck A: play the animation backwards (hold) | Note 21 ch8, velocity 127 |
| Pad FX 1: Left PAD 7 | Note 22 ch8 | Deck A: jump to a random frame | Note 22 ch8, velocity 127 |
| Pad FX 1: Left PAD 8 | Note 23 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 23 ch8, velocity 127 |

### Right Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Right PAD 1 · HOT CUE | Note 16 ch10 | Deck B: mirror horizontal on / off | Note 16 ch10, velocity 127 |
| Pad FX 1: Right PAD 2 · PAD FX | Note 17 ch10 | Deck B: mirror vertical on / off | Note 17 ch10, velocity 127 |
| Pad FX 1: Right PAD 3 · LOOP | Note 18 ch10 | Deck B: flip horizontal on / off | Note 18 ch10, velocity 127 |
| Pad FX 1: Right PAD 4 · SAMPLER | Note 19 ch10 | Deck B: flip vertical on / off | Note 19 ch10, velocity 127 |
| Pad FX 1: Right PAD 5 | Note 20 ch10 | Deck B: play the frames backwards (hold) | Note 20 ch10, velocity 127 |
| Pad FX 1: Right PAD 6 | Note 21 ch10 | Deck B: play the animation backwards (hold) | Note 21 ch10, velocity 127 |
| Pad FX 1: Right PAD 7 | Note 22 ch10 | Deck B: jump to a random frame | Note 22 ch10, velocity 127 |
| Pad FX 1: Right PAD 8 | Note 23 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 23 ch10, velocity 127 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 · HOT CUE | Note 96 ch8 | Deck A: recall effect chain 1 | Note 96 ch8, velocity 127 |
| Beat loop: Left PAD 2 · PAD FX | Note 97 ch8 | Deck A: recall effect chain 2 | Note 97 ch8, velocity 127 |
| Beat loop: Left PAD 3 · LOOP | Note 98 ch8 | Deck A: recall effect chain 3 | Note 98 ch8, velocity 127 |
| Beat loop: Left PAD 4 · SAMPLER | Note 99 ch8 | Deck A: recall effect chain 4 | Note 99 ch8, velocity 127 |
| Beat loop: Left PAD 5 | Note 100 ch8 | Deck A: recall effect chain 5 | Note 100 ch8, velocity 127 |
| Beat loop: Left PAD 6 | Note 101 ch8 | Deck A: recall effect chain 6 | Note 101 ch8, velocity 127 |
| Beat loop: Left PAD 7 | Note 102 ch8 | Deck A: recall effect chain 7 | Note 102 ch8, velocity 127 |
| Beat loop: Left PAD 8 | Note 103 ch8 | Deck A: recall effect chain 8 | Note 103 ch8, velocity 127 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 · HOT CUE | Note 96 ch10 | Deck B: recall effect chain 1 | Note 96 ch10, velocity 127 |
| Beat loop: Right PAD 2 · PAD FX | Note 97 ch10 | Deck B: recall effect chain 2 | Note 97 ch10, velocity 127 |
| Beat loop: Right PAD 3 · LOOP | Note 98 ch10 | Deck B: recall effect chain 3 | Note 98 ch10, velocity 127 |
| Beat loop: Right PAD 4 · SAMPLER | Note 99 ch10 | Deck B: recall effect chain 4 | Note 99 ch10, velocity 127 |
| Beat loop: Right PAD 5 | Note 100 ch10 | Deck B: recall effect chain 5 | Note 100 ch10, velocity 127 |
| Beat loop: Right PAD 6 | Note 101 ch10 | Deck B: recall effect chain 6 | Note 101 ch10, velocity 127 |
| Beat loop: Right PAD 7 | Note 102 ch10 | Deck B: recall effect chain 7 | Note 102 ch10, velocity 127 |
| Beat loop: Right PAD 8 | Note 103 ch10 | Deck B: recall effect chain 8 | Note 103 ch10, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 · HOT CUE | Note 48 ch8 | Recall snapshot 1 | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 · PAD FX | Note 49 ch8 | Recall snapshot 2 | Note 49 ch8, velocity 127 |
| Sampler: Left PAD 3 · LOOP | Note 50 ch8 | Recall snapshot 3 | Note 50 ch8, velocity 127 |
| Sampler: Left PAD 4 · SAMPLER | Note 51 ch8 | Recall snapshot 4 | Note 51 ch8, velocity 127 |
| Sampler: Left PAD 5 | Note 52 ch8 | Recall snapshot 5 | Note 52 ch8, velocity 127 |
| Sampler: Left PAD 6 | Note 53 ch8 | Recall snapshot 6 | Note 53 ch8, velocity 127 |
| Sampler: Left PAD 7 | Note 54 ch8 | Recall snapshot 7 | Note 54 ch8, velocity 127 |
| Sampler: Left PAD 8 | Note 55 ch8 | Recall snapshot 8 | Note 55 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 · HOT CUE | Note 48 ch10 | Auto-cut mode: cut | Note 48 ch10, velocity 127 |
| Sampler: Right PAD 2 · PAD FX | Note 49 ch10 | Auto-cut mode: fade | Note 49 ch10, velocity 127 |
| Sampler: Right PAD 3 · LOOP | Note 50 ch10 | Auto-cut mode: alternate | Note 50 ch10, velocity 127 |
| Sampler: Right PAD 4 · SAMPLER | Note 51 ch10 | Audio triggers the transition on / off | Note 51 ch10, velocity 127 |
| Sampler: Right PAD 5 | Note 52 ch10 | Autopilot on / off | Note 52 ch10, velocity 127 |
| Sampler: Right PAD 6 | Note 53 ch10 | TRIGGER: presets wait for TAKE on / off | Note 53 ch10, velocity 127 |
| Sampler: Right PAD 7 | Note 54 ch10 | Tempo back to automatic | Note 54 ch10, velocity 127 |
| Sampler: Right PAD 8 | Note 55 ch10 | Go to the other deck (hold) | Note 55 ch10, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: previous preset, by itself | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: next preset, by itself | Note 71 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: previous preset, by itself | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: next preset, by itself | Note 71 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
