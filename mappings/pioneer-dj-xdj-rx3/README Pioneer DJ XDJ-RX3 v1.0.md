# Pioneer DJ XDJ-RX3 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 150 mappings, plus 16 preset launching pads. 121 controls echo. Not yet tried on a real Pioneer DJ XDJ-RX3.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ XDJ-RX3.

## Preset launching

Deck A: notes 0 to 7 ch6. Deck B: notes 0 to 7 ch7. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: CUE 1, CUE 2, SPACE, DUB ECHO, SWEEP, NOISE, CRUSH, FILTER, MASTER CUE, LINK CUE and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left HI 1 | CC 2 ch5 | Deck A: hue of the reds | none |
| Left TRIM 1 | CC 1 ch5 | Deck A: 3D FX mix | none |
| Left MID 1 | CC 3 ch5 | Deck A: hue of the greens | none |
| Left VINYL SPEED ADJ., press | Note 42 ch1 | Deck A: effect 1 mix back to default | none |
| Left VINYL SPEED ADJ. | CC 30 ch1 | Deck A: effect 1 mix | none |
| Left LOW 1 | CC 4 ch5 | Deck A: hue of the blues | none |
| Left AUX TRIM | CC 122 ch5 | Deck A: effect 2 mix | none |
| Left COLOR 1 | CC 5 ch5 | Deck A: hue | none |
| CHANNEL FADER 1 | CC 17 ch5 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right HI 2 | CC 7 ch5 | Deck B: hue of the reds | none |
| Right TRIM 2 | CC 6 ch5 | Deck B: 3D FX mix | none |
| Right MID 2 | CC 8 ch5 | Deck B: hue of the greens | none |
| Right LOW 2 | CC 9 ch5 | Deck B: hue of the blues | none |
| Right VINYL SPEED ADJ., press | Note 42 ch2 | Deck B: effect 1 mix back to default | none |
| Right VINYL SPEED ADJ. | CC 30 ch2 | Deck B: effect 1 mix | none |
| Right COLOR 2 | CC 10 ch5 | Deck B: hue | none |
| CHANNEL FADER 2 | CC 18 ch5 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 50 ch1 | Previous page of presets | Note 50 ch1, velocity 127 |
| ROTARY SELECTOR, press | Note 51 ch1 | Next page of presets | Note 51 ch1, velocity 127 |
| ROTARY SELECTOR | CC 79 ch1 | Scroll the preset list | none |
| TRACK FILTER | Note 49 ch1 | Invert the picture (hold) | Note 49 ch1, velocity 127 |
| TAG TRACK/REMOVE | Note 48 ch1 | TAKE the waiting preset | Note 48 ch1, velocity 127 |
| TIME | CC 45 ch5 | Strobe rate per beat | none |
| LEVEL/DEPTH | CC 91 ch5 | Strobe intensity | none |
| PARAMETER | CC 108 ch5 | Transition ramp time | none |
| CROSSFADER | CC 11 ch5 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOOP IN | Note 6 ch1 | Deck A: half speed on / off | Note 6 ch1, velocity 127 |
| Left LOOP OUT | Note 7 ch1 | Deck A: double speed on / off | Note 7 ch1, velocity 127 |
| Left RELOOP/EXIT | Note 8 ch1 | Deck A: speed follows the tempo on / off | Note 8 ch1, velocity 127 |
| Left CUE/LOOP CALL ◀ | Note 12 ch1 | Deck A: recall effect chain 3 | Note 12 ch1, velocity 127 |
| Left CUE/LOOP CALL ▶ | Note 11 ch1 | Deck A: recall effect chain 4 | Note 11 ch1, velocity 127 |
| Left DELETE | Note 13 ch1 | Deck A: effect 1 on / off | Note 13 ch1, velocity 127 |
| Left MEMORY | Note 10 ch1 | Deck A: effect 2 on / off | Note 10 ch1, velocity 127 |
| Left QUANTIZE | Note 9 ch1 | Deck A: luma key on / off | Note 9 ch1, velocity 127 |
| Left TRACK SEARCH ◀◀ | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| Left SEARCH ◀◀ | Note 3 ch1 | Deck A: effect 3 on / off | Note 3 ch1, velocity 127 |
| Left TRACK SEARCH ▶▶ | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |
| Left SEARCH ▶▶ | Note 2 ch1 | Deck A: effect 4 on / off | Note 2 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |
| Left TEMPO RANGE | Note 16 ch1 | Deck A: preset speed back to default | none |
| Left LOAD 1/3 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left REVERSE | Note 33 ch1 | Deck A: play the frames backwards (hold) | Note 33 ch1, velocity 127 |
| Left SLIP | Note 44 ch1 | Deck A: play the animation backwards (hold) | Note 44 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right QUANTIZE | Note 9 ch2 | Deck B: luma key on / off | Note 9 ch2, velocity 127 |
| Right MEMORY | Note 10 ch2 | Deck B: effect 2 on / off | Note 10 ch2, velocity 127 |
| Right DELETE | Note 13 ch2 | Deck B: effect 1 on / off | Note 13 ch2, velocity 127 |
| Right CUE/LOOP CALL ▶ | Note 11 ch2 | Deck B: recall effect chain 4 | Note 11 ch2, velocity 127 |
| Right CUE/LOOP CALL ◀ | Note 12 ch2 | Deck B: recall effect chain 3 | Note 12 ch2, velocity 127 |
| Right RELOOP/EXIT | Note 8 ch2 | Deck B: speed follows the tempo on / off | Note 8 ch2, velocity 127 |
| Right LOOP OUT | Note 7 ch2 | Deck B: double speed on / off | Note 7 ch2, velocity 127 |
| Right LOOP IN | Note 6 ch2 | Deck B: half speed on / off | Note 6 ch2, velocity 127 |
| Right BEAT SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right TRACK SEARCH ▶▶ | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |
| Right SEARCH ▶▶ | Note 2 ch2 | Deck B: effect 4 on / off | Note 2 ch2, velocity 127 |
| Right TRACK SEARCH ◀◀ | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SEARCH ◀◀ | Note 3 ch2 | Deck B: effect 3 on / off | Note 3 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right TEMPO RANGE | Note 16 ch2 | Deck B: preset speed back to default | none |
| Right LOAD 2/4 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right REVERSE | Note 33 ch2 | Deck B: play the frames backwards (hold) | Note 33 ch2, velocity 127 |
| Right SLIP | Note 44 ch2 | Deck B: play the animation backwards (hold) | Note 44 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Left PAD 1 | Note 88 ch6 | Deck A: tile FX on / off | Note 88 ch6, velocity 37 |
| Slicer: Left PAD 2 | Note 89 ch6 | Deck A: mirror horizontal on / off | Note 89 ch6, velocity 37 |
| Slicer: Left PAD 3 | Note 90 ch6 | Deck A: hard cuts, no blend between presets on / off | Note 90 ch6, velocity 37 |
| Slicer: Left PAD 4 | Note 91 ch6 | Deck A: 3D FX on / off | Note 91 ch6, velocity 37 |
| Slicer: Left PAD 5 | Note 92 ch6 | Deck A: edge detect on / off | Note 92 ch6, velocity 37 |
| Slicer: Left PAD 6 | Note 93 ch6 | Deck A: flip horizontal on / off | Note 93 ch6, velocity 37 |
| Slicer: Left PAD 7 | Note 94 ch6 | Deck A: jump to a random frame | Note 94 ch6, velocity 37 |
| Slicer: Left PAD 8 | Note 95 ch6 | Deck A: random presets, by itself | Note 95 ch6, velocity 37 |

