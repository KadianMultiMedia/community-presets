# Numark NS7 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 39 mappings, plus 10 preset launching pads. 24 controls echo. Not yet tried on a real Numark NS7.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark NS7.

## Preset launching

Deck A: notes 19 to 23 ch1. Deck B: notes 52 to 56 ch1. Each block covers 1 row of 5 presets, so the PRESETS tab should show 5 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Simplified drawing.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 4 ch1 | Deck A: preset speed | none |
| Left GAIN | CC 12 ch1 | Deck A: effect 2 mix | none |
| Left TREBLE | CC 11 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 10 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 9 ch1 | Deck A: hue of the blues | none |
| CHANNEL FADER (1) | CC 8 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right GAIN | CC 17 ch1 | Deck B: effect 2 mix | none |
| Right TEMPO | CC 5 ch1 | Deck B: preset speed | none |
| Right TREBLE | CC 16 ch1 | Deck B: hue of the reds | none |
| Right MID | CC 15 ch1 | Deck B: hue of the greens | none |
| Right BASS | CC 14 ch1 | Deck B: hue of the blues | none |
| CHANNEL FADER (2) | CC 13 ch1 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 7 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SCRATCH | Note 33 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 33 ch1, velocity 127 |
| Left KEY LOCK | Note 27 ch1 | Deck A: link the speeds of both decks on / off | Note 27 ch1, velocity 127 |
| Left TEMPO RANGE | Note 26 ch1 | Deck A: preset speed back to default | none |
| Left LOAD | Note 12 ch1 | Deck A: random colours | Note 12 ch1, velocity 127 |
| Left SYNC | Note 15 ch1 | Deck A: random preset | Note 15 ch1, velocity 127 |
| Left LOOP IN | Note 40 ch1 | Deck A: half speed on / off | Note 40 ch1, velocity 127 |
| Left LOOP OUT | Note 41 ch1 | Deck A: double speed on / off | Note 41 ch1, velocity 127 |
| Left PITCH BEND - | Note 24 ch1 | Deck A: previous preset, by itself | Note 24 ch1, velocity 127 |
| Left PITCH BEND + | Note 25 ch1 | Deck A: next preset, by itself | Note 25 ch1, velocity 127 |
| Left REWIND | Note 31 ch1 | Deck A: effect 1 on / off | Note 31 ch1, velocity 127 |
| Left FORWARD | Note 32 ch1 | Deck A: effect 2 on / off | Note 32 ch1, velocity 127 |
| Left CUE | Note 16 ch1 | Deck A: previous preset | Note 16 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 17 ch1 | Deck A: next preset | Note 17 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SCRATCH | Note 66 ch1 | Deck B: hard cuts, no blend between presets on / off | Note 66 ch1, velocity 127 |
| Right KEY LOCK | Note 60 ch1 | Deck B: link the speeds of both decks on / off | Note 60 ch1, velocity 127 |
| Right TEMPO RANGE | Note 59 ch1 | Deck B: preset speed back to default | none |
| Right LOAD | Note 14 ch1 | Deck B: random colours | Note 14 ch1, velocity 127 |
| Right SYNC | Note 48 ch1 | Deck B: random preset | Note 48 ch1, velocity 127 |
| Right LOOP IN | Note 73 ch1 | Deck B: half speed on / off | Note 73 ch1, velocity 127 |
| Right LOOP OUT | Note 80 ch1 | Deck B: double speed on / off | Note 80 ch1, velocity 127 |
| Right PITCH BEND - | Note 57 ch1 | Deck B: previous preset, by itself | Note 57 ch1, velocity 127 |
| Right PITCH BEND + | Note 58 ch1 | Deck B: next preset, by itself | Note 58 ch1, velocity 127 |
| Right REWIND | Note 64 ch1 | Deck B: effect 1 on / off | Note 64 ch1, velocity 127 |
| Right FORWARD | Note 65 ch1 | Deck B: effect 2 on / off | Note 65 ch1, velocity 127 |
| Right CUE | Note 49 ch1 | Deck B: previous preset | Note 49 ch1, velocity 127 |
| Right PLAY/PAUSE | Note 50 ch1 | Deck B: next preset | Note 50 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: a Mixxx mapping made by owners of the hardware (mixxx.org).
