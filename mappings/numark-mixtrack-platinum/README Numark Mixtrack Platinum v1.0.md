# Numark Mixtrack Platinum mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 81 mappings, plus 16 preset launching pads. 63 controls echo. Not yet tried on a real Numark Mixtrack Platinum.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Mixtrack Platinum.

## Preset launching

Deck A: notes 20 to 27 ch5. Deck B: notes 20 to 27 ch6. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Simplified drawing.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left DRY/WET | CC 3 ch9 | Deck A: effect 1 mix | none |
| Left LEVEL | CC 22 ch1 | Deck A: 3D FX mix | none |
| Left HI | CC 23 ch1 | Deck A: hue of the reds | none |
| Left TEMPO | CC 9 ch1 | Deck A: preset speed | none |
| Left MID | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 25 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 26 ch1 | Deck A: hue | none |
| CHANNEL FADER (1) | CC 28 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL | CC 22 ch2 | Deck B: 3D FX mix | none |
| Right DRY/WET | CC 3 ch10 | Deck B: effect 1 mix | none |
| Right HI | CC 23 ch2 | Deck B: hue of the reds | none |
| Right TEMPO | CC 9 ch2 | Deck B: preset speed | none |
| Right MID | CC 24 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 25 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 26 ch2 | Deck B: hue | none |
| CHANNEL FADER (2) | CC 28 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 31 ch16 | Next page of presets | Note 31 ch16, velocity 127 |
| BROWSE | CC 0 ch16 | Scroll the preset list | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX 1 | Note 0 ch9 | Deck A: effect 1 on / off | Note 0 ch9, velocity 127 |
| Left FX 2 | Note 1 ch9 | Deck A: effect 2 on / off | Note 1 ch9, velocity 127 |
| Left FX 3 | Note 2 ch9 | Deck A: effect 3 on / off | Note 2 ch9, velocity 127 |
| Left TAP | Note 4 ch9 | Deck A: effect 4 on / off | Note 4 ch9, velocity 127 |
| Left VINYL | Note 7 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 7 ch1, velocity 127 |
| Left LOAD | Note 16 ch1 | Deck A: random colours | Note 16 ch1, velocity 127 |
| Left CUE (PFL) | Note 27 ch1 | Cut to deck A | Note 27 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left LOOP ON | Note 50 ch5 | Deck A: speed follows the tempo on / off | Note 50 ch5, velocity 127 |
| Left LOOP 1/2 | Note 52 ch5 | Deck A: half speed on / off | Note 52 ch5, velocity 127 |
| Left LOOP X2 | Note 53 ch5 | Deck A: tile FX on / off | Note 53 ch5, velocity 127 |
| Left PITCH BEND - | Note 12 ch1 | Deck A: previous preset, by itself | Note 12 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PITCH BEND + | Note 11 ch1 | Deck A: next preset, by itself | Note 11 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX 1 | Note 0 ch10 | Deck B: effect 1 on / off | Note 0 ch10, velocity 127 |
| Right FX 2 | Note 1 ch10 | Deck B: effect 2 on / off | Note 1 ch10, velocity 127 |
| Right FX 3 | Note 2 ch10 | Deck B: effect 3 on / off | Note 2 ch10, velocity 127 |
| Right TAP | Note 4 ch10 | Deck B: effect 4 on / off | Note 4 ch10, velocity 127 |
| Right VINYL | Note 7 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 7 ch2, velocity 127 |
| Right LOAD | Note 16 ch2 | Deck B: random colours | Note 16 ch2, velocity 127 |
| Right CUE (PFL) | Note 27 ch2 | Cut to deck B | Note 27 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right LOOP ON | Note 50 ch6 | Deck B: speed follows the tempo on / off | Note 50 ch6, velocity 127 |
| Right LOOP 1/2 | Note 52 ch6 | Deck B: half speed on / off | Note 52 ch6, velocity 127 |
| Right LOOP X2 | Note 53 ch6 | Deck B: tile FX on / off | Note 53 ch6, velocity 127 |
| Right PITCH BEND - | Note 12 ch2 | Deck B: previous preset, by itself | Note 12 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right PITCH BEND + | Note 11 ch2 | Deck B: next preset, by itself | Note 11 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left PAD 1 | Note 28 ch5 | Deck A: mirror horizontal on / off | Note 28 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 2 | Note 29 ch5 | Deck A: play the frames backwards (hold) | Note 29 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 3 | Note 30 ch5 | Deck A: double speed on / off | Note 30 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 4 | Note 31 ch5 | Deck A: play the animation backwards (hold) | Note 31 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 5 | Note 32 ch5 | Deck A: 3D FX on / off | Note 32 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 6 | Note 33 ch5 | Deck A: edge detect on / off | Note 33 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 7 | Note 34 ch5 | Deck A: flip horizontal on / off | Note 34 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 8 | Note 35 ch5 | Deck A: luma key on / off | Note 35 ch5, velocity 127 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right PAD 1 | Note 28 ch6 | Deck B: mirror horizontal on / off | Note 28 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 2 | Note 29 ch6 | Deck B: play the frames backwards (hold) | Note 29 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 3 | Note 30 ch6 | Deck B: double speed on / off | Note 30 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 4 | Note 31 ch6 | Deck B: play the animation backwards (hold) | Note 31 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 5 | Note 32 ch6 | Deck B: 3D FX on / off | Note 32 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 6 | Note 33 ch6 | Deck B: edge detect on / off | Note 33 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 7 | Note 34 ch6 | Deck B: flip horizontal on / off | Note 34 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 8 | Note 35 ch6 | Deck B: luma key on / off | Note 35 ch6, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 3 ch1 | Deck A: random presets, by itself | Note 3 ch1, velocity 127 |
| SHIFT + Left CUE | Note 5 ch1 | Deck A: jump to a random frame | Note 5 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 4 ch1 | Deck A: recall effect chain 1 | Note 4 ch1, velocity 127 |
| SHIFT + Left FX 1 | Note 11 ch9 | Deck A: recall effect chain 2 | Note 11 ch9, velocity 127 |
| SHIFT + Left FX 2 | Note 12 ch9 | Deck A: recall effect chain 3 | Note 12 ch9, velocity 127 |
| SHIFT + Left FX 3 | Note 13 ch9 | Deck A: recall effect chain 4 | Note 13 ch9, velocity 127 |
| SHIFT + Left PITCH BEND - | Note 44 ch1 | Deck A: mirror vertical on / off | Note 44 ch1, velocity 127 |
| SHIFT + Left PITCH BEND + | Note 43 ch1 | Deck A: flip vertical on / off | Note 43 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 3 ch2 | Deck B: random presets, by itself | Note 3 ch2, velocity 127 |
| SHIFT + Right CUE | Note 5 ch2 | Deck B: jump to a random frame | Note 5 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 4 ch2 | Deck B: recall effect chain 1 | Note 4 ch2, velocity 127 |
| SHIFT + Right FX 1 | Note 11 ch10 | Deck B: recall effect chain 2 | Note 11 ch10, velocity 127 |
| SHIFT + Right FX 2 | Note 12 ch10 | Deck B: recall effect chain 3 | Note 12 ch10, velocity 127 |
| SHIFT + Right FX 3 | Note 13 ch10 | Deck B: recall effect chain 4 | Note 13 ch10, velocity 127 |
| SHIFT + Right PITCH BEND - | Note 44 ch2 | Deck B: mirror vertical on / off | Note 44 ch2, velocity 127 |
| SHIFT + Right PITCH BEND + | Note 43 ch2 | Deck B: flip vertical on / off | Note 43 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: a Mixxx mapping made by owners of the hardware (mixxx.org).
