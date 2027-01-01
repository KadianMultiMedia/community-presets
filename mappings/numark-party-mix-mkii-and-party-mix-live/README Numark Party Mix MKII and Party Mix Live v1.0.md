# Numark Party Mix MKII and Party Mix Live mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 33 mappings, plus 8 preset launching pads. 19 controls echo. Not yet tried on a real Numark Party Mix MKII and Party Mix Live.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Party Mix MKII and Party Mix Live.

## Preset launching

Deck A: notes 20 to 23 ch5. Deck B: notes 20 to 23 ch6. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left LEVEL | CC 23 ch1 | Deck A: effect 1 mix | none |
| Left TREBLE | CC 24 ch1 | Deck A: hue of the reds | none |
| Left BASS | CC 25 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 26 ch1 | Deck A: hue | none |
| CHANNEL FADER (1) | CC 28 ch1 | Deck A: opacity | none |
| Left PITCH FADER | CC 9 ch1 | Deck A: preset speed | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL | CC 23 ch2 | Deck B: effect 1 mix | none |
| Right TREBLE | CC 24 ch2 | Deck B: hue of the reds | none |
| Right BASS | CC 25 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 26 ch2 | Deck B: hue | none |
| CHANNEL FADER (2) | CC 28 ch2 | Deck B: opacity | none |
| Right PITCH FADER | CC 9 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 7 ch16 | Next page of presets | Note 7 ch16, velocity 127 |
| BROWSE | CC 0 ch16 | Scroll the preset list | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 2 ch16 | Deck A: random colours | Note 2 ch16, velocity 127 |
| Left PFL/CUE | Note 27 ch1 | Cut to deck A | Note 27 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 3 ch16 | Deck B: random colours | Note 3 ch16, velocity 127 |
| Right PFL/CUE | Note 27 ch2 | Cut to deck B | Note 27 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left PAD MODE held pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| PAD MODE held: Left PAD 1 | Note 28 ch5 | Deck A: effect 1 on / off | Note 28 ch5, velocity 127 |
| PAD MODE held: Left PAD 2 | Note 29 ch5 | Deck A: effect 2 on / off | Note 29 ch5, velocity 127 |
| PAD MODE held: Left PAD 3 | Note 30 ch5 | Deck A: effect 3 on / off | Note 30 ch5, velocity 127 |
| PAD MODE held: Left PAD 4 | Note 31 ch5 | Deck A: effect 4 on / off | Note 31 ch5, velocity 127 |

### Right PAD MODE held pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| PAD MODE held: Right PAD 1 | Note 28 ch6 | Deck B: effect 1 on / off | Note 28 ch6, velocity 127 |
| PAD MODE held: Right PAD 2 | Note 29 ch6 | Deck B: effect 2 on / off | Note 29 ch6, velocity 127 |
| PAD MODE held: Right PAD 3 | Note 30 ch6 | Deck B: effect 3 on / off | Note 30 ch6, velocity 127 |
| PAD MODE held: Right PAD 4 | Note 31 ch6 | Deck B: effect 4 on / off | Note 31 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