### Right Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Right PAD 1 | Note 88 ch7 | Deck B: tile FX on / off | Note 88 ch7, velocity 1 |
| Slicer: Right PAD 2 | Note 89 ch7 | Deck B: mirror horizontal on / off | Note 89 ch7, velocity 1 |
| Slicer: Right PAD 3 | Note 90 ch7 | Deck B: hard cuts, no blend between presets on / off | Note 90 ch7, velocity 1 |
| Slicer: Right PAD 4 | Note 91 ch7 | Deck B: 3D FX on / off | Note 91 ch7, velocity 1 |
| Slicer: Right PAD 5 | Note 92 ch7 | Deck B: edge detect on / off | Note 92 ch7, velocity 1 |
| Slicer: Right PAD 6 | Note 93 ch7 | Deck B: flip horizontal on / off | Note 93 ch7, velocity 1 |
| Slicer: Right PAD 7 | Note 94 ch7 | Deck B: jump to a random frame | Note 94 ch7, velocity 1 |
| Slicer: Right PAD 8 | Note 95 ch7 | Deck B: random presets, by itself | Note 95 ch7, velocity 1 |

### Left Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Left PAD 1 | Note 112 ch6 | Strobe (hold) | Note 112 ch6, velocity 53 |
| Freeze: Left PAD 2 | Note 113 ch6 | One flash | Note 113 ch6, velocity 53 |
| Freeze: Left PAD 3 | Note 114 ch6 | Blackout (hold) | Note 114 ch6, velocity 53 |
| Freeze: Left PAD 4 | Note 115 ch6 | One blackout | Note 115 ch6, velocity 53 |
| Freeze: Left PAD 5 | Note 116 ch6 | Deck A: recall effect chain 1 | Note 116 ch6, velocity 37 |
| Freeze: Left PAD 6 | Note 117 ch6 | Tap the tempo | Note 117 ch6, velocity 29 |
| Freeze: Left PAD 7 | Note 118 ch6 | Random colours on both decks | Note 118 ch6, velocity 29 |
| Freeze: Left PAD 8 | Note 119 ch6 | Auto-cut on / off | Note 119 ch6, velocity 29 |

