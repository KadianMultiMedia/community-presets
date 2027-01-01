# Numark DJ2GO2 Touch mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 49 mappings, plus 8 preset launching pads. 43 controls echo. Not yet tried on a real Numark DJ2GO2 Touch.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark DJ2GO2 Touch.

## Preset launching

Deck A: notes 1 to 4 ch5. Deck B: notes 1 to 4 ch6. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left PITCH FADER | CC 9 ch1 | Deck A: preset speed | none |
| Left LEVEL | CC 22 ch1 | Deck A: effect 1 mix | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL | CC 22 ch2 | Deck B: effect 1 mix | none |
| Right PITCH FADER | CC 9 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 6 ch16 | Next page of presets | Note 6 ch16, velocity 127 |
| BROWSE | CC 0 ch16 | Scroll the preset list | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD 1 | Note 2 ch16 | Deck A: random colours | Note 2 ch16, velocity 127 |
| Left CUE (1) | Note 27 ch1 | Deck A: previous preset | Note 27 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left CUE (2) | Note 1 ch1 | Deck A: effect 1 on / off | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD 2 | Note 3 ch16 | Deck B: random colours | Note 3 ch16, velocity 127 |
| Right CUE (1) | Note 27 ch2 | Deck B: previous preset | Note 27 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right CUE (2) | Note 1 ch2 | Deck B: effect 1 on / off | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Cues, PAD MODE held pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Cues: Left PAD 1 | Note 9 ch5 | Deck A: effect 2 on / off | Note 9 ch5, velocity 127 |
| Cues: Left PAD 2 | Note 10 ch5 | Deck A: effect 3 on / off | Note 10 ch5, velocity 127 |
| Cues: Left PAD 3 | Note 11 ch5 | Deck A: effect 4 on / off | Note 11 ch5, velocity 127 |
| Cues: Left PAD 4 | Note 12 ch5 | Deck A: tile FX on / off | Note 12 ch5, velocity 127 |

### Right Cues, PAD MODE held pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Cues: Right PAD 1 | Note 9 ch6 | Deck B: effect 2 on / off | Note 9 ch6, velocity 127 |
| Cues: Right PAD 2 | Note 10 ch6 | Deck B: effect 3 on / off | Note 10 ch6, velocity 127 |
| Cues: Right PAD 3 | Note 11 ch6 | Deck B: effect 4 on / off | Note 11 ch6, velocity 127 |
| Cues: Right PAD 4 | Note 12 ch6 | Deck B: tile FX on / off | Note 12 ch6, velocity 127 |

### Left Auto pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto: Left PAD 1 | Note 17 ch5 | Strobe (hold) | Note 17 ch5, velocity 127 |
| Auto: Left PAD 2 | Note 18 ch5 | One flash | Note 18 ch5, velocity 127 |
| Auto: Left PAD 3 | Note 19 ch5 | Blackout (hold) | Note 19 ch5, velocity 127 |
| Auto: Left PAD 4 | Note 20 ch5 | One blackout | Note 20 ch5, velocity 127 |

### Right Auto pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto: Right PAD 1 | Note 17 ch6 | Cut to the other deck | Note 17 ch6, velocity 127 |
| Auto: Right PAD 2 | Note 18 ch6 | Fade to the other deck | Note 18 ch6, velocity 127 |
| Auto: Right PAD 3 | Note 19 ch6 | Crossfader to the middle | Note 19 ch6, velocity 127 |
| Auto: Right PAD 4 | Note 20 ch6 | TAKE the waiting preset | Note 20 ch6, velocity 127 |

### Left Manual pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Manual: Left PAD 1 | Note 33 ch5 | Deck A: mirror horizontal on / off | Note 33 ch5, velocity 127 |
| Manual: Left PAD 2 | Note 34 ch5 | Deck A: mirror vertical on / off | Note 34 ch5, velocity 127 |
| Manual: Left PAD 3 | Note 35 ch5 | Deck A: flip horizontal on / off | Note 35 ch5, velocity 127 |
| Manual: Left PAD 4 | Note 36 ch5 | Deck A: flip vertical on / off | Note 36 ch5, velocity 127 |

### Right Manual pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Manual: Right PAD 1 | Note 33 ch6 | Deck B: mirror horizontal on / off | Note 33 ch6, velocity 127 |
| Manual: Right PAD 2 | Note 34 ch6 | Deck B: mirror vertical on / off | Note 34 ch6, velocity 127 |
| Manual: Right PAD 3 | Note 35 ch6 | Deck B: flip horizontal on / off | Note 35 ch6, velocity 127 |
| Manual: Right PAD 4 | Note 36 ch6 | Deck B: flip vertical on / off | Note 36 ch6, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 49 ch5 | Deck A: recall effect chain 1 | Note 49 ch5, velocity 127 |
| Sampler: Left PAD 2 | Note 50 ch5 | Deck A: recall effect chain 2 | Note 50 ch5, velocity 127 |
| Sampler: Left PAD 3 | Note 51 ch5 | Deck A: recall effect chain 3 | Note 51 ch5, velocity 127 |
| Sampler: Left PAD 4 | Note 52 ch5 | Deck A: recall effect chain 4 | Note 52 ch5, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 49 ch6 | Deck B: recall effect chain 1 | Note 49 ch6, velocity 127 |
| Sampler: Right PAD 2 | Note 50 ch6 | Deck B: recall effect chain 2 | Note 50 ch6, velocity 127 |
| Sampler: Right PAD 3 | Note 51 ch6 | Deck B: recall effect chain 3 | Note 51 ch6, velocity 127 |
| Sampler: Right PAD 4 | Note 52 ch6 | Deck B: recall effect chain 4 | Note 52 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
