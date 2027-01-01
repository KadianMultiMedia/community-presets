# Rane FOUR mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 71 mappings, plus 16 preset launching pads. 42 controls echo. Not yet tried on a real Rane FOUR.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Set both deck source selectors to USB, on the port your Mac is plugged into.
3. The transport, the mixer of channels 1 and 2 and the tempo were learned from a real FOUR. Check the pads, pad modes, loops and channels 3 and 4 first: their numbers are assumed from the Rane ONE, which uses the same scheme.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Rane FOUR.

## Preset launching

Deck A: notes 20 to 27 ch5. Deck B: notes 20 to 27 ch6. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. The SCROLL knobs, FX section and stems buttons are left free: no numbers are known. Left free, because they send control changes or their numbers are not known: BEAT JUMP LENGTH, BACK, SCROLL LOAD, DECK A, DECK B, MODE STEMS, ACAPELLA, INSTRUMENTAL, QUANTIZE, CHFX FILTER and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL (1) | CC 22 ch3 | Deck A: edge intensity | none |
| Left LEVEL (2) | CC 22 ch1 | Deck A: effect 2 mix | none |
| Left HIGH (1) | CC 23 ch3 | Deck A: tile copies across | none |
| Left HIGH (2) | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID (1) | CC 24 ch3 | Deck A: tile copies down | none |
| Left MID (2) | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW (1) | CC 25 ch3 | Deck A: luma key threshold | none |
| Left LOW (2) | CC 25 ch1 | Deck A: hue of the blues | none |
| CHANNEL FX (FILTER) (1) | CC 26 ch3 | Deck A: effect 3 mix | none |
| CHANNEL FX (FILTER) (2) | CC 26 ch1 | Deck A: opacity | none |
| Left TEMPO | CC 9 ch1 | Deck A: preset speed | none |
| CHANNEL 3 | CC 28 ch3 | Deck A: effect 4 mix | none |
| CHANNEL 1 | CC 28 ch1 | Deck A: effect 1 mix | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL (1) | CC 22 ch2 | Deck B: effect 2 mix | none |
| Right LEVEL (2) | CC 22 ch4 | Deck B: edge intensity | none |
| Right HIGH (1) | CC 23 ch2 | Deck B: hue of the reds | none |
| Right HIGH (2) | CC 23 ch4 | Deck B: tile copies across | none |
| Right MID (1) | CC 24 ch2 | Deck B: hue of the greens | none |
| Right MID (2) | CC 24 ch4 | Deck B: tile copies down | none |
| Right LOW (1) | CC 25 ch2 | Deck B: hue of the blues | none |
| Right LOW (2) | CC 25 ch4 | Deck B: luma key threshold | none |
| CHANNEL FX (FILTER) (3) | CC 26 ch2 | Deck B: opacity | none |
| CHANNEL FX (FILTER) (4) | CC 26 ch4 | Deck B: effect 3 mix | none |
| Right TEMPO | CC 9 ch2 | Deck B: preset speed | none |
| CHANNEL 2 | CC 28 ch2 | Deck B: effect 1 mix | none |
| CHANNEL 4 | CC 28 ch4 | Deck B: effect 4 mix | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT JUMP ◀ | Note 75 ch1 | Deck A: tile FX on / off | Note 75 ch1, velocity 127 |
| Left BEAT JUMP ▶ | Note 76 ch1 | Deck A: mirror horizontal on / off | Note 76 ch1, velocity 127 |
| Left SLIP | Note 9 ch5 | Deck A: play the animation backwards (hold) | Note 9 ch5, velocity 127 |
| Left CENSOR | Note 16 ch1 | Deck A: play the frames backwards (hold) | Note 16 ch1, velocity 127 |
| Left RANGE | Note 43 ch1 | Deck A: preset speed back to default | none |
| CH CUE 3 | Note 27 ch3 | Cut to deck A | Note 27 ch3, velocity 127 |
| CH CUE 1 | Note 27 ch1 | Deck A: effect 1 on / off | Note 27 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left MODE HOT CUE | Note 0 ch5 | Deck A: effect 2 on / off | Note 0 ch5, velocity 127 |
| Left MODE ROLL | Note 7 ch5 | Deck A: effect 3 on / off | Note 7 ch5, velocity 127 |
| Left MODE SAMPLER | Note 11 ch5 | Deck A: effect 4 on / off | Note 11 ch5, velocity 127 |
| Left PARAMETER ◀ | Note 40 ch5 | Deck A: recall effect chain 1 | Note 40 ch5, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PARAMETER ▶ | Note 41 ch5 | Deck A: recall effect chain 2 | Note 41 ch5, velocity 127 |
| Left PITCH BEND - | Note 12 ch1 | Deck A: previous preset, by itself | Note 12 ch1, velocity 127 |
| Left PITCH BEND + | Note 11 ch1 | Deck A: next preset, by itself | Note 11 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left KEY DOWN | Note 39 ch1 | Deck A: half speed on / off | Note 39 ch1, velocity 127 |
| Left KEY UP | Note 40 ch1 | Deck A: double speed on / off | Note 40 ch1, velocity 127 |
| Left PLAY PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |
| Left LOOP | Note 63 ch5 | Deck A: speed follows the tempo on / off | Note 63 ch5, velocity 127 |
| Left LOOP 1/2 | Note 52 ch5 | Deck A: hard cuts, no blend between presets on / off | Note 52 ch5, velocity 127 |
| Left LOOP X2 | Note 53 ch5 | Deck A: 3D FX on / off | Note 53 ch5, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT JUMP ◀ | Note 75 ch2 | Deck B: tile FX on / off | Note 75 ch2, velocity 127 |
| Right BEAT JUMP ▶ | Note 76 ch2 | Deck B: mirror horizontal on / off | Note 76 ch2, velocity 127 |
| Right SLIP | Note 9 ch6 | Deck B: play the animation backwards (hold) | Note 9 ch6, velocity 127 |
| Right CENSOR | Note 16 ch2 | Deck B: play the frames backwards (hold) | Note 16 ch2, velocity 127 |
| Right RANGE | Note 43 ch2 | Deck B: preset speed back to default | none |
| CH CUE 2 | Note 27 ch2 | Deck B: effect 1 on / off | Note 27 ch2, velocity 127 |
| CH CUE 4 | Note 27 ch4 | Cut to deck B | Note 27 ch4, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right MODE HOT CUE | Note 0 ch6 | Deck B: effect 2 on / off | Note 0 ch6, velocity 127 |
| Right MODE ROLL | Note 7 ch6 | Deck B: effect 3 on / off | Note 7 ch6, velocity 127 |
| Right MODE SAMPLER | Note 11 ch6 | Deck B: effect 4 on / off | Note 11 ch6, velocity 127 |
| Right PARAMETER ◀ | Note 40 ch6 | Deck B: recall effect chain 1 | Note 40 ch6, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right PARAMETER ▶ | Note 41 ch6 | Deck B: recall effect chain 2 | Note 41 ch6, velocity 127 |
| Right PITCH BEND - | Note 12 ch2 | Deck B: previous preset, by itself | Note 12 ch2, velocity 127 |
| Right PITCH BEND + | Note 11 ch2 | Deck B: next preset, by itself | Note 11 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right KEY DOWN | Note 39 ch2 | Deck B: half speed on / off | Note 39 ch2, velocity 127 |
| Right KEY UP | Note 40 ch2 | Deck B: double speed on / off | Note 40 ch2, velocity 127 |
| Right PLAY PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |
| Right LOOP | Note 63 ch6 | Deck B: speed follows the tempo on / off | Note 63 ch6, velocity 127 |
| Right LOOP 1/2 | Note 52 ch6 | Deck B: hard cuts, no blend between presets on / off | Note 52 ch6, velocity 127 |
| Right LOOP X2 | Note 53 ch6 | Deck B: 3D FX on / off | Note 53 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Rane publishes no MIDI numbers. Learned numbers: github.com/ElectroDanceWorld-Radio/rane-four-mixxx-map. Positions: github.com/alex-foster-personal/opendj (Apache-2.0).
