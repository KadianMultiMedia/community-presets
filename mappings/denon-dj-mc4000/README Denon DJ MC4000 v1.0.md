# Denon DJ MC4000 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 108 mappings, plus 8 preset launching pads. 78 controls echo. Not yet tried on a real Denon DJ MC4000.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Denon DJ MC4000.

## Preset launching

Deck A: notes 20 to 23 ch5. Deck B: notes 20 to 23 ch6. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: PAD MODE.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HI | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 25 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 26 ch1 | Deck A: hue | none |
| CHANNEL 1 | CC 28 ch1 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 23 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 24 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 25 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 26 ch2 | Deck B: hue | none |
| CHANNEL 2 | CC 28 ch2 | Deck B: opacity | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL | CC 22 ch1 | Deck A: effect 1 mix | none |
| Left FX 1 | CC 0 ch9 | Deck A: effect 2 mix | none |
| Left FX 2 | CC 1 ch9 | Deck A: effect 3 mix | none |
| Left FX 3 | CC 2 ch9 | Deck A: effect 4 mix | none |
| Left BEATS, press | Note 65 ch9 | Deck A: tile copies across back to default | none |
| Left BEATS | CC 3 ch9 | Deck A: tile copies across | none |
| Left PITCH | CC 9 ch1 | Deck A: preset speed | none |
| Left MONITOR LEVEL | CC 12 ch16 | Deck A: tile copies down | none |
| Left MONITOR PAN | CC 13 ch16 | Deck A: luma key threshold | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL | CC 22 ch2 | Deck B: effect 1 mix | none |
| Right FX 1 | CC 0 ch10 | Deck B: effect 2 mix | none |
| Right FX 2 | CC 1 ch10 | Deck B: effect 3 mix | none |
| Right FX 3 | CC 2 ch10 | Deck B: effect 4 mix | none |
| Right BEATS, press | Note 65 ch10 | Deck B: tile copies across back to default | none |
| Right BEATS | CC 3 ch10 | Deck B: tile copies across | none |
| Right PITCH | CC 9 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LIBRARY, press | Note 31 ch16 | Strobe rate per beat back to default | none |
| LIBRARY | CC 0 ch16 | Strobe rate per beat | none |
| BACK | Note 7 ch16 | Previous page of presets | Note 7 ch16, velocity 127 |
| LOAD PREP | Note 27 ch16 | TAKE the waiting preset | Note 27 ch16, velocity 127 |
| SAMPLER | CC 26 ch16 | Transition ramp time | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD 1 | Note 2 ch16 | Deck A: random colours | Note 2 ch16, velocity 127 |
| Left ON (1) | Note 0 ch9 | Deck A: effect 2 on / off | Note 0 ch9, velocity 127 |
| Left ON (2) | Note 1 ch9 | Deck A: effect 3 on / off | Note 1 ch9, velocity 127 |
| Left ON (3) | Note 2 ch9 | Deck A: effect 4 on / off | Note 2 ch9, velocity 127 |
| Left TAP | Note 4 ch9 | Deck A: tile FX on / off | Note 4 ch9, velocity 127 |
| Left AUTO | Note 50 ch5 | Deck A: mirror horizontal on / off | Note 50 ch5, velocity 127 |
| Left X 1/2 | Note 52 ch5 | Deck A: half speed on / off | Note 52 ch5, velocity 127 |
| Left X 2 | Note 53 ch5 | Deck A: play the frames backwards (hold) | Note 53 ch5, velocity 127 |
| Left RELOOP | Note 51 ch5 | Deck A: speed follows the tempo on / off | Note 51 ch5, velocity 127 |
| Left SAMPLER 1 | Note 33 ch16 | Deck A: double speed on / off | Note 33 ch16, velocity 127 |
| Left SAMPLER 3 | Note 35 ch16 | Deck A: hard cuts, no blend between presets on / off | Note 35 ch16, velocity 127 |
| Left CUE (2) | Note 27 ch1 | Deck A: previous preset | Note 27 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left KEY LOCK | Note 13 ch1 | Deck A: link the speeds of both decks on / off | Note 13 ch1, velocity 127 |
| Left VINYL | Note 7 ch1 | Deck A: play the animation backwards (hold) | Note 7 ch1, velocity 127 |
| Left PITCH BEND − | Note 12 ch1 | Deck A: previous preset, by itself | Note 12 ch1, velocity 127 |
| Left PITCH BEND + | Note 11 ch1 | Deck A: next preset, by itself | Note 11 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left CUE (1) | Note 1 ch1 | Deck A: effect 1 on / off | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD 2 | Note 3 ch16 | Deck B: random colours | Note 3 ch16, velocity 127 |
| Right ON (1) | Note 0 ch10 | Deck B: effect 3 on / off | Note 0 ch10, velocity 127 |
| Right ON (2) | Note 1 ch10 | Deck B: effect 4 on / off | Note 1 ch10, velocity 127 |
| Right ON (3) | Note 2 ch10 | Deck B: effect 2 on / off | Note 2 ch10, velocity 127 |
| Right TAP | Note 4 ch10 | Deck B: tile FX on / off | Note 4 ch10, velocity 127 |
| Right SAMPLER 2 | Note 34 ch16 | Deck B: double speed on / off | Note 34 ch16, velocity 127 |
| Right AUTO | Note 50 ch6 | Deck B: mirror horizontal on / off | Note 50 ch6, velocity 127 |
| Right X 1/2 | Note 52 ch6 | Deck B: half speed on / off | Note 52 ch6, velocity 127 |
| Right X 2 | Note 53 ch6 | Deck B: play the frames backwards (hold) | Note 53 ch6, velocity 127 |
| Right RELOOP | Note 51 ch6 | Deck B: speed follows the tempo on / off | Note 51 ch6, velocity 127 |
| Right SAMPLER 4 | Note 36 ch16 | Deck B: hard cuts, no blend between presets on / off | Note 36 ch16, velocity 127 |
| Right CUE (2) | Note 27 ch2 | Deck B: previous preset | Note 27 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right VINYL | Note 7 ch2 | Deck B: play the animation backwards (hold) | Note 7 ch2, velocity 127 |
| Right KEY LOCK | Note 13 ch2 | Deck B: link the speeds of both decks on / off | Note 13 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right CUE (1) | Note 1 ch2 | Deck B: effect 1 on / off | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |
| Right PITCH BEND − | Note 12 ch2 | Deck B: previous preset, by itself | Note 12 ch2, velocity 127 |
| Right PITCH BEND + | Note 11 ch2 | Deck B: next preset, by itself | Note 11 ch2, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left HOT CUE 1 | Note 28 ch5 | Deck A: 3D FX on / off | Note 28 ch5, velocity 127 |
| Pads pads + SHIFT: Left HOT CUE 2 | Note 29 ch5 | Deck A: edge detect on / off | Note 29 ch5, velocity 127 |
| Pads pads + SHIFT: Left HOT CUE 3 | Note 30 ch5 | Deck A: flip horizontal on / off | Note 30 ch5, velocity 127 |
| Pads pads + SHIFT: Left HOT CUE 4 | Note 31 ch5 | Deck A: jump to a random frame | Note 31 ch5, velocity 127 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right HOT CUE 1 | Note 28 ch6 | Deck B: 3D FX on / off | Note 28 ch6, velocity 127 |
| Pads pads + SHIFT: Right HOT CUE 2 | Note 29 ch6 | Deck B: edge detect on / off | Note 29 ch6, velocity 127 |
| Pads pads + SHIFT: Right HOT CUE 3 | Note 30 ch6 | Deck B: flip horizontal on / off | Note 30 ch6, velocity 127 |
| Pads pads + SHIFT: Right HOT CUE 4 | Note 31 ch6 | Deck B: jump to a random frame | Note 31 ch6, velocity 127 |

