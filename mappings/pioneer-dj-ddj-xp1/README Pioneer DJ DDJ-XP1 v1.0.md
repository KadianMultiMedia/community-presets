# Pioneer DJ DDJ-XP1 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 92 mappings, plus 32 preset launching pads. 91 controls echo. Not yet tried on a real Pioneer DJ DDJ-XP1.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-XP1.

## Preset launching

Deck A: notes 0 to 15 ch8. Deck B: notes 0 to 15 ch10. Each block covers 4 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: 4 BEAT LOOP.

## All controls

(hold) means it works while pressed.

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left 1/2X (IN) | Note 16 ch1 | Deck A: half speed on / off | Note 16 ch1, velocity 127 |
| Left 2X (OUT) | Note 17 ch1 | Deck A: double speed on / off | Note 17 ch1, velocity 127 |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right 1/2X (IN) | Note 16 ch2 | Deck B: half speed on / off | Note 16 ch2, velocity 127 |
| Right 2X (OUT) | Note 17 ch2 | Deck B: double speed on / off | Note 17 ch2, velocity 127 |

### Left Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Left PAD 1 | Note 16 ch8 | Deck A: effect 1 on / off | Note 16 ch8, velocity 37 |
| Pad FX 1: Left PAD 2 | Note 17 ch8 | Deck A: effect 2 on / off | Note 17 ch8, velocity 37 |
| Pad FX 1: Left PAD 3 | Note 18 ch8 | Deck A: effect 3 on / off | Note 18 ch8, velocity 37 |
| Pad FX 1: Left PAD 4 | Note 19 ch8 | Deck A: effect 4 on / off | Note 19 ch8, velocity 37 |
| Pad FX 1: Left PAD 5 | Note 20 ch8 | Deck A: tile FX on / off | Note 20 ch8, velocity 37 |
| Pad FX 1: Left PAD 6 | Note 21 ch8 | Deck A: 3D FX on / off | Note 21 ch8, velocity 37 |
| Pad FX 1: Left PAD 7 | Note 22 ch8 | Deck A: edge detect on / off | Note 22 ch8, velocity 37 |
| Pad FX 1: Left PAD 8 | Note 23 ch8 | Deck A: luma key on / off | Note 23 ch8, velocity 37 |

### Right Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Right PAD 1 | Note 16 ch10 | Deck B: effect 1 on / off | Note 16 ch10, velocity 1 |
| Pad FX 1: Right PAD 2 | Note 17 ch10 | Deck B: effect 2 on / off | Note 17 ch10, velocity 1 |
| Pad FX 1: Right PAD 3 | Note 18 ch10 | Deck B: effect 3 on / off | Note 18 ch10, velocity 1 |
| Pad FX 1: Right PAD 4 | Note 19 ch10 | Deck B: effect 4 on / off | Note 19 ch10, velocity 1 |
| Pad FX 1: Right PAD 5 | Note 20 ch10 | Deck B: tile FX on / off | Note 20 ch10, velocity 1 |
| Pad FX 1: Right PAD 6 | Note 21 ch10 | Deck B: 3D FX on / off | Note 21 ch10, velocity 1 |
| Pad FX 1: Right PAD 7 | Note 22 ch10 | Deck B: edge detect on / off | Note 22 ch10, velocity 1 |
| Pad FX 1: Right PAD 8 | Note 23 ch10 | Deck B: luma key on / off | Note 23 ch10, velocity 1 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 32 ch8 | Strobe (hold) | Note 32 ch8, velocity 53 |
| Beat jump: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 53 |
| Beat jump: Left PAD 3 | Note 34 ch8 | Blackout (hold) | Note 34 ch8, velocity 53 |
| Beat jump: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 53 |
| Beat jump: Left PAD 5 | Note 36 ch8 | Invert the picture (hold) | Note 36 ch8, velocity 53 |
| Beat jump: Left PAD 6 | Note 37 ch8 | Tap the tempo | Note 37 ch8, velocity 29 |
| Beat jump: Left PAD 7 | Note 38 ch8 | Random colours on both decks | Note 38 ch8, velocity 29 |
| Beat jump: Left PAD 8 | Note 39 ch8 | Auto-cut on / off | Note 39 ch8, velocity 29 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 32 ch10 | Cut to the other deck | Note 32 ch10, velocity 29 |
| Beat jump: Right PAD 2 | Note 33 ch10 | Fade to the other deck | Note 33 ch10, velocity 29 |
| Beat jump: Right PAD 3 | Note 34 ch10 | Crossfader to the middle | Note 34 ch10, velocity 29 |
| Beat jump: Right PAD 4 | Note 35 ch10 | TAKE the waiting preset | Note 35 ch10, velocity 29 |
| Beat jump: Right PAD 5 | Note 36 ch10 | Previous blend mode | Note 36 ch10, velocity 29 |
| Beat jump: Right PAD 6 | Note 37 ch10 | Next blend mode | Note 37 ch10, velocity 29 |
| Beat jump: Right PAD 7 | Note 38 ch10 | Auto-cut half as often | Note 38 ch10, velocity 29 |
| Beat jump: Right PAD 8 | Note 39 ch10 | Auto-cut twice as often | Note 39 ch10, velocity 29 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: mirror horizontal on / off | Note 48 ch8, velocity 37 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: mirror vertical on / off | Note 49 ch8, velocity 37 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: flip horizontal on / off | Note 50 ch8, velocity 37 |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: flip vertical on / off | Note 51 ch8, velocity 37 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: play the frames backwards (hold) | Note 52 ch8, velocity 37 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: play the animation backwards (hold) | Note 53 ch8, velocity 37 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: jump to a random frame | Note 54 ch8, velocity 37 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 55 ch8, velocity 37 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: mirror horizontal on / off | Note 48 ch10, velocity 1 |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: mirror vertical on / off | Note 49 ch10, velocity 1 |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: flip horizontal on / off | Note 50 ch10, velocity 1 |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: flip vertical on / off | Note 51 ch10, velocity 1 |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: play the frames backwards (hold) | Note 52 ch10, velocity 1 |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: play the animation backwards (hold) | Note 53 ch10, velocity 1 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: jump to a random frame | Note 54 ch10, velocity 1 |
| Sampler: Right PAD 8 | Note 55 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 55 ch10, velocity 1 |

