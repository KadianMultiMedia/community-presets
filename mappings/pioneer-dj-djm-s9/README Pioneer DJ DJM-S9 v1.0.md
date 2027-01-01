# Pioneer DJ DJM-S9 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 104 mappings, plus 16 preset launching pads. 98 controls echo. Not yet tried on a real Pioneer DJ DJM-S9.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DJM-S9.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch9. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BROWSE, press | Note 65 ch7 | Deck A: random colours | Note 65 ch7, velocity 127 |
| Left BROWSE | CC 64 ch7 | Scroll the preset list | none |
| Left SAMPLER VOLUME | CC 3 ch7 | Deck A: effect 1 mix | none |
| CH FADER 1 | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CH FADER 2 | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BACK | Note 101 ch7 | Deck A: effect 2 on / off | Note 101 ch7, velocity 127 |
| Left LOAD | Note 70 ch7 | Deck A: effect 1 on / off | Note 70 ch7, velocity 127 |
| Left 4 BEAT LOOP | Note 69 ch1 | Deck A: speed follows the tempo on / off | Note 69 ch1, velocity 127 |
| Left LOOP 1/2X | Note 18 ch1 | Deck A: half speed on / off | Note 18 ch1, velocity 127 |
| Left LOOP 2X | Note 19 ch1 | Deck A: double speed on / off | Note 19 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 71 ch7 | Deck B: effect 1 on / off | Note 71 ch7, velocity 127 |
| Right 4 BEAT LOOP | Note 69 ch2 | Deck B: speed follows the tempo on / off | Note 69 ch2, velocity 127 |
| Right LOOP 1/2X | Note 18 ch2 | Deck B: half speed on / off | Note 18 ch2, velocity 127 |
| Right LOOP 2X | Note 19 ch2 | Deck B: double speed on / off | Note 19 ch2, velocity 127 |

### Left ROLL pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL: Left PAD 1 | Note 16 ch8 | Deck A: effect 3 on / off | Note 16 ch8, velocity 37 |
| ROLL: Left PAD 2 | Note 17 ch8 | Deck A: effect 4 on / off | Note 17 ch8, velocity 37 |
| ROLL: Left PAD 3 | Note 18 ch8 | Deck A: tile FX on / off | Note 18 ch8, velocity 37 |
| ROLL: Left PAD 4 | Note 19 ch8 | Deck A: mirror horizontal on / off | Note 19 ch8, velocity 37 |
| ROLL: Left PAD 5 | Note 20 ch8 | Deck A: play the frames backwards (hold) | Note 20 ch8, velocity 37 |
| ROLL: Left PAD 6 | Note 21 ch8 | Deck A: 3D FX on / off | Note 21 ch8, velocity 37 |
| ROLL: Left PAD 7 | Note 22 ch8 | Deck A: edge detect on / off | Note 22 ch8, velocity 37 |
| ROLL: Left PAD 8 | Note 23 ch8 | Deck A: luma key on / off | Note 23 ch8, velocity 37 |

### Right ROLL pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL: Right PAD 1 | Note 16 ch9 | Deck B: effect 3 on / off | Note 16 ch9, velocity 1 |
| ROLL: Right PAD 2 | Note 17 ch9 | Deck B: effect 4 on / off | Note 17 ch9, velocity 1 |
| ROLL: Right PAD 3 | Note 18 ch9 | Deck B: tile FX on / off | Note 18 ch9, velocity 1 |
| ROLL: Right PAD 4 | Note 19 ch9 | Deck B: mirror horizontal on / off | Note 19 ch9, velocity 1 |
| ROLL: Right PAD 5 | Note 20 ch9 | Deck B: play the frames backwards (hold) | Note 20 ch9, velocity 1 |
| ROLL: Right PAD 6 | Note 21 ch9 | Deck B: 3D FX on / off | Note 21 ch9, velocity 1 |
| ROLL: Right PAD 7 | Note 22 ch9 | Deck B: edge detect on / off | Note 22 ch9, velocity 1 |
| ROLL: Right PAD 8 | Note 23 ch9 | Deck B: luma key on / off | Note 23 ch9, velocity 1 |

