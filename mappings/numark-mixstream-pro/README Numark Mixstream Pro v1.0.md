# Numark Mixstream Pro mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 47 mappings, plus 8 preset launching pads. 30 controls echo. Not yet tried on a real Numark Mixstream Pro.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch it to Computer Mode: Control Center, Source, computer.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Mixstream Pro.

## Preset launching

Deck A: notes 15 to 18 ch3. Deck B: notes 15 to 18 ch4. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The same file covers the Mixstream Pro+ and Pro Go. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FILTER | CC 11 ch1 | Deck A: hue | none |
| Left LEVEL | CC 3 ch1 | Deck A: effect 1 mix | none |
| Left TREBLE | CC 8 ch1 | Deck A: hue of the reds | none |
| Left PITCH FADER | CC 31 ch3 | Deck A: preset speed | none |
| Left MID | CC 6 ch1 | Deck A: hue of the greens | none |
| CHANNEL FADER (1) | CC 14 ch1 | Deck A: opacity | none |
| Left BASS | CC 4 ch1 | Deck A: hue of the blues | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FILTER | CC 11 ch2 | Deck B: hue | none |
| Right SPEAKER LEVEL | CC 17 ch16 | Deck B: effect 2 mix | none |
| Right LEVEL | CC 3 ch2 | Deck B: effect 1 mix | none |
| Right TREBLE | CC 8 ch2 | Deck B: hue of the reds | none |
| Right PITCH FADER | CC 31 ch4 | Deck B: preset speed | none |
| CHANNEL FADER (2) | CC 14 ch2 | Deck B: opacity | none |
| Right MID | CC 6 ch2 | Deck B: hue of the greens | none |
| Right BASS | CC 4 ch2 | Deck B: hue of the blues | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 3 ch16 | Previous page of presets | Note 3 ch16, velocity 127 |
| BROWSE, press | Note 6 ch16 | Next page of presets | Note 6 ch16, velocity 127 |
| BROWSE | CC 5 ch16 | Scroll the preset list | none |
| VIEW | Note 16 ch16 | Cut to the other deck | Note 16 ch16, velocity 127 |
| FX SELECT 1 | Note 0 ch5 | Next blend mode | Note 0 ch5, velocity 127 |
| FX SELECT 2 | Note 1 ch5 | Strobe (hold) | Note 1 ch5, velocity 127 |
| FX SELECT 3 | Note 2 ch5 | Fade to the other deck | Note 2 ch5, velocity 127 |
| FX SELECT 4 | Note 3 ch5 | Blackout (hold) | Note 3 ch5, velocity 127 |
| CROSSFADER | CC 14 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD 1 | Note 1 ch16 | Deck A: random colours | Note 1 ch16, velocity 127 |
| Left SCRATCH MODE | Note 35 ch3 | Deck A: hard cuts, no blend between presets on / off | Note 35 ch3, velocity 127 |
| Left SYNC | Note 8 ch3 | Deck A: random preset | Note 8 ch3, velocity 127 |
| Left CUE (1) | Note 9 ch3 | Deck A: previous preset | Note 9 ch3, velocity 127 |
| Left PITCH BEND − | Note 29 ch3 | Deck A: previous preset, by itself | Note 29 ch3, velocity 127 |
| Left PITCH BEND + | Note 30 ch3 | Deck A: next preset, by itself | Note 30 ch3, velocity 127 |
| Left PLAY/PAUSE | Note 10 ch3 | Deck A: next preset | Note 10 ch3, velocity 127 |
| Left CUE (2) | Note 11 ch3 | Deck A: effect 1 on / off | Note 11 ch3, velocity 127 |
| Left SAVED LOOP | Note 12 ch3 | Deck A: effect 2 on / off | Note 12 ch3, velocity 127 |
| Left AUTO LOOP | Note 14 ch3 | Deck A: speed follows the tempo on / off | Note 14 ch3, velocity 127 |
| Left ROLL | Note 13 ch3 | Deck A: effect 3 on / off | Note 13 ch3, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CONTROL CENTER | Note 7 ch16 | Deck B: effect 4 on / off | Note 7 ch16, velocity 127 |
| Right LOAD 2 | Note 2 ch16 | Deck B: random colours | Note 2 ch16, velocity 127 |
| Right SCRATCH MODE | Note 35 ch4 | Deck B: hard cuts, no blend between presets on / off | Note 35 ch4, velocity 127 |
| Right SYNC | Note 8 ch4 | Deck B: random preset | Note 8 ch4, velocity 127 |
| Right CUE (1) | Note 9 ch4 | Deck B: effect 1 on / off | Note 9 ch4, velocity 127 |
| Right PITCH BEND − | Note 29 ch4 | Deck B: previous preset, by itself | Note 29 ch4, velocity 127 |
| Right PITCH BEND + | Note 30 ch4 | Deck B: next preset, by itself | Note 30 ch4, velocity 127 |
| Right PLAY/PAUSE | Note 10 ch4 | Deck B: next preset | Note 10 ch4, velocity 127 |
| Right CUE (2) | Note 11 ch4 | Deck B: previous preset | Note 11 ch4, velocity 127 |
| Right SAVED LOOP | Note 12 ch4 | Deck B: effect 2 on / off | Note 12 ch4, velocity 127 |
| Right AUTO LOOP | Note 14 ch4 | Deck B: speed follows the tempo on / off | Note 14 ch4, velocity 127 |
| Right ROLL | Note 13 ch4 | Deck B: effect 3 on / off | Note 13 ch4, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