### Left side with SHIFT held, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left CUE | Note 5 ch1 | Deck A: luma key on / off | Note 5 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 4 ch1 | Deck A: random presets, by itself | Note 4 ch1, velocity 127 |
| SHIFT + Left ON (1) | Note 11 ch9 | Deck A: recall effect chain 1 | Note 11 ch9, velocity 127 |
| SHIFT + Left ON (2) | Note 12 ch9 | Deck A: recall effect chain 2 | Note 12 ch9, velocity 127 |
| SHIFT + Left ON (3) | Note 13 ch9 | Deck A: recall effect chain 3 | Note 13 ch9, velocity 127 |
| SHIFT + Left AUTO | Note 63 ch5 | Deck A: recall effect chain 4 | Note 63 ch5, velocity 127 |
| SHIFT + Left X 1/2 | Note 56 ch5 | Deck A: mirror vertical on / off | Note 56 ch5, velocity 127 |
| SHIFT + Left X 2 | Note 57 ch5 | Deck A: flip vertical on / off | Note 57 ch5, velocity 127 |
| SHIFT + Left SAMPLER 1 | Note 40 ch16 | Deck A: all effects off | Note 40 ch16, velocity 127 |
| SHIFT + Left SAMPLER 3 | Note 42 ch16 | Deck A: playlist on / off | Note 42 ch16, velocity 127 |
| SHIFT + Left VINYL | Note 16 ch1 | Deck A: chroma key on / off | Note 16 ch1, velocity 127 |
| SHIFT + Left KEY LOCK | Note 14 ch1 | Deck A: hard cuts for the AUTO row on / off | Note 14 ch1, velocity 127 |

