# Pioneer DJ XDJ-RX2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 121 mappings, plus 16 preset launching pads. 102 controls echo. Not yet tried on a real Pioneer DJ XDJ-RX2.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ XDJ-RX2.

## Preset launching

Deck A: notes 0 to 7 ch6. Deck B: notes 0 to 7 ch7. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BEAT ◀, BEAT ▶, DELAY, ECHO, SPIRAL, REVERB, TRANS, FLANGER, TAP, BEAT FX ON/OFF and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left TRIM | CC 1 ch5 | Deck A: effect 2 mix | none |
| Left HI | CC 2 ch5 | Deck A: hue of the reds | none |
| Left MID | CC 3 ch5 | Deck A: hue of the greens | none |
| Left LOW | CC 4 ch5 | Deck A: hue of the blues | none |
| Left COLOR | CC 5 ch5 | Deck A: effect 1 mix | none |
| CH FADER (1) | CC 17 ch5 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL/DEPTH | CC 91 ch5 | Deck B: effect 3 mix | none |
| Right TRIM | CC 6 ch5 | Deck B: effect 2 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right HI | CC 7 ch5 | Deck B: hue of the reds | none |
| Right MID | CC 8 ch5 | Deck B: hue of the greens | none |
| Right LOW | CC 9 ch5 | Deck B: hue of the blues | none |
| Right COLOR | CC 10 ch5 | Deck B: effect 1 mix | none |
| CH FADER (2) | CC 18 ch5 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 50 ch1 | Previous page of presets | Note 50 ch1, velocity 127 |
| ROTARY SELECTOR, press | Note 51 ch1 | Next page of presets | Note 51 ch1, velocity 127 |
| ROTARY SELECTOR | CC 79 ch1 | Scroll the preset list | none |
| TAG TRACK | Note 48 ch1 | TAKE the waiting preset | Note 48 ch1, velocity 127 |
| CROSSFADER | CC 11 ch5 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOOP IN | Note 6 ch1 | Deck A: half speed on / off | Note 6 ch1, velocity 127 |
| Left LOOP OUT | Note 7 ch1 | Deck A: double speed on / off | Note 7 ch1, velocity 127 |
| Left RELOOP/EXIT | Note 8 ch1 | Deck A: speed follows the tempo on / off | Note 8 ch1, velocity 127 |
| Left CALL ◀ | Note 12 ch1 | Deck A: recall effect chain 3 | Note 12 ch1, velocity 127 |
| Left CALL ▶ | Note 11 ch1 | Deck A: recall effect chain 4 | Note 11 ch1, velocity 127 |
| Left QUANTIZE | Note 9 ch1 | Deck A: luma key on / off | Note 9 ch1, velocity 127 |
| Left TRACK SEARCH ◀◀ | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| Left TRACK SEARCH ▶▶ | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |
| Left SEARCH ◀◀ | Note 3 ch1 | Deck A: effect 1 on / off | Note 3 ch1, velocity 127 |
| Left SEARCH ▶▶ | Note 2 ch1 | Deck A: effect 2 on / off | Note 2 ch1, velocity 127 |
| Left BEAT SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left VINYL | Note 18 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 18 ch1, velocity 127 |
| Left TEMPO RANGE | Note 16 ch1 | Deck A: preset speed back to default | none |
| Left REVERSE | Note 33 ch1 | Deck A: play the frames backwards (hold) | Note 33 ch1, velocity 127 |
| Left LOAD 1 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left SLIP | Note 44 ch1 | Deck A: play the animation backwards (hold) | Note 44 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOOP IN | Note 6 ch2 | Deck B: half speed on / off | Note 6 ch2, velocity 127 |
| Right LOOP OUT | Note 7 ch2 | Deck B: double speed on / off | Note 7 ch2, velocity 127 |
| Right RELOOP/EXIT | Note 8 ch2 | Deck B: speed follows the tempo on / off | Note 8 ch2, velocity 127 |
| Right CALL ◀ | Note 12 ch2 | Deck B: recall effect chain 3 | Note 12 ch2, velocity 127 |
| Right CALL ▶ | Note 11 ch2 | Deck B: recall effect chain 4 | Note 11 ch2, velocity 127 |
| Right TRACK SEARCH ◀◀ | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |
| Right TRACK SEARCH ▶▶ | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |
| Right SEARCH ◀◀ | Note 3 ch2 | Deck B: effect 1 on / off | Note 3 ch2, velocity 127 |
| Right SEARCH ▶▶ | Note 2 ch2 | Deck B: effect 2 on / off | Note 2 ch2, velocity 127 |
| Right BEAT SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right VINYL | Note 18 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 18 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO RANGE | Note 16 ch2 | Deck B: preset speed back to default | none |
| Right LOAD 2 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right REVERSE | Note 33 ch2 | Deck B: play the frames backwards (hold) | Note 33 ch2, velocity 127 |
| Right SLIP | Note 44 ch2 | Deck B: play the animation backwards (hold) | Note 44 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Pad FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX: Left PAD 1 | Note 32 ch6 | Deck A: effect 3 on / off | Note 32 ch6, velocity 37 |
| Pad FX: Left PAD 2 | Note 33 ch6 | Deck A: effect 4 on / off | Note 33 ch6, velocity 37 |
| Pad FX: Left PAD 3 | Note 34 ch6 | Deck A: tile FX on / off | Note 34 ch6, velocity 37 |
| Pad FX: Left PAD 4 | Note 35 ch6 | Deck A: mirror horizontal on / off | Note 35 ch6, velocity 37 |
| Pad FX: Left PAD 5 | Note 36 ch6 | Deck A: 3D FX on / off | Note 36 ch6, velocity 37 |
| Pad FX: Left PAD 6 | Note 37 ch6 | Deck A: edge detect on / off | Note 37 ch6, velocity 37 |
| Pad FX: Left PAD 7 | Note 38 ch6 | Deck A: flip horizontal on / off | Note 38 ch6, velocity 37 |
| Pad FX: Left PAD 8 | Note 39 ch6 | Deck A: jump to a random frame | Note 39 ch6, velocity 37 |

