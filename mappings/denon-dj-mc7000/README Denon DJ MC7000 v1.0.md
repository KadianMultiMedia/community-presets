# Denon DJ MC7000 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 143 mappings, plus 16 preset launching pads. 96 controls echo. Not yet tried on a real Denon DJ MC7000.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.
3. Set the input selectors to PC.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Denon DJ MC7000.

## Preset launching

Deck A: notes 20 to 27 ch5. Deck B: notes 20 to 27 ch6. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BACK, L.PREP, FILES, PANEL.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL (1) | CC 22 ch3 | Deck A: black level | none |
| Left LEVEL (2) | CC 22 ch1 | Deck A: 3D FX mix | none |
| Left HI (1) | CC 23 ch3 | Deck A: luma key threshold | none |
| Left HI (2) | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID (1) | CC 24 ch3 | Deck A: edge intensity | none |
| Left MID (2) | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW (1) | CC 25 ch3 | Deck A: hue spin | none |
| Left LOW (2) | CC 25 ch1 | Deck A: hue of the blues | none |
| Left FILTER (1) | CC 26 ch3 | Deck A: white level | none |
| Left FILTER (2) | CC 26 ch1 | Deck A: hue | none |
| CHANNEL 3 | CC 28 ch3 | Deck A: tile copies down | none |
| CHANNEL 1 | CC 28 ch1 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL (1) | CC 22 ch2 | Deck B: 3D FX mix | none |
| Right LEVEL (2) | CC 22 ch4 | Deck B: black level | none |
| Right HI (1) | CC 23 ch2 | Deck B: hue of the reds | none |
| Right HI (2) | CC 23 ch4 | Deck B: luma key threshold | none |
| Right MID (1) | CC 24 ch2 | Deck B: hue of the greens | none |
| Right MID (2) | CC 24 ch4 | Deck B: edge intensity | none |
| Right LOW (1) | CC 25 ch2 | Deck B: hue of the blues | none |
| Right LOW (2) | CC 25 ch4 | Deck B: hue spin | none |
| Right FILTER (1) | CC 26 ch2 | Deck B: hue | none |
| Right FILTER (2) | CC 26 ch4 | Deck B: white level | none |
| CHANNEL 2 | CC 28 ch2 | Deck B: opacity | none |
| CHANNEL 4 | CC 28 ch4 | Deck B: tile copies down | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX 1 | CC 0 ch9 | Deck A: effect 1 mix | none |
| Left FX 2 | CC 1 ch9 | Deck A: effect 2 mix | none |
| Left FX 3 | CC 2 ch9 | Deck A: effect 3 mix | none |
| Left BEATS | CC 3 ch9 | Deck A: effect 4 mix | none |
| Left SELECT/LOAD, press | Note 2 ch16 | Deck A: random colours | Note 2 ch16, velocity 127 |
| Left SELECT/LOAD | CC 0 ch16 | Scroll the preset list | none |
| Left KEY SELECT/RESET, press | Note 42 ch1 | Deck A: tile copies across back to default | none |
| Left KEY SELECT/RESET | CC 38 ch1 | Deck A: tile copies across | none |
| Left PITCH | CC 9 ch1 | Deck A: preset speed | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEATS | CC 3 ch10 | Deck B: effect 4 mix | none |
| Right FX 1 | CC 0 ch10 | Deck B: effect 1 mix | none |
| Right FX 2 | CC 1 ch10 | Deck B: effect 2 mix | none |
| Right FX 3 | CC 2 ch10 | Deck B: effect 3 mix | none |
| Right SELECT/LOAD, press | Note 3 ch16 | Deck B: random colours | Note 3 ch16, velocity 127 |
| Right KEY SELECT/RESET, press | Note 42 ch2 | Deck B: tile copies across back to default | none |
| Right KEY SELECT/RESET | CC 38 ch2 | Deck B: tile copies across | none |
| Right PITCH | CC 9 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER LEVEL | CC 26 ch16 | Strobe intensity | none |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BACK | Note 6 ch16 | Deck A: tile FX on / off | Note 6 ch16, velocity 127 |
| Left ON 1 | Note 0 ch9 | Deck A: mirror horizontal on / off | Note 0 ch9, velocity 127 |
| Left ON 2 | Note 1 ch9 | Deck A: play the frames backwards (hold) | Note 1 ch9, velocity 127 |
| Left ON 3 | Note 2 ch9 | Deck A: half speed on / off | Note 2 ch9, velocity 127 |
| Left TAP | Note 4 ch9 | Deck A: double speed on / off | Note 4 ch9, velocity 127 |
| Left ASSIGN 1 | Note 5 ch9 | Deck A: effect 3 on / off | Note 5 ch9, velocity 127 |
| Left ASSIGN 3 | Note 7 ch9 | Deck A: speed follows the tempo on / off | Note 7 ch9, velocity 127 |
| Left ASSIGN 2 | Note 6 ch9 | Deck A: effect 4 on / off | Note 6 ch9, velocity 127 |
| Left ASSIGN 4 | Note 8 ch9 | Deck A: hard cuts, no blend between presets on / off | Note 8 ch9, velocity 127 |
| Left L.PREP | Note 27 ch16 | Deck A: play the animation backwards (hold) | Note 27 ch16, velocity 127 |
| Left KEY LOCK | Note 13 ch1 | Deck A: link the speeds of both decks on / off | Note 13 ch1, velocity 127 |
| Left CENSOR | Note 16 ch1 | Deck A: 3D FX on / off | Note 16 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FILES | Note 15 ch16 | Deck A: edge detect on / off | Note 15 ch16, velocity 127 |
| Left PANEL | Note 17 ch16 | Deck A: flip horizontal on / off | Note 17 ch16, velocity 127 |
| Left VINYL | Note 7 ch1 | Deck A: jump to a random frame | Note 7 ch1, velocity 127 |
| Left CUE 3 | Note 27 ch3 | Cut to deck A | Note 27 ch3, velocity 127 |
| Left CUE 1 | Note 27 ch1 | Deck A: effect 1 on / off | Note 27 ch1, velocity 127 |
| Left SLIP | Note 15 ch1 | Deck A: luma key on / off | Note 15 ch1, velocity 127 |
| Left PITCH BEND − | Note 12 ch1 | Deck A: previous preset, by itself | Note 12 ch1, velocity 127 |
| Left PITCH BEND + | Note 11 ch1 | Deck A: next preset, by itself | Note 11 ch1, velocity 127 |
| Left BEAT GRID ADJUST | Note 70 ch5 | Deck A: random presets, by itself | Note 70 ch5, velocity 127 |
| Left BEAT GRID SLIDE | Note 72 ch5 | Deck A: recall effect chain 1 | Note 72 ch5, velocity 127 |
| Left CUE (2) | Note 0 ch5 | Deck A: previous preset | Note 0 ch5, velocity 127 |
| Left ROLL | Note 7 ch5 | Deck A: recall effect chain 2 | Note 7 ch5, velocity 127 |

