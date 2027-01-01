# Numark Mixtrack Pro II and Mixtrack II mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 64 mappings, plus 8 preset launching pads. 44 controls echo. Not yet tried on a real Numark Mixtrack Pro II and Mixtrack II.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Mixtrack Pro II and Mixtrack II.

## Preset launching

Deck A: notes 101 to 104 ch1. Deck B: notes 105 to 108 ch1. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Simplified drawing.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX 1 | CC 27 ch1 | Deck A: effect 1 mix | none |
| Left FX 2 | CC 28 ch1 | Deck A: effect 2 mix | none |
| Left FX 3 | CC 29 ch1 | Deck A: effect 3 mix | none |
| Left BEATS | CC 33 ch1 | Deck A: effect 4 mix | none |
| Left TREBLE | CC 16 ch1 | Deck A: hue of the reds | none |
| Left TEMPO | CC 13 ch1 | Deck A: preset speed | none |
| Left MID | CC 18 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 20 ch1 | Deck A: hue of the blues | none |
| CHANNEL FADER (1) | CC 22 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TREBLE | CC 17 ch1 | Deck B: hue of the reds | none |
| Right FX 1 | CC 30 ch1 | Deck B: effect 1 mix | none |
| Right FX 2 | CC 31 ch1 | Deck B: effect 2 mix | none |
| Right FX 3 | CC 32 ch1 | Deck B: effect 3 mix | none |
| Right BEATS | CC 34 ch1 | Deck B: effect 4 mix | none |
| Right MID | CC 19 ch1 | Deck B: hue of the greens | none |
| Right TEMPO | CC 14 ch1 | Deck B: preset speed | none |
| Right BASS | CC 21 ch1 | Deck B: hue of the blues | none |
| CHANNEL FADER (2) | CC 7 ch1 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 119 ch1 | Next page of presets | Note 119 ch1, velocity 127 |
| BROWSE | CC 26 ch1 | Scroll the preset list | none |
| BACK | Note 118 ch1 | Previous page of presets | Note 118 ch1, velocity 127 |
| CROSSFADER | CC 10 ch1 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX 1 ON | Note 89 ch1 | Deck A: effect 4 on / off | Note 89 ch1, velocity 127 |
| Left FX 2 ON | Note 90 ch1 | Deck A: tile FX on / off | Note 90 ch1, velocity 127 |
| Left FX 3 ON | Note 91 ch1 | Deck A: mirror horizontal on / off | Note 91 ch1, velocity 127 |
| Left TAP | Note 92 ch1 | Deck A: play the frames backwards (hold) | Note 92 ch1, velocity 127 |
| Left SCRATCH | Note 72 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 72 ch1, velocity 127 |
| Left LOAD | Note 75 ch1 | Deck A: random colours | Note 75 ch1, velocity 127 |
| Left CUE (PFL) | Note 81 ch1 | Cut to deck A | Note 81 ch1, velocity 127 |
| Left SYNC | Note 64 ch1 | Deck A: random preset | Note 64 ch1, velocity 127 |
| Left LOOP IN | Note 83 ch1 | Deck A: half speed on / off | Note 83 ch1, velocity 127 |
| Left LOOP OUT | Note 84 ch1 | Deck A: double speed on / off | Note 84 ch1, velocity 127 |
| Left RELOOP | Note 85 ch1 | Deck A: speed follows the tempo on / off | Note 85 ch1, velocity 127 |
| Left LOOP 1/2 | Note 99 ch1 | Deck A: play the animation backwards (hold) | Note 99 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PITCH BEND - | Note 67 ch1 | Deck A: previous preset, by itself | Note 67 ch1, velocity 127 |
| Left PITCH BEND + | Note 68 ch1 | Deck A: next preset, by itself | Note 68 ch1, velocity 127 |
| Left CUE | Note 51 ch1 | Deck A: previous preset | Note 51 ch1, velocity 127 |
| Left STUTTER | Note 74 ch1 | Deck A: 3D FX on / off | Note 74 ch1, velocity 127 |
| Left CUE PAD 1 | Note 109 ch1 | Deck A: effect 1 on / off | Note 109 ch1, velocity 127 |
| Left CUE PAD 2 | Note 110 ch1 | Deck A: effect 2 on / off | Note 110 ch1, velocity 127 |
| Left CUE PAD 3 | Note 111 ch1 | Deck A: effect 3 on / off | Note 111 ch1, velocity 127 |
| Left DELETE | Note 112 ch1 | Deck A: recall effect chain 4 | Note 112 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 59 ch1 | Deck A: next preset | Note 59 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX 1 ON | Note 93 ch1 | Deck B: effect 4 on / off | Note 93 ch1, velocity 127 |
| Right FX 2 ON | Note 94 ch1 | Deck B: tile FX on / off | Note 94 ch1, velocity 127 |
| Right FX 3 ON | Note 95 ch1 | Deck B: mirror horizontal on / off | Note 95 ch1, velocity 127 |
| Right TAP | Note 96 ch1 | Deck B: play the frames backwards (hold) | Note 96 ch1, velocity 127 |
| Right SCRATCH | Note 80 ch1 | Deck B: hard cuts, no blend between presets on / off | Note 80 ch1, velocity 127 |
| Right LOAD | Note 52 ch1 | Deck B: random colours | Note 52 ch1, velocity 127 |
| Right CUE (PFL) | Note 82 ch1 | Cut to deck B | Note 82 ch1, velocity 127 |
| Right SYNC | Note 71 ch1 | Deck B: random preset | Note 71 ch1, velocity 127 |
| Right LOOP IN | Note 86 ch1 | Deck B: half speed on / off | Note 86 ch1, velocity 127 |
| Right LOOP OUT | Note 87 ch1 | Deck B: double speed on / off | Note 87 ch1, velocity 127 |
| Right RELOOP | Note 88 ch1 | Deck B: speed follows the tempo on / off | Note 88 ch1, velocity 127 |
| Right LOOP 1/2 | Note 100 ch1 | Deck B: play the animation backwards (hold) | Note 100 ch1, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right PITCH BEND - | Note 69 ch1 | Deck B: previous preset, by itself | Note 69 ch1, velocity 127 |
| Right PITCH BEND + | Note 70 ch1 | Deck B: next preset, by itself | Note 70 ch1, velocity 127 |
| Right CUE | Note 60 ch1 | Deck B: previous preset | Note 60 ch1, velocity 127 |
| Right STUTTER | Note 76 ch1 | Deck B: 3D FX on / off | Note 76 ch1, velocity 127 |
| Right CUE PAD 1 | Note 113 ch1 | Deck B: effect 1 on / off | Note 113 ch1, velocity 127 |
| Right CUE PAD 2 | Note 114 ch1 | Deck B: effect 2 on / off | Note 114 ch1, velocity 127 |
| Right CUE PAD 3 | Note 115 ch1 | Deck B: effect 3 on / off | Note 115 ch1, velocity 127 |
| Right DELETE | Note 116 ch1 | Deck B: recall effect chain 4 | Note 116 ch1, velocity 127 |
| Right PLAY/PAUSE | Note 66 ch1 | Deck B: next preset | Note 66 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: a Mixxx mapping made by owners of the hardware (mixxx.org).
