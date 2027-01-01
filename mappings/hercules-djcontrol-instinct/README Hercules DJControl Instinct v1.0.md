# Hercules DJControl Instinct mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 38 mappings, plus 8 preset launching pads. 29 controls echo. Not yet tried on a real Hercules DJControl Instinct.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Instinct.

## Preset launching

Deck A: notes 13 to 16 ch1. Deck B: notes 39 to 42 ch1. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left TREBLE | CC 55 ch1 | Deck A: hue of the reds | none |
| Left VOLUME | CC 54 ch1 | Deck A: opacity | none |
| Left MID | CC 56 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 57 ch1 | Deck A: hue of the blues | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TREBLE | CC 60 ch1 | Deck B: hue of the reds | none |
| Right VOLUME | CC 59 ch1 | Deck B: opacity | none |
| Right MID | CC 61 ch1 | Deck B: hue of the greens | none |
| Right BASS | CC 62 ch1 | Deck B: hue of the blues | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 58 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD A | Note 25 ch1 | Deck A: random colours | Note 25 ch1, velocity 127 |
| Left PITCH - | Note 17 ch1 | Deck A: previous preset, by itself | Note 17 ch1, velocity 127 |
| Left PREVIEW | Note 24 ch1 | Cut to deck A | Note 24 ch1, velocity 127 |
| Left PITCH + | Note 18 ch1 | Deck A: next preset, by itself | Note 18 ch1, velocity 127 |
| Left SYNC | Note 23 ch1 | Deck A: random preset | Note 23 ch1, velocity 127 |
| Left CUE | Note 21 ch1 | Deck A: previous preset | Note 21 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 22 ch1 | Deck A: next preset | Note 22 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD B | Note 51 ch1 | Deck B: random colours | Note 51 ch1, velocity 127 |
| Right PREVIEW | Note 50 ch1 | Cut to deck B | Note 50 ch1, velocity 127 |
| Right PITCH - | Note 43 ch1 | Deck B: previous preset, by itself | Note 43 ch1, velocity 127 |
| Right PITCH + | Note 44 ch1 | Deck B: next preset, by itself | Note 44 ch1, velocity 127 |
| Right SYNC | Note 49 ch1 | Deck B: random preset | Note 49 ch1, velocity 127 |
| Right PLAY/PAUSE | Note 48 ch1 | Deck B: next preset | Note 48 ch1, velocity 127 |
| Right CUE | Note 47 ch1 | Deck B: previous preset | Note 47 ch1, velocity 127 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 | Note 9 ch1 | Deck A: effect 1 on / off | Note 9 ch1, velocity 127 |
| Beat loop: Left PAD 2 | Note 10 ch1 | Deck A: effect 2 on / off | Note 10 ch1, velocity 127 |
| Beat loop: Left PAD 3 | Note 11 ch1 | Deck A: effect 3 on / off | Note 11 ch1, velocity 127 |
| Beat loop: Left PAD 4 | Note 12 ch1 | Deck A: effect 4 on / off | Note 12 ch1, velocity 127 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 | Note 35 ch1 | Deck B: effect 1 on / off | Note 35 ch1, velocity 127 |
| Beat loop: Right PAD 2 | Note 36 ch1 | Deck B: effect 2 on / off | Note 36 ch1, velocity 127 |
| Beat loop: Right PAD 3 | Note 37 ch1 | Deck B: effect 3 on / off | Note 37 ch1, velocity 127 |

### Left Color fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Color fx: Left PAD 1 | Note 1 ch1 | Strobe (hold) | Note 1 ch1, velocity 127 |
| Color fx: Left PAD 2 | Note 2 ch1 | One flash | Note 2 ch1, velocity 127 |
| Color fx: Left PAD 3 | Note 3 ch1 | Blackout (hold) | Note 3 ch1, velocity 127 |
| Color fx: Left PAD 4 | Note 4 ch1 | One blackout | Note 4 ch1, velocity 127 |

### Right Color fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Color fx: Right PAD 1 | Note 27 ch1 | Cut to the other deck | Note 27 ch1, velocity 127 |
| Color fx: Right PAD 2 | Note 28 ch1 | Fade to the other deck | Note 28 ch1, velocity 127 |
| Color fx: Right PAD 3 | Note 29 ch1 | Crossfader to the middle | Note 29 ch1, velocity 127 |
| Color fx: Right PAD 4 | Note 30 ch1 | TAKE the waiting preset | Note 30 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), with numbers from Mixxx's mapping, made by owners of the hardware.
