# Hercules DJ Console RMX 2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 26 mappings, plus 8 preset launching pads. 12 controls echo. Not yet tried on a real Hercules DJ Console RMX 2.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJ Console RMX 2.

## Preset launching

Deck A: notes 9 to 12 ch1. Deck B: notes 25 to 28 ch1. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left GAIN | CC 66 ch1 | Deck A: effect 2 mix | none |
| Left PITCH | CC 54 ch1 | Deck A: preset speed | none |
| Left HIGH | CC 60 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 62 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 64 ch1 | Deck A: hue of the blues | none |
| CHANNEL (1) | CC 58 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right GAIN | CC 82 ch1 | Deck B: effect 2 mix | none |
| Right CUE/MIX | CC 70 ch1 | Deck B: effect 1 mix | none |
| Right HIGH | CC 76 ch1 | Deck B: hue of the reds | none |
| Right PITCH | CC 56 ch1 | Deck B: preset speed | none |
| Right MID | CC 78 ch1 | Deck B: hue of the greens | none |
| Right LOW | CC 80 ch1 | Deck B: hue of the blues | none |
| CHANNEL (2) | CC 74 ch1 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 72 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD A | Note 36 ch1 | Deck A: random colours | Note 36 ch1, velocity 127 |
| Left PITCH - | Note 44 ch1 | Deck A: previous preset, by itself | Note 44 ch1, velocity 127 |
| Left PITCH + | Note 45 ch1 | Deck A: next preset, by itself | Note 45 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 33 ch1 | Deck A: next preset | Note 33 ch1, velocity 127 |
| Left CUE | Note 34 ch1 | Deck A: previous preset | Note 34 ch1, velocity 127 |
| Left SYNC | Note 35 ch1 | Deck A: random preset | Note 35 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD B | Note 53 ch1 | Deck B: random colours | Note 53 ch1, velocity 127 |
| Right PITCH - | Note 61 ch1 | Deck B: previous preset, by itself | Note 61 ch1, velocity 127 |
| Right SYNC | Note 52 ch1 | Deck B: random preset | Note 52 ch1, velocity 127 |
| Right CUE | Note 51 ch1 | Deck B: previous preset | Note 51 ch1, velocity 127 |
| Right PLAY/PAUSE | Note 50 ch1 | Deck B: next preset | Note 50 ch1, velocity 127 |
| Right PITCH + | Note 62 ch1 | Deck B: next preset, by itself | Note 62 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), with numbers from Mixxx's mapping, made by owners of the hardware.
