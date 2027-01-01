# Pioneer DJ DDJ-200 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 47 mappings, plus 16 preset launching pads. 34 controls echo. Not yet tried on a real Pioneer DJ DDJ-200.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-200.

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
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left CFX | CC 23 ch7 | Deck A: effect 1 mix | none |
| CHANNEL FADER (1) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right CFX | CC 24 ch7 | Deck B: effect 1 mix | none |
| CHANNEL FADER (2) | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| TRANSITION FX | Note 89 ch7 | Cut to the other deck | Note 89 ch7, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left HEADPHONE CUE | Note 84 ch1 | Cut to deck A | Note 84 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right HEADPHONE CUE | Note 84 ch2 | Cut to deck B | Note 84 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left PAD 1 | Note 0 ch9 | Deck A: effect 1 on / off | Note 0 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 2 | Note 1 ch9 | Deck A: effect 2 on / off | Note 1 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 3 | Note 2 ch9 | Deck A: effect 3 on / off | Note 2 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 4 | Note 3 ch9 | Deck A: effect 4 on / off | Note 3 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 5 | Note 4 ch9 | Deck A: tile FX on / off | Note 4 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 6 | Note 5 ch9 | Deck A: 3D FX on / off | Note 5 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 7 | Note 6 ch9 | Deck A: edge detect on / off | Note 6 ch9, velocity 127 |
| Pads pads + SHIFT: Left PAD 8 | Note 7 ch9 | Deck A: luma key on / off | Note 7 ch9, velocity 127 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right PAD 1 | Note 0 ch11 | Deck B: effect 1 on / off | Note 0 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 2 | Note 1 ch11 | Deck B: effect 2 on / off | Note 1 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 3 | Note 2 ch11 | Deck B: effect 3 on / off | Note 2 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 4 | Note 3 ch11 | Deck B: effect 4 on / off | Note 3 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 5 | Note 4 ch11 | Deck B: tile FX on / off | Note 4 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 6 | Note 5 ch11 | Deck B: 3D FX on / off | Note 5 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 7 | Note 6 ch11 | Deck B: edge detect on / off | Note 6 ch11, velocity 127 |
| Pads pads + SHIFT: Right PAD 8 | Note 7 ch11 | Deck B: luma key on / off | Note 7 ch11, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left BEAT SYNC | Note 96 ch1 | Deck A: random presets, by itself | Note 96 ch1, velocity 127 |
| SHIFT + Left HEADPHONE CUE | Note 104 ch1 | Deck A: mirror horizontal on / off | Note 104 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: previous preset, by itself | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: next preset, by itself | Note 71 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right BEAT SYNC | Note 96 ch2 | Deck B: random presets, by itself | Note 96 ch2, velocity 127 |
| SHIFT + Right HEADPHONE CUE | Note 104 ch2 | Deck B: mirror horizontal on / off | Note 104 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: previous preset, by itself | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: next preset, by itself | Note 71 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + TRANSITION FX | Note 90 ch7 | Fade to the other deck | Note 90 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