### Left buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SLICER | Note 9 ch5 | Deck A: recall effect chain 3 | Note 9 ch5, velocity 127 |
| Left SAMPLER | Note 11 ch5 | Deck A: recall effect chain 4 | Note 11 ch5, velocity 127 |
| Left CUE (1) | Note 1 ch1 | Deck A: effect 2 on / off | Note 1 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left X1/2 | Note 52 ch5 | Deck A: flip vertical on / off | Note 52 ch5, velocity 127 |
| Left AUTO LOOP | Note 50 ch5 | Deck A: mirror vertical on / off | Note 50 ch5, velocity 127 |
| Left X2 | Note 53 ch5 | Deck A: all effects off | Note 53 ch5, velocity 127 |
| Left PARAM ◄ | Note 40 ch5 | Deck A: playlist on / off | Note 40 ch5, velocity 127 |
| Left PARAM ► | Note 41 ch5 | Deck A: chroma key on / off | Note 41 ch5, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right ASSIGN 1 | Note 5 ch10 | Deck B: effect 3 on / off | Note 5 ch10, velocity 127 |
| Right ASSIGN 3 | Note 7 ch10 | Deck B: speed follows the tempo on / off | Note 7 ch10, velocity 127 |
| Right ASSIGN 2 | Note 6 ch10 | Deck B: effect 4 on / off | Note 6 ch10, velocity 127 |
| Right ASSIGN 4 | Note 8 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 8 ch10, velocity 127 |
| Right TAP | Note 4 ch10 | Deck B: double speed on / off | Note 4 ch10, velocity 127 |
| Right ON 1 | Note 0 ch10 | Deck B: mirror horizontal on / off | Note 0 ch10, velocity 127 |
| Right ON 2 | Note 1 ch10 | Deck B: play the frames backwards (hold) | Note 1 ch10, velocity 127 |
| Right ON 3 | Note 2 ch10 | Deck B: half speed on / off | Note 2 ch10, velocity 127 |
| Right CENSOR | Note 16 ch2 | Deck B: 3D FX on / off | Note 16 ch2, velocity 127 |
| Right KEY LOCK | Note 13 ch2 | Deck B: link the speeds of both decks on / off | Note 13 ch2, velocity 127 |
| Right CUE 2 | Note 27 ch2 | Deck B: effect 1 on / off | Note 27 ch2, velocity 127 |
| Right CUE 4 | Note 27 ch4 | Cut to deck B | Note 27 ch4, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right VINYL | Note 7 ch2 | Deck B: jump to a random frame | Note 7 ch2, velocity 127 |
| Right SLIP | Note 15 ch2 | Deck B: luma key on / off | Note 15 ch2, velocity 127 |
| Right BEAT GRID SLIDE | Note 72 ch6 | Deck B: recall effect chain 1 | Note 72 ch6, velocity 127 |
| Right BEAT GRID ADJUST | Note 70 ch6 | Deck B: random presets, by itself | Note 70 ch6, velocity 127 |
| Right PITCH BEND − | Note 12 ch2 | Deck B: previous preset, by itself | Note 12 ch2, velocity 127 |
| Right PITCH BEND + | Note 11 ch2 | Deck B: next preset, by itself | Note 11 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right CUE (1) | Note 1 ch2 | Deck B: effect 2 on / off | Note 1 ch2, velocity 127 |
| Right CUE (2) | Note 0 ch6 | Deck B: previous preset | Note 0 ch6, velocity 127 |
| Right ROLL | Note 7 ch6 | Deck B: recall effect chain 2 | Note 7 ch6, velocity 127 |
| Right SLICER | Note 9 ch6 | Deck B: recall effect chain 3 | Note 9 ch6, velocity 127 |
| Right SAMPLER | Note 11 ch6 | Deck B: recall effect chain 4 | Note 11 ch6, velocity 127 |