### Left SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Left PAD 1 | Note 48 ch8 | Strobe (hold) | Note 48 ch8, velocity 53 |
| SAMPLER: Left PAD 2 | Note 49 ch8 | One flash | Note 49 ch8, velocity 53 |
| SAMPLER: Left PAD 3 | Note 50 ch8 | Blackout (hold) | Note 50 ch8, velocity 53 |
| SAMPLER: Left PAD 4 | Note 51 ch8 | One blackout | Note 51 ch8, velocity 53 |
| SAMPLER: Left PAD 5 | Note 52 ch8 | Invert the picture (hold) | Note 52 ch8, velocity 53 |
| SAMPLER: Left PAD 6 | Note 53 ch8 | Tap the tempo | Note 53 ch8, velocity 29 |
| SAMPLER: Left PAD 7 | Note 54 ch8 | Random colours on both decks | Note 54 ch8, velocity 29 |
| SAMPLER: Left PAD 8 | Note 55 ch8 | Auto-cut on / off | Note 55 ch8, velocity 29 |

### Right SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Right PAD 1 | Note 48 ch9 | Cut to the other deck | Note 48 ch9, velocity 29 |
| SAMPLER: Right PAD 2 | Note 49 ch9 | Fade to the other deck | Note 49 ch9, velocity 29 |
| SAMPLER: Right PAD 3 | Note 50 ch9 | Crossfader to the middle | Note 50 ch9, velocity 29 |
| SAMPLER: Right PAD 4 | Note 51 ch9 | TAKE the waiting preset | Note 51 ch9, velocity 29 |
| SAMPLER: Right PAD 5 | Note 52 ch9 | Previous blend mode | Note 52 ch9, velocity 29 |
| SAMPLER: Right PAD 6 | Note 53 ch9 | Next blend mode | Note 53 ch9, velocity 29 |
| SAMPLER: Right PAD 7 | Note 54 ch9 | Auto-cut half as often | Note 54 ch9, velocity 29 |
| SAMPLER: Right PAD 8 | Note 55 ch9 | Auto-cut twice as often | Note 55 ch9, velocity 29 |

### Left BEAT JUMP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BEAT JUMP: Left PAD 1 | Note 64 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 64 ch8, velocity 37 |
| BEAT JUMP: Left PAD 2 | Note 65 ch8 | Deck A: mirror vertical on / off | Note 65 ch8, velocity 37 |
| BEAT JUMP: Left PAD 3 | Note 66 ch8 | Deck A: flip horizontal on / off | Note 66 ch8, velocity 37 |
| BEAT JUMP: Left PAD 4 | Note 67 ch8 | Deck A: flip vertical on / off | Note 67 ch8, velocity 37 |
| BEAT JUMP: Left PAD 5 | Note 68 ch8 | Deck A: play the animation backwards (hold) | Note 68 ch8, velocity 37 |
| BEAT JUMP: Left PAD 6 | Note 69 ch8 | Deck A: jump to a random frame | Note 69 ch8, velocity 37 |
| BEAT JUMP: Left PAD 7 | Note 70 ch8 | Deck A: random presets, by itself | Note 70 ch8, velocity 37 |
| BEAT JUMP: Left PAD 8 | Note 71 ch8 | Deck A: next preset, by itself | Note 71 ch8, velocity 37 |

### Right BEAT JUMP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BEAT JUMP: Right PAD 1 | Note 64 ch9 | Deck B: hard cuts, no blend between presets on / off | Note 64 ch9, velocity 1 |
| BEAT JUMP: Right PAD 2 | Note 65 ch9 | Deck B: mirror vertical on / off | Note 65 ch9, velocity 1 |
| BEAT JUMP: Right PAD 3 | Note 66 ch9 | Deck B: flip horizontal on / off | Note 66 ch9, velocity 1 |
| BEAT JUMP: Right PAD 4 | Note 67 ch9 | Deck B: flip vertical on / off | Note 67 ch9, velocity 1 |
| BEAT JUMP: Right PAD 5 | Note 68 ch9 | Deck B: play the animation backwards (hold) | Note 68 ch9, velocity 1 |
| BEAT JUMP: Right PAD 6 | Note 69 ch9 | Deck B: jump to a random frame | Note 69 ch9, velocity 1 |
| BEAT JUMP: Right PAD 7 | Note 70 ch9 | Deck B: random presets, by itself | Note 70 ch9, velocity 1 |
| BEAT JUMP: Right PAD 8 | Note 71 ch9 | Deck B: next preset, by itself | Note 71 ch9, velocity 1 |

