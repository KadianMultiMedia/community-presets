# Hercules DJControl Compact mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 29 mappings, plus 8 preset launching pads. 22 controls echo. Not yet tried on a real Hercules DJControl Compact.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Compact.

## Preset launching

Deck A: notes 1 to 4 ch1. Deck B: notes 49 to 52 ch1. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left VOL | CC 57 ch1 | Deck A: opacity | none |
| Left MID | CC 59 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 60 ch1 | Deck A: hue of the blues | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right VOL | CC 61 ch1 | Deck B: opacity | none |
| Right MID | CC 63 ch1 | Deck B: hue of the greens | none |
| Right BASS | CC 64 ch1 | Deck B: hue of the blues | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 54 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SYNC | Note 35 ch1 | Deck A: random preset | Note 35 ch1, velocity 127 |
| Left CUE | Note 34 ch1 | Deck A: previous preset | Note 34 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 33 ch1 | Deck A: next preset | Note 33 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right PLAY/PAUSE | Note 81 ch1 | Deck B: next preset | Note 81 ch1, velocity 127 |
| Right CUE | Note 82 ch1 | Deck B: previous preset | Note 82 ch1, velocity 127 |
| Right SYNC | Note 83 ch1 | Deck B: random preset | Note 83 ch1, velocity 127 |

### Left Instant fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Instant fx: Left PAD 1 | Note 9 ch1 | Deck A: effect 1 on / off | Note 9 ch1, velocity 127 |
| Instant fx: Left PAD 2 | Note 10 ch1 | Deck A: effect 2 on / off | Note 10 ch1, velocity 127 |
| Instant fx: Left PAD 3 | Note 11 ch1 | Deck A: effect 3 on / off | Note 11 ch1, velocity 127 |
| Instant fx: Left PAD 4 | Note 12 ch1 | Deck A: effect 4 on / off | Note 12 ch1, velocity 127 |

### Right Instant fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Instant fx: Right PAD 1 | Note 57 ch1 | Deck B: effect 1 on / off | Note 57 ch1, velocity 127 |
| Instant fx: Right PAD 2 | Note 58 ch1 | Deck B: effect 2 on / off | Note 58 ch1, velocity 127 |
| Instant fx: Right PAD 3 | Note 59 ch1 | Deck B: effect 3 on / off | Note 59 ch1, velocity 127 |
| Instant fx: Right PAD 4 | Note 60 ch1 | Deck B: effect 4 on / off | Note 60 ch1, velocity 127 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 | Note 25 ch1 | Strobe (hold) | Note 25 ch1, velocity 127 |
| Beat loop: Left PAD 2 | Note 26 ch1 | One flash | Note 26 ch1, velocity 127 |
| Beat loop: Left PAD 3 | Note 27 ch1 | Blackout (hold) | Note 27 ch1, velocity 127 |
| Beat loop: Left PAD 4 | Note 28 ch1 | One blackout | Note 28 ch1, velocity 127 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 | Note 73 ch1 | Cut to the other deck | Note 73 ch1, velocity 127 |
| Beat loop: Right PAD 2 | Note 74 ch1 | Fade to the other deck | Note 74 ch1, velocity 127 |
| Beat loop: Right PAD 3 | Note 75 ch1 | Crossfader to the middle | Note 75 ch1, velocity 127 |
| Beat loop: Right PAD 4 | Note 76 ch1 | TAKE the waiting preset | Note 76 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), with numbers from Mixxx's mapping, made by owners of the hardware.
