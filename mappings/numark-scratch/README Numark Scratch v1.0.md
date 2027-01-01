# Numark Scratch mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 32 mappings, plus 8 preset launching pads. 17 controls echo. Not yet tried on a real Numark Scratch.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Set each channel's input switch to PC.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Scratch.

## Preset launching

Deck A: notes 20 to 23 ch5. Deck B: notes 20 to 23 ch6. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: LOOP.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left GAIN | CC 22 ch1 | Deck A: effect 2 mix | none |
| Left TREBLE | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 24 ch1 | Deck A: hue of the greens | none |
| Left FILTER | CC 26 ch1 | Deck A: effect 1 mix | none |
| Left BASS | CC 25 ch1 | Deck A: hue of the blues | none |
| CHANNEL FADER 1 | CC 28 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right GAIN | CC 22 ch2 | Deck B: effect 2 mix | none |
| Right TREBLE | CC 23 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 24 ch2 | Deck B: hue of the greens | none |
| Right BASS | CC 25 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 26 ch2 | Deck B: effect 1 mix | none |
| CHANNEL FADER 2 | CC 28 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX DRY/WET | CC 4 ch9 | Strobe intensity | none |
| ECHO | Note 0 ch9 | Blackout (hold) | Note 0 ch9, velocity 127 |
| DELAY | Note 1 ch9 | Cut to the other deck | Note 1 ch9, velocity 127 |
| FLANGER | Note 2 ch9 | Fade to the other deck | Note 2 ch9, velocity 127 |
| REVERB | Note 3 ch10 | Strobe on / off | Note 3 ch10, velocity 127 |
| V.ECHO | Note 4 ch10 | Strobe (hold) | Note 4 ch10, velocity 127 |
| PHASER | Note 5 ch10 | Invert the picture (hold) | Note 5 ch10, velocity 127 |
| PAD MODE | Note 0 ch5 | Tap the tempo | Note 0 ch5, velocity 127 |
| SLOPE | CC 9 ch16 | Strobe rate per beat | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left CUE | Note 27 ch1 | Deck A: previous preset | Note 27 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CUE | Note 27 ch2 | Deck B: previous preset | Note 27 ch2, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left PAD 1 | Note 28 ch5 | Deck A: effect 1 on / off | Note 28 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 2 | Note 29 ch5 | Deck A: effect 2 on / off | Note 29 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 3 | Note 30 ch5 | Deck A: effect 3 on / off | Note 30 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 4 | Note 31 ch5 | Deck A: effect 4 on / off | Note 31 ch5, velocity 127 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right PAD 1 | Note 28 ch6 | Deck B: effect 1 on / off | Note 28 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 2 | Note 29 ch6 | Deck B: effect 2 on / off | Note 29 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 3 | Note 30 ch6 | Deck B: effect 3 on / off | Note 30 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 4 | Note 31 ch6 | Deck B: effect 4 on / off | Note 31 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
