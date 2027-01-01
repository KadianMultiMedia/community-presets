# Pioneer DJ OPUS-QUAD mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 111 mappings. 71 controls echo. Not yet tried on a real Pioneer DJ OPUS-QUAD.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.
3. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ OPUS-QUAD.

## Lights

Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: CUE 3, CUE 1, CUE 2, CUE 4, SPACE, DUB ECHO, SWEEP, NOISE, CRUSH, FILTER and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HI 3 | CC 14 ch5 | Deck A: effect 4 mix | none |
| Left TRIM 3 | CC 12 ch5 | Deck A: edge intensity | none |
| Left HI 1 | CC 2 ch5 | Deck A: hue of the reds | none |
| Left TRIM 1 | CC 1 ch5 | Deck A: 3D FX mix | none |
| Left MID 3 | CC 15 ch5 | Deck A: tile copies across | none |
| Left MID 1 | CC 3 ch5 | Deck A: hue of the greens | none |
| Left LOW 3 | CC 21 ch5 | Deck A: tile copies down | none |
| Left LOW 1 | CC 4 ch5 | Deck A: hue of the blues | none |
| Left COLOR 3 | CC 22 ch5 | Deck A: luma key threshold | none |
| Left COLOR 1 | CC 5 ch5 | Deck A: hue | none |
| CHANNEL FADER 3 | CC 19 ch5 | Deck A: effect 3 mix | none |
| CHANNEL FADER 1 | CC 17 ch5 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI 2 | CC 7 ch5 | Deck B: hue of the reds | none |
| Right TRIM 2 | CC 6 ch5 | Deck B: 3D FX mix | none |
| Right HI 4 | CC 81 ch5 | Deck B: effect 4 mix | none |
| Right TRIM 4 | CC 80 ch5 | Deck B: edge intensity | none |
| Right MID 2 | CC 8 ch5 | Deck B: hue of the greens | none |
| Right MID 4 | CC 92 ch5 | Deck B: tile copies across | none |
| Right LOW 2 | CC 9 ch5 | Deck B: hue of the blues | none |
| Right LOW 4 | CC 82 ch5 | Deck B: tile copies down | none |
| Right COLOR 2 | CC 10 ch5 | Deck B: hue | none |
| Right COLOR 4 | CC 83 ch5 | Deck B: luma key threshold | none |
| CHANNEL FADER 2 | CC 18 ch5 | Deck B: opacity | none |
| CHANNEL FADER 4 | CC 20 ch5 | Deck B: effect 3 mix | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT LOOP, press | Note 67 ch1 | Deck A: effect 1 mix back to default | none |
| Left BEAT LOOP | CC 46 ch1 | Deck A: effect 1 mix | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left VINYL SPEED ADJ. | CC 30 ch1 | Deck A: effect 2 mix | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT LOOP, press | Note 67 ch2 | Deck B: effect 1 mix back to default | none |
| Right BEAT LOOP | CC 46 ch2 | Deck B: effect 1 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right VINYL SPEED ADJ. | CC 30 ch2 | Deck B: effect 2 mix | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 50 ch1 | Previous page of presets | Note 50 ch1, velocity 127 |
| SMART ROTARY SELECTOR, press | Note 51 ch1 | Next page of presets | Note 51 ch1, velocity 127 |
| SMART ROTARY SELECTOR | CC 79 ch1 | Scroll the preset list | none |
| TAG TRACK/REMOVE | Note 48 ch1 | TAKE the waiting preset | Note 48 ch1, velocity 127 |
| TIME | CC 45 ch5 | Strobe rate per beat | none |
| LEVEL/DEPTH | CC 91 ch5 | Strobe intensity | none |
| PARAMETER | CC 108 ch5 | Transition ramp time | none |
| SMOOTH ECHO | CC 93 ch5 | Sweep the blend modes | none |
| CROSSFADER | CC 11 ch5 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOOP IN | Note 6 ch1 | Deck A: half speed on / off | Note 6 ch1, velocity 127 |
| Left LOOP OUT | Note 7 ch1 | Deck A: double speed on / off | Note 7 ch1, velocity 127 |
| Left QUANTIZE | Note 9 ch1 | Deck A: luma key on / off | Note 9 ch1, velocity 127 |
| Left TRACK SEARCH ◀◀ | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| Left TRACK SEARCH ▶▶ | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |
| Left SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |
| Left TEMPO RANGE | Note 16 ch1 | Deck A: preset speed back to default | none |
| Left BEAT JUMP ◀ | Note 45 ch1 | Deck A: tile FX on / off | Note 45 ch1, velocity 127 |
| Left BEAT JUMP ▶ | Note 44 ch1 | Deck A: mirror horizontal on / off | Note 44 ch1, velocity 127 |
| Left LOAD 1/3 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left SLIP REVERSE | Note 33 ch1 | Deck A: play the animation backwards (hold) | Note 33 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO RESET | Note 19 ch1 | Deck A: effect 2 on / off | Note 19 ch1, velocity 127 |
| Left KEY SYNC | Note 2 ch1 | Deck A: effect 1 on / off | Note 2 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right QUANTIZE | Note 9 ch2 | Deck B: luma key on / off | Note 9 ch2, velocity 127 |
| Right LOOP OUT | Note 7 ch2 | Deck B: double speed on / off | Note 7 ch2, velocity 127 |
| Right LOOP IN | Note 6 ch2 | Deck B: half speed on / off | Note 6 ch2, velocity 127 |
| Right SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right TRACK SEARCH ▶▶ | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |
| Right TRACK SEARCH ◀◀ | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right TEMPO RANGE | Note 16 ch2 | Deck B: preset speed back to default | none |
| Right LOAD 2/4 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right BEAT JUMP ▶ | Note 44 ch2 | Deck B: mirror horizontal on / off | Note 44 ch2, velocity 127 |
| Right BEAT JUMP ◀ | Note 45 ch2 | Deck B: tile FX on / off | Note 45 ch2, velocity 127 |
| Right TEMPO RESET | Note 19 ch2 | Deck B: effect 2 on / off | Note 19 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SLIP REVERSE | Note 33 ch2 | Deck B: play the animation backwards (hold) | Note 33 ch2, velocity 127 |
| Right KEY SYNC | Note 2 ch2 | Deck B: effect 1 on / off | Note 2 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HOT CUE A | Note 8 ch1 | Deck A: effect 3 on / off | Note 8 ch1, velocity 37 |
| Left HOT CUE B | Note 11 ch1 | Deck A: effect 4 on / off | Note 11 ch1, velocity 37 |
| Left HOT CUE C | Note 13 ch1 | Deck A: play the frames backwards (hold) | Note 13 ch1, velocity 37 |
| Left HOT CUE D | Note 15 ch1 | Deck A: speed follows the tempo on / off | Note 15 ch1, velocity 37 |
| Left HOT CUE E | Note 21 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 21 ch1, velocity 37 |
| Left HOT CUE F | Note 23 ch1 | Deck A: 3D FX on / off | Note 23 ch1, velocity 37 |
| Left HOT CUE G | Note 25 ch1 | Deck A: edge detect on / off | Note 25 ch1, velocity 37 |
| Left HOT CUE H | Note 27 ch1 | Deck A: flip horizontal on / off | Note 27 ch1, velocity 37 |

