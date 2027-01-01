# AlphaTheta OMNIS-DUO mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 62 mappings, plus 16 preset launching pads. 41 controls echo. Not yet tried on a real AlphaTheta OMNIS-DUO.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the AlphaTheta OMNIS-DUO.

## Preset launching

Deck A: notes 0 to 7 ch6. Deck B: notes 0 to 7 ch7. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BEAT ◀, BEAT ▶, BEAT FX ON/OFF, CUE.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT LOOP, press | Note 67 ch1 | Deck A: effect 1 mix back to default | none |
| Left BEAT LOOP | CC 46 ch1 | Deck A: effect 1 mix | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left TRIM | CC 1 ch5 | Deck A: 3D FX mix | none |
| Left HI | CC 2 ch5 | Deck A: hue of the reds | none |
| Left MID | CC 3 ch5 | Deck A: hue of the greens | none |
| Left LOW | CC 4 ch5 | Deck A: hue of the blues | none |
| Left COLOR | CC 5 ch5 | Deck A: hue | none |
| CH FADER (1) | CC 17 ch5 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL/DEPTH | CC 91 ch5 | Deck B: effect 2 mix | none |
| Right BEAT LOOP, press | Note 67 ch2 | Deck B: effect 1 mix back to default | none |
| Right BEAT LOOP | CC 46 ch2 | Deck B: effect 1 mix | none |
| Right TRIM | CC 6 ch5 | Deck B: 3D FX mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right HI | CC 7 ch5 | Deck B: hue of the reds | none |
| Right MID | CC 8 ch5 | Deck B: hue of the greens | none |
| Right LOW | CC 9 ch5 | Deck B: hue of the blues | none |
| Right COLOR | CC 10 ch5 | Deck B: hue | none |
| CH FADER (2) | CC 18 ch5 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROTARY SELECTOR, press | Note 51 ch1 | Next page of presets | Note 51 ch1, velocity 127 |
| ROTARY SELECTOR | CC 79 ch1 | Scroll the preset list | none |
| CROSSFADER | CC 11 ch5 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left QUANTIZE | Note 9 ch1 | Deck A: luma key on / off | Note 9 ch1, velocity 127 |
| Left PARAMETER ◀ | Note 12 ch1 | Deck A: recall effect chain 1 | Note 12 ch1, velocity 127 |
| Left PARAMETER ▶ | Note 11 ch1 | Deck A: recall effect chain 2 | Note 11 ch1, velocity 127 |
| Left BEAT SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |
| Left VINYL | Note 18 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 18 ch1, velocity 127 |
| Left SLIP | Note 43 ch1 | Deck A: play the animation backwards (hold) | Note 43 ch1, velocity 127 |
| Left LOAD 1 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left LOAD 3 | Note 81 ch3 | Deck A: effect 1 on / off | Note 81 ch3, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right QUANTIZE | Note 9 ch2 | Deck B: luma key on / off | Note 9 ch2, velocity 127 |
| Right BEAT SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right PARAMETER ▶ | Note 11 ch2 | Deck B: recall effect chain 2 | Note 11 ch2, velocity 127 |
| Right PARAMETER ◀ | Note 12 ch2 | Deck B: recall effect chain 1 | Note 12 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right VINYL | Note 18 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 18 ch2, velocity 127 |
| Right LOAD 2 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right SLIP | Note 43 ch2 | Deck B: play the animation backwards (hold) | Note 43 ch2, velocity 127 |
| Right LOAD 4 | Note 81 ch4 | Deck B: effect 1 on / off | Note 81 ch4, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Left PAD 1 | Note 8 ch6 | Deck A: effect 2 on / off | Note 8 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 2 | Note 9 ch6 | Deck A: effect 3 on / off | Note 9 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 3 | Note 10 ch6 | Deck A: effect 4 on / off | Note 10 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 4 | Note 11 ch6 | Deck A: tile FX on / off | Note 11 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 5 | Note 12 ch6 | Deck A: mirror horizontal on / off | Note 12 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 6 | Note 13 ch6 | Deck A: 3D FX on / off | Note 13 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 7 | Note 14 ch6 | Deck A: edge detect on / off | Note 14 ch6, velocity 37 |
| Hot cue pads + SHIFT: Left PAD 8 | Note 15 ch6 | Deck A: play the frames backwards (hold) | Note 15 ch6, velocity 37 |

### Right Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Right PAD 1 | Note 8 ch7 | Deck B: effect 2 on / off | Note 8 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 2 | Note 9 ch7 | Deck B: effect 3 on / off | Note 9 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 3 | Note 10 ch7 | Deck B: effect 4 on / off | Note 10 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 4 | Note 11 ch7 | Deck B: tile FX on / off | Note 11 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 5 | Note 12 ch7 | Deck B: mirror horizontal on / off | Note 12 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 6 | Note 13 ch7 | Deck B: 3D FX on / off | Note 13 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 7 | Note 14 ch7 | Deck B: edge detect on / off | Note 14 ch7, velocity 1 |
| Hot cue pads + SHIFT: Right PAD 8 | Note 15 ch7 | Deck B: play the frames backwards (hold) | Note 15 ch7, velocity 1 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left CUE | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right CUE | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