### Right buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right X1/2 | Note 52 ch6 | Deck B: flip vertical on / off | Note 52 ch6, velocity 127 |
| Right AUTO LOOP | Note 50 ch6 | Deck B: mirror vertical on / off | Note 50 ch6, velocity 127 |
| Right X2 | Note 53 ch6 | Deck B: all effects off | Note 53 ch6, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |
| Right PARAM ◄ | Note 40 ch6 | Deck B: playlist on / off | Note 40 ch6, velocity 127 |
| Right PARAM ► | Note 41 ch6 | Deck B: chroma key on / off | Note 41 ch6, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left PAD 1 | Note 28 ch5 | Deck A: hard cuts for the AUTO row on / off | Note 28 ch5, velocity 57 |
| Pads pads + SHIFT: Left PAD 2 | Note 29 ch5 | Deck A: bypass effect 1 (hold) | Note 29 ch5, velocity 57 |
| Pads pads + SHIFT: Left PAD 3 | Note 30 ch5 | Deck A: bypass effect 2 (hold) | Note 30 ch5, velocity 57 |
| Pads pads + SHIFT: Left PAD 4 | Note 31 ch5 | Deck A: bypass effect 3 (hold) | Note 31 ch5, velocity 57 |
| Pads pads + SHIFT: Left PAD 5 | Note 32 ch5 | Deck A: bypass effect 4 (hold) | Note 32 ch5, velocity 57 |
| Pads pads + SHIFT: Left PAD 6 | Note 33 ch5 | Deck A: preset speed back to default | none |
| Pads pads + SHIFT: Left PAD 7 | Note 34 ch5 | Deck A: hue back to default | none |
| Pads pads + SHIFT: Left PAD 8 | Note 35 ch5 | Deck A: tile copies down back to default | none |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right PAD 1 | Note 28 ch6 | Deck B: hard cuts for the AUTO row on / off | Note 28 ch6, velocity 4 |
| Pads pads + SHIFT: Right PAD 2 | Note 29 ch6 | Deck B: bypass effect 1 (hold) | Note 29 ch6, velocity 4 |
| Pads pads + SHIFT: Right PAD 3 | Note 30 ch6 | Deck B: bypass effect 2 (hold) | Note 30 ch6, velocity 4 |
| Pads pads + SHIFT: Right PAD 4 | Note 31 ch6 | Deck B: bypass effect 3 (hold) | Note 31 ch6, velocity 4 |
| Pads pads + SHIFT: Right PAD 5 | Note 32 ch6 | Deck B: bypass effect 4 (hold) | Note 32 ch6, velocity 4 |
| Pads pads + SHIFT: Right PAD 6 | Note 33 ch6 | Deck B: preset speed back to default | none |
| Pads pads + SHIFT: Right PAD 7 | Note 34 ch6 | Deck B: hue back to default | none |
| Pads pads + SHIFT: Right PAD 8 | Note 35 ch6 | Deck B: tile copies down back to default | none |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left CUE | Note 5 ch1 | Deck A: recall effect chain 5 | Note 5 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 4 ch1 | Deck A: recall effect chain 6 | Note 4 ch1, velocity 127 |
| SHIFT + Left BACK | Note 7 ch16 | Deck A: recall effect chain 7 | Note 7 ch16, velocity 127 |
| SHIFT + Left ON 1 | Note 11 ch9 | Deck A: recall effect chain 8 | Note 11 ch9, velocity 127 |
| SHIFT + Left ON 2 | Note 12 ch9 | CUT + TAKE: 1 cut, starting on deck A | Note 12 ch9, velocity 127 |
| SHIFT + Left ON 3 | Note 13 ch9 | CUT + TAKE: 2 cuts, starting on deck A | Note 13 ch9, velocity 127 |
| SHIFT + Left TAP | Note 10 ch9 | CUT + TAKE: 3 cuts, starting on deck A | Note 10 ch9, velocity 127 |
| SHIFT + Left L.PREP | Note 16 ch16 | CUT + TAKE: 4 cuts, starting on deck A | Note 16 ch16, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right CUE | Note 5 ch2 | Deck B: recall effect chain 5 | Note 5 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 4 ch2 | Deck B: recall effect chain 6 | Note 4 ch2, velocity 127 |
| SHIFT + Right TAP | Note 10 ch10 | CUT + TAKE: 3 cuts, starting on deck B | Note 10 ch10, velocity 127 |
| SHIFT + Right ON 1 | Note 11 ch10 | Deck B: recall effect chain 8 | Note 11 ch10, velocity 127 |
| SHIFT + Right ON 2 | Note 12 ch10 | CUT + TAKE: 1 cut, starting on deck B | Note 12 ch10, velocity 127 |
| SHIFT + Right ON 3 | Note 13 ch10 | CUT + TAKE: 2 cuts, starting on deck B | Note 13 ch10, velocity 127 |
| SHIFT + Right CENSOR | Note 17 ch2 | Deck B: recall effect chain 7 | Note 17 ch2, velocity 127 |
| SHIFT + Right KEY LOCK | Note 41 ch2 | Deck B: tile FX on / off | Note 41 ch2, velocity 127 |
| SHIFT + Right BEAT GRID ADJUST | Note 71 ch6 | Deck B: play the animation backwards (hold) | Note 71 ch6, velocity 127 |
| SHIFT + Right PITCH BEND − | Note 44 ch2 | Deck B: edge detect on / off | Note 44 ch2, velocity 127 |
| SHIFT + Right PITCH BEND + | Note 43 ch2 | Deck B: flip horizontal on / off | Note 43 ch2, velocity 127 |
| SHIFT + Right AUTO LOOP | Note 51 ch6 | CUT + TAKE: 4 cuts, starting on deck B | Note 51 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