### Right Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HOT CUE A | Note 8 ch2 | Deck B: effect 3 on / off | Note 8 ch2, velocity 1 |
| Right HOT CUE B | Note 11 ch2 | Deck B: effect 4 on / off | Note 11 ch2, velocity 1 |
| Right HOT CUE C | Note 13 ch2 | Deck B: play the frames backwards (hold) | Note 13 ch2, velocity 1 |
| Right HOT CUE D | Note 15 ch2 | Deck B: speed follows the tempo on / off | Note 15 ch2, velocity 1 |
| Right HOT CUE E | Note 21 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 21 ch2, velocity 1 |
| Right HOT CUE F | Note 23 ch2 | Deck B: 3D FX on / off | Note 23 ch2, velocity 1 |
| Right HOT CUE G | Note 25 ch2 | Deck B: edge detect on / off | Note 25 ch2, velocity 1 |
| Right HOT CUE H | Note 27 ch2 | Deck B: flip horizontal on / off | Note 27 ch2, velocity 1 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left HOT CUE A | Note 10 ch1 | Strobe (hold) | Note 10 ch1, velocity 53 |
| Pads pads + SHIFT: Left HOT CUE B | Note 12 ch1 | One flash | Note 12 ch1, velocity 53 |
| Pads pads + SHIFT: Left HOT CUE C | Note 14 ch1 | Blackout (hold) | Note 14 ch1, velocity 53 |
| Pads pads + SHIFT: Left HOT CUE D | Note 20 ch1 | One blackout | Note 20 ch1, velocity 53 |
| Pads pads + SHIFT: Left HOT CUE E | Note 22 ch1 | Invert the picture (hold) | Note 22 ch1, velocity 53 |
| Pads pads + SHIFT: Left HOT CUE F | Note 24 ch1 | Tap the tempo | Note 24 ch1, velocity 29 |
| Pads pads + SHIFT: Left HOT CUE G | Note 26 ch1 | Random colours on both decks | Note 26 ch1, velocity 29 |
| Pads pads + SHIFT: Left HOT CUE H | Note 28 ch1 | Auto-cut on / off | Note 28 ch1, velocity 29 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right HOT CUE A | Note 10 ch2 | Cut to the other deck | Note 10 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE B | Note 12 ch2 | Fade to the other deck | Note 12 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE C | Note 14 ch2 | Crossfader to the middle | Note 14 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE D | Note 20 ch2 | Deck B: recall effect chain 1 | Note 20 ch2, velocity 1 |
| Pads pads + SHIFT: Right HOT CUE E | Note 22 ch2 | Previous blend mode | Note 22 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE F | Note 24 ch2 | Next blend mode | Note 24 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE G | Note 26 ch2 | Auto-cut half as often | Note 26 ch2, velocity 29 |
| Pads pads + SHIFT: Right HOT CUE H | Note 28 ch2 | Auto-cut twice as often | Note 28 ch2, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left BEAT JUMP ◀ | Note 74 ch1 | Deck A: jump to a random frame | Note 74 ch1, velocity 127 |
| SHIFT + Left BEAT JUMP ▶ | Note 73 ch1 | Deck A: random presets, by itself | Note 73 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right BEAT JUMP ▶ | Note 73 ch2 | Deck B: random presets, by itself | Note 73 ch2, velocity 127 |
| SHIFT + Right BEAT JUMP ◀ | Note 74 ch2 | Deck B: jump to a random frame | Note 74 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + BACK | Note 95 ch1 | Go to the other deck (hold) | Note 95 ch1, velocity 127 |
| SHIFT + TAG TRACK/REMOVE | Note 98 ch1 | Audio triggers the transition on / off | Note 98 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
