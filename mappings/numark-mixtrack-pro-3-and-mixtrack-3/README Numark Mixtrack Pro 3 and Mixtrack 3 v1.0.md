# Numark Mixtrack Pro 3 and Mixtrack 3 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 65 mappings, plus 8 preset launching pads. 49 controls echo. Not yet tried on a real Numark Mixtrack Pro 3 and Mixtrack 3.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Mixtrack Pro 3 and Mixtrack 3.

## Preset launching

Deck A: notes 27 to 30 ch2. Deck B: notes 27 to 30 ch3. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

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
| Left BEATS | CC 19 ch2 | Deck A: effect 1 mix | none |
| Left HI | CC 1 ch2 | Deck A: hue of the reds | none |
| Left MID | CC 2 ch2 | Deck A: hue of the greens | none |
| Left TEMPO | CC 24 ch2 | Deck A: preset speed | none |
| Left LOW | CC 3 ch2 | Deck A: hue of the blues | none |
| Left FILTER | CC 4 ch2 | Deck A: hue | none |
| CHANNEL FADER (1) | CC 5 ch2 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 1 ch3 | Deck B: hue of the reds | none |
| Right BEATS | CC 19 ch3 | Deck B: effect 1 mix | none |
| Right MID | CC 2 ch3 | Deck B: hue of the greens | none |
| Right TEMPO | CC 24 ch3 | Deck B: preset speed | none |
| Right LOW | CC 3 ch3 | Deck B: hue of the blues | none |
| Right FILTER | CC 4 ch3 | Deck B: hue | none |
| CHANNEL FADER (2) | CC 5 ch3 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 18 ch1 | Next page of presets | Note 18 ch1, velocity 127 |
| BROWSE | CC 23 ch1 | Scroll the preset list | none |
| CROSSFADER | CC 7 ch1 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX 1 | Note 7 ch2 | Deck A: effect 1 on / off | Note 7 ch2, velocity 127 |
| Left FX 2 | Note 8 ch2 | Deck A: effect 2 on / off | Note 8 ch2, velocity 127 |
| Left FX 3 | Note 9 ch2 | Deck A: effect 3 on / off | Note 9 ch2, velocity 127 |
| Left TAP | Note 10 ch2 | Deck A: effect 4 on / off | Note 10 ch2, velocity 127 |
| Left VINYL | Note 6 ch2 | Deck A: hard cuts, no blend between presets on / off | Note 6 ch2, velocity 127 |
| Left LOAD | Note 16 ch1 | Deck A: random colours | Note 16 ch1, velocity 127 |
| Left CUE (PFL) | Note 14 ch1 | Cut to deck A | Note 14 ch1, velocity 127 |
| Left SYNC | Note 2 ch2 | Deck A: random preset | Note 2 ch2, velocity 127 |
| Left LOOP IN | Note 19 ch2 | Deck A: half speed on / off | Note 19 ch2, velocity 127 |
| Left LOOP OUT | Note 20 ch2 | Deck A: double speed on / off | Note 20 ch2, velocity 127 |
| Left LOOP ON | Note 21 ch2 | Deck A: speed follows the tempo on / off | Note 21 ch2, velocity 127 |
| Left LOOP 1/2 | Note 22 ch2 | Deck A: tile FX on / off | Note 22 ch2, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PITCH BEND - | Note 4 ch2 | Deck A: previous preset, by itself | Note 4 ch2, velocity 127 |
| Left PITCH BEND + | Note 5 ch2 | Deck A: next preset, by itself | Note 5 ch2, velocity 127 |
| Left CUE | Note 3 ch2 | Deck A: previous preset | Note 3 ch2, velocity 127 |
| Left PLAY/PAUSE | Note 1 ch2 | Deck A: next preset | Note 1 ch2, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX 1 | Note 7 ch3 | Deck B: effect 1 on / off | Note 7 ch3, velocity 127 |
| Right FX 2 | Note 8 ch3 | Deck B: effect 2 on / off | Note 8 ch3, velocity 127 |
| Right FX 3 | Note 9 ch3 | Deck B: effect 3 on / off | Note 9 ch3, velocity 127 |
| Right TAP | Note 10 ch3 | Deck B: effect 4 on / off | Note 10 ch3, velocity 127 |
| Right VINYL | Note 6 ch3 | Deck B: hard cuts, no blend between presets on / off | Note 6 ch3, velocity 127 |
| Right LOAD | Note 17 ch1 | Deck B: random colours | Note 17 ch1, velocity 127 |
| Right CUE (PFL) | Note 15 ch1 | Cut to deck B | Note 15 ch1, velocity 127 |
| Right SYNC | Note 2 ch3 | Deck B: random preset | Note 2 ch3, velocity 127 |
| Right LOOP IN | Note 19 ch3 | Deck B: half speed on / off | Note 19 ch3, velocity 127 |
| Right LOOP OUT | Note 20 ch3 | Deck B: double speed on / off | Note 20 ch3, velocity 127 |
| Right LOOP ON | Note 21 ch3 | Deck B: speed follows the tempo on / off | Note 21 ch3, velocity 127 |
| Right LOOP 1/2 | Note 22 ch3 | Deck B: tile FX on / off | Note 22 ch3, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right PITCH BEND - | Note 4 ch3 | Deck B: previous preset, by itself | Note 4 ch3, velocity 127 |
| Right PITCH BEND + | Note 5 ch3 | Deck B: next preset, by itself | Note 5 ch3, velocity 127 |
| Right CUE | Note 3 ch3 | Deck B: previous preset | Note 3 ch3, velocity 127 |
| Right PLAY/PAUSE | Note 1 ch3 | Deck B: next preset | Note 1 ch3, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 32 ch2 | Deck A: mirror horizontal on / off | Note 32 ch2, velocity 127 |
| Sampler: Left PAD 2 | Note 33 ch2 | Deck A: play the frames backwards (hold) | Note 33 ch2, velocity 127 |
| Sampler: Left PAD 3 | Note 34 ch2 | Deck A: play the animation backwards (hold) | Note 34 ch2, velocity 127 |
| Sampler: Left PAD 4 | Note 35 ch2 | Deck A: 3D FX on / off | Note 35 ch2, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 32 ch3 | Deck B: mirror horizontal on / off | Note 32 ch3, velocity 127 |
| Sampler: Right PAD 2 | Note 33 ch3 | Deck B: play the frames backwards (hold) | Note 33 ch3, velocity 127 |
| Sampler: Right PAD 3 | Note 34 ch3 | Deck B: play the animation backwards (hold) | Note 34 ch3, velocity 127 |
| Sampler: Right PAD 4 | Note 35 ch3 | Deck B: 3D FX on / off | Note 35 ch3, velocity 127 |

### Left Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Left PAD 1 | Note 23 ch2 | Strobe (hold) | Note 23 ch2, velocity 127 |
| Auto loop: Left PAD 2 | Note 24 ch2 | One flash | Note 24 ch2, velocity 127 |
| Auto loop: Left PAD 3 | Note 25 ch2 | Blackout (hold) | Note 25 ch2, velocity 127 |
| Auto loop: Left PAD 4 | Note 26 ch2 | One blackout | Note 26 ch2, velocity 127 |

### Right Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Right PAD 1 | Note 23 ch3 | Cut to the other deck | Note 23 ch3, velocity 127 |
| Auto loop: Right PAD 2 | Note 24 ch3 | Fade to the other deck | Note 24 ch3, velocity 127 |
| Auto loop: Right PAD 3 | Note 25 ch3 | Crossfader to the middle | Note 25 ch3, velocity 127 |
| Auto loop: Right PAD 4 | Note 26 ch3 | TAKE the waiting preset | Note 26 ch3, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: a Mixxx mapping made by owners of the hardware (mixxx.org).