### Left Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Left PAD 1 | Note 64 ch8 | Deck A: recall effect chain 1 | Note 64 ch8, velocity 37 |
| Keyboard: Left PAD 2 | Note 65 ch8 | Deck A: recall effect chain 2 | Note 65 ch8, velocity 37 |
| Keyboard: Left PAD 3 | Note 66 ch8 | Deck A: recall effect chain 3 | Note 66 ch8, velocity 37 |
| Keyboard: Left PAD 4 | Note 67 ch8 | Deck A: recall effect chain 4 | Note 67 ch8, velocity 37 |
| Keyboard: Left PAD 5 | Note 68 ch8 | Deck A: recall effect chain 5 | Note 68 ch8, velocity 37 |
| Keyboard: Left PAD 6 | Note 69 ch8 | Deck A: recall effect chain 6 | Note 69 ch8, velocity 37 |
| Keyboard: Left PAD 7 | Note 70 ch8 | Deck A: recall effect chain 7 | Note 70 ch8, velocity 37 |
| Keyboard: Left PAD 8 | Note 71 ch8 | Deck A: recall effect chain 8 | Note 71 ch8, velocity 37 |

### Right Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Right PAD 1 | Note 64 ch10 | Deck B: recall effect chain 1 | Note 64 ch10, velocity 1 |
| Keyboard: Right PAD 2 | Note 65 ch10 | Deck B: recall effect chain 2 | Note 65 ch10, velocity 1 |
| Keyboard: Right PAD 3 | Note 66 ch10 | Deck B: recall effect chain 3 | Note 66 ch10, velocity 1 |
| Keyboard: Right PAD 4 | Note 67 ch10 | Deck B: recall effect chain 4 | Note 67 ch10, velocity 1 |
| Keyboard: Right PAD 5 | Note 68 ch10 | Deck B: recall effect chain 5 | Note 68 ch10, velocity 1 |
| Keyboard: Right PAD 6 | Note 69 ch10 | Deck B: recall effect chain 6 | Note 69 ch10, velocity 1 |
| Keyboard: Right PAD 7 | Note 70 ch10 | Deck B: recall effect chain 7 | Note 70 ch10, velocity 1 |
| Keyboard: Right PAD 8 | Note 71 ch10 | Deck B: recall effect chain 8 | Note 71 ch10, velocity 1 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 | Note 96 ch8 | Recall snapshot 1 | Note 96 ch8, velocity 29 |
| Beat loop: Left PAD 2 | Note 97 ch8 | Recall snapshot 2 | Note 97 ch8, velocity 29 |
| Beat loop: Left PAD 3 | Note 98 ch8 | Recall snapshot 3 | Note 98 ch8, velocity 29 |
| Beat loop: Left PAD 4 | Note 99 ch8 | Recall snapshot 4 | Note 99 ch8, velocity 29 |
| Beat loop: Left PAD 5 | Note 100 ch8 | Recall snapshot 5 | Note 100 ch8, velocity 29 |
| Beat loop: Left PAD 6 | Note 101 ch8 | Recall snapshot 6 | Note 101 ch8, velocity 29 |
| Beat loop: Left PAD 7 | Note 102 ch8 | Recall snapshot 7 | Note 102 ch8, velocity 29 |
| Beat loop: Left PAD 8 | Note 103 ch8 | Recall snapshot 8 | Note 103 ch8, velocity 29 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 | Note 96 ch10 | Auto-cut mode: cut | Note 96 ch10, velocity 29 |
| Beat loop: Right PAD 2 | Note 97 ch10 | Auto-cut mode: fade | Note 97 ch10, velocity 29 |
| Beat loop: Right PAD 3 | Note 98 ch10 | Auto-cut mode: alternate | Note 98 ch10, velocity 29 |
| Beat loop: Right PAD 4 | Note 99 ch10 | Audio triggers the transition on / off | Note 99 ch10, velocity 29 |
| Beat loop: Right PAD 5 | Note 100 ch10 | Autopilot on / off | Note 100 ch10, velocity 29 |
| Beat loop: Right PAD 6 | Note 101 ch10 | TRIGGER: presets wait for TAKE on / off | Note 101 ch10, velocity 29 |
| Beat loop: Right PAD 7 | Note 102 ch10 | Tempo back to automatic | Note 102 ch10, velocity 29 |
| Beat loop: Right PAD 8 | Note 103 ch10 | Go to the other deck (hold) | Note 103 ch10, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left 1/2X (IN) | Note 76 ch1 | Deck A: speed follows the tempo on / off | Note 76 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right 1/2X (IN) | Note 76 ch2 | Deck B: speed follows the tempo on / off | Note 76 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