### Right Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Right PAD 1 | Note 112 ch7 | Cut to the other deck | Note 112 ch7, velocity 29 |
| Freeze: Right PAD 2 | Note 113 ch7 | Fade to the other deck | Note 113 ch7, velocity 29 |
| Freeze: Right PAD 3 | Note 114 ch7 | Crossfader to the middle | Note 114 ch7, velocity 29 |
| Freeze: Right PAD 4 | Note 115 ch7 | Deck B: tile copies across back to default | none |
| Freeze: Right PAD 5 | Note 116 ch7 | Deck B: recall effect chain 1 | Note 116 ch7, velocity 1 |
| Freeze: Right PAD 6 | Note 117 ch7 | Next blend mode | Note 117 ch7, velocity 29 |
| Freeze: Right PAD 7 | Note 118 ch7 | Auto-cut half as often | Note 118 ch7, velocity 29 |
| Freeze: Right PAD 8 | Note 119 ch7 | Auto-cut twice as often | Note 119 ch7, velocity 29 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 | Note 16 ch6 | Deck A: recall effect chain 2 | Note 16 ch6, velocity 37 |
| Beat loop: Left PAD 2 | Note 17 ch6 | Deck A: mirror vertical on / off | Note 17 ch6, velocity 37 |
| Beat loop: Left PAD 3 | Note 18 ch6 | Deck A: flip vertical on / off | Note 18 ch6, velocity 37 |
| Beat loop: Left PAD 4 | Note 19 ch6 | Deck A: all effects off | Note 19 ch6, velocity 37 |
| Beat loop: Left PAD 5 | Note 20 ch6 | Deck A: playlist on / off | Note 20 ch6, velocity 37 |
| Beat loop: Left PAD 6 | Note 21 ch6 | Deck A: chroma key on / off | Note 21 ch6, velocity 37 |
| Beat loop: Left PAD 7 | Note 22 ch6 | Deck A: hard cuts for the AUTO row on / off | Note 22 ch6, velocity 37 |
| Beat loop: Left PAD 8 | Note 23 ch6 | Deck A: bypass effect 1 (hold) | Note 23 ch6, velocity 37 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 | Note 16 ch7 | Deck B: recall effect chain 2 | Note 16 ch7, velocity 1 |
| Beat loop: Right PAD 2 | Note 17 ch7 | Deck B: mirror vertical on / off | Note 17 ch7, velocity 1 |
| Beat loop: Right PAD 3 | Note 18 ch7 | Deck B: flip vertical on / off | Note 18 ch7, velocity 1 |
| Beat loop: Right PAD 4 | Note 19 ch7 | Deck B: all effects off | Note 19 ch7, velocity 1 |
| Beat loop: Right PAD 5 | Note 20 ch7 | Deck B: playlist on / off | Note 20 ch7, velocity 1 |
| Beat loop: Right PAD 6 | Note 21 ch7 | Deck B: chroma key on / off | Note 21 ch7, velocity 1 |
| Beat loop: Right PAD 7 | Note 22 ch7 | Deck B: hard cuts for the AUTO row on / off | Note 22 ch7, velocity 1 |
| Beat loop: Right PAD 8 | Note 23 ch7 | Deck B: bypass effect 1 (hold) | Note 23 ch7, velocity 1 |

