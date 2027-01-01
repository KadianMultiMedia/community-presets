# Rane ONE mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 61 mappings, plus 16 preset launching pads. 41 controls echo. Not yet tried on a real Rane ONE.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Set both deck source selectors to USB, on the port your Mac is plugged into.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Rane ONE.

## Preset launching

Deck A: notes 20 to 27 ch5. Deck B: notes 20 to 27 ch6. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The SCROLL knobs count in a way MD-VJ does not read, so only their press is mapped. The FX 1 to 6 buttons send nothing when pressed. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BEAT, FX 1, FX 2, FX 3, FX 4, FX 5, FX 6.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SEARCH | CC 43 ch1 | Deck A: effect 1 mix | none |
| Left LEVEL | CC 22 ch1 | Deck A: 3D FX mix | none |
| Left HIGH | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 25 ch1 | Deck A: hue of the blues | none |
| Left LP/HP | CC 26 ch1 | Deck A: effect 2 mix | none |
| Left TEMPO | CC 9 ch1 | Deck A: preset speed | none |
| CHANNEL FADER (1) | CC 28 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SEARCH | CC 43 ch2 | Deck B: effect 1 mix | none |
| Right LEVEL | CC 22 ch2 | Deck B: 3D FX mix | none |
| Right HIGH | CC 23 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 24 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 25 ch2 | Deck B: hue of the blues | none |
| Right LP/HP | CC 26 ch2 | Deck B: effect 2 mix | none |
| Right TEMPO | CC 9 ch2 | Deck B: preset speed | none |
| CHANNEL FADER (2) | CC 28 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| DEPTH | CC 4 ch16 | Strobe intensity | none |
| TAP | Note 4 ch16 | Tap the tempo | Note 4 ch16, velocity 127 |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BACK | Note 7 ch1 | Deck A: effect 1 on / off | Note 7 ch1, velocity 127 |
| Left LOAD (press SCROLL) | Note 6 ch1 | Deck A: random colours | Note 6 ch1, velocity 127 |
| Left SLIP | Note 9 ch5 | Deck A: play the animation backwards (hold) | Note 9 ch5, velocity 127 |
| Left CENSOR | Note 16 ch1 | Deck A: play the frames backwards (hold) | Note 16 ch1, velocity 127 |
| Left CUE (PFL) | Note 27 ch1 | Cut to deck A | Note 27 ch1, velocity 127 |
| Left RANGE | Note 43 ch1 | Deck A: preset speed back to default | none |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left HOT CUE MODE | Note 0 ch5 | Deck A: effect 2 on / off | Note 0 ch5, velocity 127 |
| Left SAVED LOOP MODE | Note 13 ch5 | Deck A: effect 3 on / off | Note 13 ch5, velocity 127 |
| Left ROLL MODE | Note 7 ch5 | Deck A: effect 4 on / off | Note 7 ch5, velocity 127 |
| Left SAMPLER MODE | Note 11 ch5 | Deck A: tile FX on / off | Note 11 ch5, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SLICER MODE | Note 12 ch5 | Deck A: mirror horizontal on / off | Note 12 ch5, velocity 127 |
| Left PARAMETER ◀ | Note 40 ch5 | Deck A: recall effect chain 1 | Note 40 ch5, velocity 127 |
| Left PARAMETER ▶ | Note 41 ch5 | Deck A: recall effect chain 2 | Note 41 ch5, velocity 127 |
| Left START/STOP | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |
| Left LOOP ON/OFF | Note 63 ch5 | Deck A: speed follows the tempo on / off | Note 63 ch5, velocity 127 |
| Left X1/2 | Note 52 ch5 | Deck A: half speed on / off | Note 52 ch5, velocity 127 |
| Left X2 | Note 53 ch5 | Deck A: double speed on / off | Note 53 ch5, velocity 127 |
| Left PITCH BEND - | Note 12 ch1 | Deck A: previous preset, by itself | Note 12 ch1, velocity 127 |
| Left PITCH BEND + | Note 11 ch1 | Deck A: next preset, by itself | Note 11 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BACK | Note 7 ch2 | Deck B: effect 1 on / off | Note 7 ch2, velocity 127 |
| Right LOAD (press SCROLL) | Note 6 ch2 | Deck B: random colours | Note 6 ch2, velocity 127 |
| Right SLIP | Note 9 ch6 | Deck B: play the animation backwards (hold) | Note 9 ch6, velocity 127 |
| Right CENSOR | Note 16 ch2 | Deck B: play the frames backwards (hold) | Note 16 ch2, velocity 127 |
| Right CUE (PFL) | Note 27 ch2 | Cut to deck B | Note 27 ch2, velocity 127 |
| Right RANGE | Note 43 ch2 | Deck B: preset speed back to default | none |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right HOT CUE MODE | Note 0 ch6 | Deck B: effect 2 on / off | Note 0 ch6, velocity 127 |
| Right SAVED LOOP MODE | Note 13 ch6 | Deck B: effect 3 on / off | Note 13 ch6, velocity 127 |
| Right ROLL MODE | Note 7 ch6 | Deck B: effect 4 on / off | Note 7 ch6, velocity 127 |
| Right SAMPLER MODE | Note 11 ch6 | Deck B: tile FX on / off | Note 11 ch6, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SLICER MODE | Note 12 ch6 | Deck B: mirror horizontal on / off | Note 12 ch6, velocity 127 |
| Right PARAMETER ◀ | Note 40 ch6 | Deck B: recall effect chain 1 | Note 40 ch6, velocity 127 |
| Right PARAMETER ▶ | Note 41 ch6 | Deck B: recall effect chain 2 | Note 41 ch6, velocity 127 |
| Right START/STOP | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |
| Right LOOP ON/OFF | Note 63 ch6 | Deck B: speed follows the tempo on / off | Note 63 ch6, velocity 127 |
| Right X1/2 | Note 52 ch6 | Deck B: half speed on / off | Note 52 ch6, velocity 127 |
| Right X2 | Note 53 ch6 | Deck B: double speed on / off | Note 53 ch6, velocity 127 |
| Right PITCH BEND - | Note 12 ch2 | Deck B: previous preset, by itself | Note 12 ch2, velocity 127 |
| Right PITCH BEND + | Note 11 ch2 | Deck B: next preset, by itself | Note 11 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Rane publishes no MIDI numbers. These were recorded from a real unit by github.com/dcayers/ghetto-musick (MIT), which also drew the panel plan.