### Left side with SHIFT held, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left PITCH BEND − | Note 32 ch1 | Deck A: bypass effect 1 (hold) | Note 32 ch1, velocity 127 |
| SHIFT + Left PITCH BEND + | Note 33 ch1 | Deck A: bypass effect 2 (hold) | Note 33 ch1, velocity 127 |

### Right side with SHIFT held, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right CUE | Note 5 ch2 | Deck B: luma key on / off | Note 5 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 4 ch2 | Deck B: random presets, by itself | Note 4 ch2, velocity 127 |
| SHIFT + Right ON (1) | Note 11 ch10 | Deck B: recall effect chain 2 | Note 11 ch10, velocity 127 |
| SHIFT + Right ON (2) | Note 12 ch10 | Deck B: recall effect chain 3 | Note 12 ch10, velocity 127 |
| SHIFT + Right ON (3) | Note 13 ch10 | Deck B: recall effect chain 1 | Note 13 ch10, velocity 127 |
| SHIFT + Right SAMPLER 2 | Note 41 ch16 | Deck B: all effects off | Note 41 ch16, velocity 127 |
| SHIFT + Right AUTO | Note 63 ch6 | Deck B: recall effect chain 4 | Note 63 ch6, velocity 127 |
| SHIFT + Right X 1/2 | Note 56 ch6 | Deck B: mirror vertical on / off | Note 56 ch6, velocity 127 |
| SHIFT + Right X 2 | Note 57 ch6 | Deck B: flip vertical on / off | Note 57 ch6, velocity 127 |
| SHIFT + Right SAMPLER 4 | Note 43 ch16 | Deck B: playlist on / off | Note 43 ch16, velocity 127 |
| SHIFT + Right VINYL | Note 16 ch2 | Deck B: chroma key on / off | Note 16 ch2, velocity 127 |
| SHIFT + Right KEY LOCK | Note 14 ch2 | Deck B: hard cuts for the AUTO row on / off | Note 14 ch2, velocity 127 |

### Right side with SHIFT held, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right PITCH BEND − | Note 32 ch2 | Deck B: bypass effect 1 (hold) | Note 32 ch2, velocity 127 |
| SHIFT + Right PITCH BEND + | Note 33 ch2 | Deck B: bypass effect 2 (hold) | Note 33 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + LOAD PREP | Note 16 ch16 | Cut to the other deck | Note 16 ch16, velocity 127 |
| SHIFT + BACK | Note 17 ch16 | Fade to the other deck | Note 17 ch16, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