### Left Slip loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slip loop: Left PAD 1 | Note 32 ch6 | Deck A: bypass effect 2 (hold) | Note 32 ch6, velocity 37 |
| Slip loop: Left PAD 2 | Note 33 ch6 | Deck A: bypass effect 3 (hold) | Note 33 ch6, velocity 37 |
| Slip loop: Left PAD 3 | Note 34 ch6 | Deck A: bypass effect 4 (hold) | Note 34 ch6, velocity 37 |
| Slip loop: Left PAD 4 | Note 35 ch6 | Deck A: hue back to default | none |
| Slip loop: Left PAD 5 | Note 36 ch6 | Deck A: recall effect chain 5 | Note 36 ch6, velocity 37 |
| Slip loop: Left PAD 6 | Note 37 ch6 | Deck A: recall effect chain 6 | Note 37 ch6, velocity 37 |
| Slip loop: Left PAD 7 | Note 38 ch6 | Deck A: recall effect chain 7 | Note 38 ch6, velocity 37 |
| Slip loop: Left PAD 8 | Note 39 ch6 | Deck A: recall effect chain 8 | Note 39 ch6, velocity 37 |

### Right Slip loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slip loop: Right PAD 1 | Note 32 ch7 | Deck B: bypass effect 2 (hold) | Note 32 ch7, velocity 1 |
| Slip loop: Right PAD 2 | Note 33 ch7 | Deck B: bypass effect 3 (hold) | Note 33 ch7, velocity 1 |
| Slip loop: Right PAD 3 | Note 34 ch7 | Deck B: bypass effect 4 (hold) | Note 34 ch7, velocity 1 |
| Slip loop: Right PAD 4 | Note 35 ch7 | Deck B: hue back to default | none |
| Slip loop: Right PAD 5 | Note 36 ch7 | Deck B: recall effect chain 5 | Note 36 ch7, velocity 1 |
| Slip loop: Right PAD 6 | Note 37 ch7 | Deck B: recall effect chain 6 | Note 37 ch7, velocity 1 |
| Slip loop: Right PAD 7 | Note 38 ch7 | Deck B: recall effect chain 7 | Note 38 ch7, velocity 1 |
| Slip loop: Right PAD 8 | Note 39 ch7 | Deck B: recall effect chain 8 | Note 39 ch7, velocity 1 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 48 ch6 | Recall snapshot 1 | Note 48 ch6, velocity 29 |
| Beat jump: Left PAD 2 | Note 49 ch6 | Recall snapshot 2 | Note 49 ch6, velocity 29 |
| Beat jump: Left PAD 3 | Note 50 ch6 | Recall snapshot 3 | Note 50 ch6, velocity 29 |
| Beat jump: Left PAD 4 | Note 51 ch6 | Recall snapshot 4 | Note 51 ch6, velocity 29 |
| Beat jump: Left PAD 5 | Note 52 ch6 | Recall snapshot 5 | Note 52 ch6, velocity 29 |
| Beat jump: Left PAD 6 | Note 53 ch6 | Recall snapshot 6 | Note 53 ch6, velocity 29 |
| Beat jump: Left PAD 7 | Note 54 ch6 | Recall snapshot 7 | Note 54 ch6, velocity 29 |
| Beat jump: Left PAD 8 | Note 55 ch6 | Recall snapshot 8 | Note 55 ch6, velocity 29 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 48 ch7 | Auto-cut mode: cut | Note 48 ch7, velocity 29 |
| Beat jump: Right PAD 2 | Note 49 ch7 | Auto-cut mode: fade | Note 49 ch7, velocity 29 |
| Beat jump: Right PAD 3 | Note 50 ch7 | Auto-cut mode: alternate | Note 50 ch7, velocity 29 |
| Beat jump: Right PAD 4 | Note 51 ch7 | Audio triggers the transition on / off | Note 51 ch7, velocity 29 |
| Beat jump: Right PAD 5 | Note 52 ch7 | Autopilot on / off | Note 52 ch7, velocity 29 |
| Beat jump: Right PAD 6 | Note 53 ch7 | TRIGGER: presets wait for TAKE on / off | Note 53 ch7, velocity 29 |
| Beat jump: Right PAD 7 | Note 54 ch7 | Tempo back to automatic | Note 54 ch7, velocity 29 |
| Beat jump: Right PAD 8 | Note 55 ch7 | Go to the other deck (hold) | Note 55 ch7, velocity 29 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + BACK | Note 95 ch1 | Strobe on / off | Note 95 ch1, velocity 127 |
| SHIFT + TRACK FILTER | Note 93 ch1 | Blackout on the beat on / off | Note 93 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