### Right Pad FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX: Right PAD 1 | Note 32 ch7 | Deck B: effect 3 on / off | Note 32 ch7, velocity 1 |
| Pad FX: Right PAD 2 | Note 33 ch7 | Deck B: effect 4 on / off | Note 33 ch7, velocity 1 |
| Pad FX: Right PAD 3 | Note 34 ch7 | Deck B: tile FX on / off | Note 34 ch7, velocity 1 |
| Pad FX: Right PAD 4 | Note 35 ch7 | Deck B: mirror horizontal on / off | Note 35 ch7, velocity 1 |
| Pad FX: Right PAD 5 | Note 36 ch7 | Deck B: 3D FX on / off | Note 36 ch7, velocity 1 |
| Pad FX: Right PAD 6 | Note 37 ch7 | Deck B: edge detect on / off | Note 37 ch7, velocity 1 |
| Pad FX: Right PAD 7 | Note 38 ch7 | Deck B: flip horizontal on / off | Note 38 ch7, velocity 1 |
| Pad FX: Right PAD 8 | Note 39 ch7 | Deck B: jump to a random frame | Note 39 ch7, velocity 1 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 48 ch6 | Strobe (hold) | Note 48 ch6, velocity 53 |
| Beat jump: Left PAD 2 | Note 49 ch6 | One flash | Note 49 ch6, velocity 53 |
| Beat jump: Left PAD 3 | Note 50 ch6 | Blackout (hold) | Note 50 ch6, velocity 53 |
| Beat jump: Left PAD 4 | Note 51 ch6 | One blackout | Note 51 ch6, velocity 53 |
| Beat jump: Left PAD 5 | Note 52 ch6 | Invert the picture (hold) | Note 52 ch6, velocity 53 |
| Beat jump: Left PAD 6 | Note 53 ch6 | Tap the tempo | Note 53 ch6, velocity 29 |
| Beat jump: Left PAD 7 | Note 54 ch6 | Random colours on both decks | Note 54 ch6, velocity 29 |
| Beat jump: Left PAD 8 | Note 55 ch6 | Auto-cut on / off | Note 55 ch6, velocity 29 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 48 ch7 | Cut to the other deck | Note 48 ch7, velocity 29 |
| Beat jump: Right PAD 2 | Note 49 ch7 | Fade to the other deck | Note 49 ch7, velocity 29 |
| Beat jump: Right PAD 3 | Note 50 ch7 | Crossfader to the middle | Note 50 ch7, velocity 29 |
| Beat jump: Right PAD 4 | Note 51 ch7 | Deck B: luma key on / off | Note 51 ch7, velocity 1 |
| Beat jump: Right PAD 5 | Note 52 ch7 | Previous blend mode | Note 52 ch7, velocity 29 |
| Beat jump: Right PAD 6 | Note 53 ch7 | Next blend mode | Note 53 ch7, velocity 29 |
| Beat jump: Right PAD 7 | Note 54 ch7 | Auto-cut half as often | Note 54 ch7, velocity 29 |
| Beat jump: Right PAD 8 | Note 55 ch7 | Auto-cut twice as often | Note 55 ch7, velocity 29 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 112 ch6 | Deck A: random presets, by itself | Note 112 ch6, velocity 37 |
| Sampler: Left PAD 2 | Note 113 ch6 | Deck A: mirror vertical on / off | Note 113 ch6, velocity 37 |
| Sampler: Left PAD 3 | Note 114 ch6 | Deck A: recall effect chain 1 | Note 114 ch6, velocity 37 |
| Sampler: Left PAD 4 | Note 115 ch6 | Deck A: flip vertical on / off | Note 115 ch6, velocity 37 |
| Sampler: Left PAD 5 | Note 116 ch6 | Deck A: recall effect chain 2 | Note 116 ch6, velocity 37 |
| Sampler: Left PAD 6 | Note 117 ch6 | Deck A: all effects off | Note 117 ch6, velocity 37 |
| Sampler: Left PAD 7 | Note 118 ch6 | Deck A: playlist on / off | Note 118 ch6, velocity 37 |
| Sampler: Left PAD 8 | Note 119 ch6 | Deck A: chroma key on / off | Note 119 ch6, velocity 37 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 112 ch7 | Deck B: random presets, by itself | Note 112 ch7, velocity 1 |
| Sampler: Right PAD 2 | Note 113 ch7 | Deck B: mirror vertical on / off | Note 113 ch7, velocity 1 |
| Sampler: Right PAD 3 | Note 114 ch7 | Deck B: recall effect chain 1 | Note 114 ch7, velocity 1 |
| Sampler: Right PAD 4 | Note 115 ch7 | Deck B: flip vertical on / off | Note 115 ch7, velocity 1 |
| Sampler: Right PAD 5 | Note 116 ch7 | Deck B: recall effect chain 2 | Note 116 ch7, velocity 1 |
| Sampler: Right PAD 6 | Note 117 ch7 | Deck B: all effects off | Note 117 ch7, velocity 1 |
| Sampler: Right PAD 7 | Note 118 ch7 | Deck B: playlist on / off | Note 118 ch7, velocity 1 |
| Sampler: Right PAD 8 | Note 119 ch7 | Deck B: chroma key on / off | Note 119 ch7, velocity 1 |

