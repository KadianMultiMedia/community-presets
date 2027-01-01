# Hercules DJControl Starlight mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 40 mappings, plus 8 preset launching pads. 33 controls echo. Not yet tried on a real Hercules DJControl Starlight.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Starlight.

## Preset launching

Deck A: notes 0 to 3 ch7. Deck B: notes 0 to 3 ch8. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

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
| Left TEMPO | CC 8 ch2 | Deck A: preset speed | none |
| CHANNEL VOLUME (1) | CC 0 ch2 | Deck A: opacity | none |
| Left BASS / FILTER | CC 2 ch2 | Deck A: effect 1 mix | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CHANNEL VOLUME (2) | CC 0 ch3 | Deck B: opacity | none |
| Right TEMPO | CC 8 ch3 | Deck B: preset speed | none |
| Right BASS / FILTER | CC 2 ch3 | Deck B: effect 1 mix | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| VINYL | Note 3 ch2 | Cut to the other deck | Note 3 ch2, velocity 127 |
| CROSSFADER | CC 0 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left CUE (PFL) | Note 12 ch2 | Cut to deck A | Note 12 ch2, velocity 127 |
| Left SYNC | Note 5 ch2 | Deck A: random preset | Note 5 ch2, velocity 127 |
| Left CUE | Note 6 ch2 | Deck A: previous preset | Note 6 ch2, velocity 127 |
| Left PLAY/PAUSE | Note 7 ch2 | Deck A: next preset | Note 7 ch2, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CUE (PFL) | Note 12 ch3 | Cut to deck B | Note 12 ch3, velocity 127 |
| Right SYNC | Note 5 ch3 | Deck B: random preset | Note 5 ch3, velocity 127 |
| Right CUE | Note 6 ch3 | Deck B: previous preset | Note 6 ch3, velocity 127 |
| Right PLAY/PAUSE | Note 7 ch3 | Deck B: next preset | Note 7 ch3, velocity 127 |

### Left FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Left PAD 1 | Note 16 ch7 | Deck A: effect 1 on / off | Note 16 ch7, velocity 127 |
| FX: Left PAD 2 | Note 17 ch7 | Deck A: effect 2 on / off | Note 17 ch7, velocity 127 |
| FX: Left PAD 3 | Note 18 ch7 | Deck A: effect 3 on / off | Note 18 ch7, velocity 127 |
| FX: Left PAD 4 | Note 19 ch7 | Deck A: effect 4 on / off | Note 19 ch7, velocity 127 |

### Right FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Right PAD 1 | Note 16 ch8 | Deck B: effect 1 on / off | Note 16 ch8, velocity 127 |
| FX: Right PAD 2 | Note 17 ch8 | Deck B: effect 2 on / off | Note 17 ch8, velocity 127 |
| FX: Right PAD 3 | Note 18 ch8 | Deck B: effect 3 on / off | Note 18 ch8, velocity 127 |
| FX: Right PAD 4 | Note 19 ch8 | Deck B: effect 4 on / off | Note 19 ch8, velocity 127 |

### Left Loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Loop: Left PAD 1 | Note 32 ch7 | Strobe (hold) | Note 32 ch7, velocity 127 |
| Loop: Left PAD 2 | Note 33 ch7 | One flash | Note 33 ch7, velocity 127 |
| Loop: Left PAD 3 | Note 34 ch7 | Blackout (hold) | Note 34 ch7, velocity 127 |
| Loop: Left PAD 4 | Note 35 ch7 | One blackout | Note 35 ch7, velocity 127 |

### Right Loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Loop: Right PAD 1 | Note 32 ch8 | Deck B: tile FX on / off | Note 32 ch8, velocity 127 |
| Loop: Right PAD 2 | Note 33 ch8 | Fade to the other deck | Note 33 ch8, velocity 127 |
| Loop: Right PAD 3 | Note 34 ch8 | Crossfader to the middle | Note 34 ch8, velocity 127 |
| Loop: Right PAD 4 | Note 35 ch8 | TAKE the waiting preset | Note 35 ch8, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch7 | Deck A: mirror horizontal on / off | Note 48 ch7, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch7 | Deck A: mirror vertical on / off | Note 49 ch7, velocity 127 |
| Sampler: Left PAD 3 | Note 50 ch7 | Deck A: flip horizontal on / off | Note 50 ch7, velocity 127 |
| Sampler: Left PAD 4 | Note 51 ch7 | Deck A: flip vertical on / off | Note 51 ch7, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch8 | Deck B: mirror horizontal on / off | Note 48 ch8, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch8 | Deck B: mirror vertical on / off | Note 49 ch8, velocity 127 |
| Sampler: Right PAD 3 | Note 50 ch8 | Deck B: flip horizontal on / off | Note 50 ch8, velocity 127 |
| Sampler: Right PAD 4 | Note 51 ch8 | Deck B: flip vertical on / off | Note 51 ch8, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the Miditwig device profile, github.com/Akame-Lucy/Miditwig, and Mixxx's mapping.
