# Numark V7 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 40 mappings. 32 controls echo. Not yet tried on a real Numark V7.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark V7.

## Lights

The buttons and pads light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| STRIP SEARCH | CC 69 ch1 | Deck A: opacity | none |
| SCROLL | CC 68 ch1 | Scroll the preset list | none |
| START TIME | CC 70 ch1 | Deck B: opacity | none |
| PITCH FADER | CC 4 ch1 | Crossfader, deck A to deck B | none |
| FX SELECT, press | Note 83 ch1 | Deck A: preset speed back to default | none |
| FX SELECT | CC 90 ch1 | Deck A: preset speed | none |
| FX PARAM | CC 86 ch1 | Deck B: preset speed | none |
| FX MIX | CC 87 ch1 | Deck A: effect 1 mix | none |

### Buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOOP ON/OFF | Note 36 ch1 | Blackout (hold) | Note 36 ch1, velocity 127 |
| LOOP MODE | Note 39 ch1 | Deck A: random colours | Note 39 ch1, velocity 127 |
| BACK | Note 6 ch1 | Deck A: random preset | Note 6 ch1, velocity 127 |
| FWD | Note 7 ch1 | Deck B: random colours | Note 7 ch1, velocity 127 |
| IN | Note 40 ch1 | Deck A: effect 1 on / off | Note 40 ch1, velocity 127 |
| OUT | Note 41 ch1 | Deck B: effect 1 on / off | Note 41 ch1, velocity 127 |
| SELECT | Note 42 ch1 | Invert the picture (hold) | Note 42 ch1, velocity 127 |
| RELOOP | Note 43 ch1 | Auto-cut on / off | Note 43 ch1, velocity 127 |
| CRATES | Note 8 ch1 | Deck A: mirror horizontal on / off | Note 8 ch1, velocity 127 |
| 1/2 X | Note 34 ch1 | Deck B: mirror horizontal on / off | Note 34 ch1, velocity 127 |
| 2 X | Note 35 ch1 | Deck A: tile FX on / off | Note 35 ch1, velocity 127 |
| LOAD A | Note 12 ch1 | Deck A: next preset | Note 12 ch1, velocity 127 |

### Buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOAD PREPARE | Note 13 ch1 | Deck B: next preset | Note 13 ch1, velocity 127 |
| LOAD B | Note 14 ch1 | Strobe (hold) | Note 14 ch1, velocity 127 |
| SCRATCH OFF | Note 33 ch1 | Deck B: tile FX on / off | Note 33 ch1, velocity 127 |
| MASTER (L) | Note 84 ch1 | Go to the other deck (hold) | Note 84 ch1, velocity 127 |
| MASTER (R) | Note 91 ch1 | Auto-cut half as often | Note 91 ch1, velocity 127 |
| MASTER TEMPO | Note 27 ch1 | Auto-cut twice as often | Note 27 ch1, velocity 127 |
| TAP | Note 30 ch1 | TAKE the waiting preset | Note 30 ch1, velocity 127 |
| PITCH RANGE | Note 26 ch1 | Crossfader to the middle | Note 26 ch1, velocity 127 |
| DELETE CUE | Note 18 ch1 | Random colours on both decks | Note 18 ch1, velocity 127 |
| FX ON/OFF | Note 82 ch1 | Audio triggers the transition on / off | Note 82 ch1, velocity 127 |
| SYNC | Note 15 ch1 | Tap the tempo | Note 15 ch1, velocity 127 |
| CUE | Note 16 ch1 | Fade to the other deck | Note 16 ch1, velocity 127 |

### Buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| PLAY/PAUSE | Note 17 ch1 | Cut to the other deck | Note 17 ch1, velocity 127 |
| PITCH BEND − | Note 24 ch1 | Autopilot on / off | Note 24 ch1, velocity 127 |
| PITCH BEND + | Note 25 ch1 | TRIGGER: presets wait for TAKE on / off | Note 25 ch1, velocity 127 |

### Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| HOT CUE 1 | Note 19 ch1 | Deck A: effect 2 on / off | Note 19 ch1, velocity 127 |
| HOT CUE 2 | Note 20 ch1 | Deck A: effect 3 on / off | Note 20 ch1, velocity 127 |
| HOT CUE 3 | Note 21 ch1 | Deck A: effect 4 on / off | Note 21 ch1, velocity 127 |
| HOT CUE 4 | Note 22 ch1 | Deck A: play the frames backwards (hold) | Note 22 ch1, velocity 127 |
| HOT CUE 5 | Note 23 ch1 | Deck A: half speed on / off | Note 23 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