### Left Sampler with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler pads + SHIFT: Left PAD 1 | Note 120 ch6 | Deck A: hard cuts for the AUTO row on / off | Note 120 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 2 | Note 121 ch6 | Deck A: bypass effect 1 (hold) | Note 121 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 3 | Note 122 ch6 | Deck A: bypass effect 2 (hold) | Note 122 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 4 | Note 123 ch6 | Deck A: bypass effect 3 (hold) | Note 123 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 5 | Note 124 ch6 | Deck A: recall effect chain 5 | Note 124 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 6 | Note 125 ch6 | Deck A: recall effect chain 6 | Note 125 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 7 | Note 126 ch6 | Deck A: recall effect chain 7 | Note 126 ch6, velocity 37 |
| Sampler pads + SHIFT: Left PAD 8 | Note 127 ch6 | Deck A: recall effect chain 8 | Note 127 ch6, velocity 37 |

### Right Sampler with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler pads + SHIFT: Right PAD 1 | Note 120 ch7 | Deck B: hard cuts for the AUTO row on / off | Note 120 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 2 | Note 121 ch7 | Deck B: bypass effect 1 (hold) | Note 121 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 3 | Note 122 ch7 | Deck B: bypass effect 2 (hold) | Note 122 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 4 | Note 123 ch7 | Deck B: bypass effect 3 (hold) | Note 123 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 5 | Note 124 ch7 | Deck B: recall effect chain 5 | Note 124 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 6 | Note 125 ch7 | Deck B: recall effect chain 6 | Note 125 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 7 | Note 126 ch7 | Deck B: recall effect chain 7 | Note 126 ch7, velocity 1 |
| Sampler pads + SHIFT: Right PAD 8 | Note 127 ch7 | Deck B: recall effect chain 8 | Note 127 ch7, velocity 1 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from rekordbox's own mapping; github.com/openwave-studio/opendj (GPL-2.0-or-later).