### Left ROLL with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL pads + SHIFT: Left PAD 1 | Note 24 ch8 | Deck A: recall effect chain 1 | Note 24 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 2 | Note 25 ch8 | Deck A: recall effect chain 2 | Note 25 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 3 | Note 26 ch8 | Deck A: recall effect chain 3 | Note 26 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 4 | Note 27 ch8 | Deck A: recall effect chain 4 | Note 27 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 5 | Note 28 ch8 | Deck A: recall effect chain 5 | Note 28 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 6 | Note 29 ch8 | Deck A: recall effect chain 6 | Note 29 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 7 | Note 30 ch8 | Deck A: recall effect chain 7 | Note 30 ch8, velocity 37 |
| ROLL pads + SHIFT: Left PAD 8 | Note 31 ch8 | Deck A: recall effect chain 8 | Note 31 ch8, velocity 37 |

### Right ROLL with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL pads + SHIFT: Right PAD 1 | Note 24 ch9 | Deck B: recall effect chain 1 | Note 24 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 2 | Note 25 ch9 | Deck B: recall effect chain 2 | Note 25 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 3 | Note 26 ch9 | Deck B: recall effect chain 3 | Note 26 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 4 | Note 27 ch9 | Deck B: recall effect chain 4 | Note 27 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 5 | Note 28 ch9 | Deck B: recall effect chain 5 | Note 28 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 6 | Note 29 ch9 | Deck B: recall effect chain 6 | Note 29 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 7 | Note 30 ch9 | Deck B: recall effect chain 7 | Note 30 ch9, velocity 1 |
| ROLL pads + SHIFT: Right PAD 8 | Note 31 ch9 | Deck B: recall effect chain 8 | Note 31 ch9, velocity 1 |

### Left SAMPLER with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER pads + SHIFT: Left PAD 1 | Note 56 ch8 | Recall snapshot 1 | Note 56 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 2 | Note 57 ch8 | Recall snapshot 2 | Note 57 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 3 | Note 58 ch8 | Recall snapshot 3 | Note 58 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 4 | Note 59 ch8 | Recall snapshot 4 | Note 59 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 5 | Note 60 ch8 | Recall snapshot 5 | Note 60 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 6 | Note 61 ch8 | Recall snapshot 6 | Note 61 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 7 | Note 62 ch8 | Recall snapshot 7 | Note 62 ch8, velocity 29 |
| SAMPLER pads + SHIFT: Left PAD 8 | Note 63 ch8 | Recall snapshot 8 | Note 63 ch8, velocity 29 |

### Right SAMPLER with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER pads + SHIFT: Right PAD 1 | Note 56 ch9 | Auto-cut mode: cut | Note 56 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 2 | Note 57 ch9 | Auto-cut mode: fade | Note 57 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 3 | Note 58 ch9 | Auto-cut mode: alternate | Note 58 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 4 | Note 59 ch9 | Audio triggers the transition on / off | Note 59 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 5 | Note 60 ch9 | Autopilot on / off | Note 60 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 6 | Note 61 ch9 | TRIGGER: presets wait for TAKE on / off | Note 61 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 7 | Note 62 ch9 | Tempo back to automatic | Note 62 ch9, velocity 29 |
| SAMPLER pads + SHIFT: Right PAD 8 | Note 63 ch9 | Go to the other deck (hold) | Note 63 ch9, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD | Note 103 ch7 | Deck A: empty the deck | Note 103 ch7, velocity 127 |
| SHIFT + Left BACK | Note 102 ch7 | Deck A: previous preset, by itself | Note 102 ch7, velocity 127 |
| SHIFT + Left 4 BEAT LOOP | Note 80 ch1 | Deck A: link the speeds of both decks on / off | Note 80 ch1, velocity 127 |
| SHIFT + Left LOOP 1/2X | Note 16 ch1 | Deck A: all effects off | Note 16 ch1, velocity 127 |
| SHIFT + Left LOOP 2X | Note 17 ch1 | Deck A: playlist on / off | Note 17 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right 4 BEAT LOOP | Note 80 ch2 | Deck B: link the speeds of both decks on / off | Note 80 ch2, velocity 127 |
| SHIFT + Right LOOP 1/2X | Note 16 ch2 | Deck B: all effects off | Note 16 ch2, velocity 127 |
| SHIFT + Right LOOP 2X | Note 17 ch2 | Deck B: playlist on / off | Note 17 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
