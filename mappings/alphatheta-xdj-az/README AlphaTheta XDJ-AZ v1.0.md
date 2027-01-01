# AlphaTheta XDJ-AZ mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 171 mappings. 128 controls echo. Not yet tried on a real AlphaTheta XDJ-AZ.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.
3. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the AlphaTheta XDJ-AZ.

## Lights

Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: CUE 3, CUE 1, CUE 2, CUE 4, MASTER CUE, LINK CUE, SPACE, DUB ECHO, SWEEP, NOISE and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HI 3 | CC 14 ch5 | Deck A: effect 3 mix | none |
| Left TRIM 3 | CC 12 ch5 | Deck A: luma key threshold | none |
| Left HI 1 | CC 2 ch5 | Deck A: hue of the reds | none |
| Left TRIM 1 | CC 1 ch5 | Deck A: 3D FX mix | none |
| Left MID 3 | CC 15 ch5 | Deck A: effect 4 mix | none |
| Left MID 1 | CC 3 ch5 | Deck A: hue of the greens | none |
| Left LOW 3 | CC 21 ch5 | Deck A: tile copies across | none |
| Left LOW 1 | CC 4 ch5 | Deck A: hue of the blues | none |
| Left COLOR 3 | CC 22 ch5 | Deck A: tile copies down | none |
| Left COLOR 1 | CC 5 ch5 | Deck A: hue | none |
| CHANNEL FADER 3 | CC 19 ch5 | Deck A: effect 2 mix | none |
| CHANNEL FADER 1 | CC 17 ch5 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI 2 | CC 7 ch5 | Deck B: hue of the reds | none |
| Right TRIM 2 | CC 6 ch5 | Deck B: 3D FX mix | none |
| Right HI 4 | CC 81 ch5 | Deck B: effect 3 mix | none |
| Right TRIM 4 | CC 80 ch5 | Deck B: luma key threshold | none |
| Right MID 2 | CC 8 ch5 | Deck B: hue of the greens | none |
| Right MID 4 | CC 92 ch5 | Deck B: effect 4 mix | none |
| Right LOW 2 | CC 9 ch5 | Deck B: hue of the blues | none |
| Right LOW 4 | CC 82 ch5 | Deck B: tile copies across | none |
| Right COLOR 2 | CC 10 ch5 | Deck B: hue | none |
| Right COLOR 4 | CC 83 ch5 | Deck B: tile copies down | none |
| CHANNEL FADER 2 | CC 18 ch5 | Deck B: opacity | none |
| CHANNEL FADER 4 | CC 20 ch5 | Deck B: effect 2 mix | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left VINYL SPEED ADJ., press | Note 42 ch1 | Deck A: effect 1 mix back to default | none |
| Left VINYL SPEED ADJ. | CC 30 ch1 | Deck A: effect 1 mix | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right VINYL SPEED ADJ., press | Note 42 ch2 | Deck B: effect 1 mix back to default | none |
| Right VINYL SPEED ADJ. | CC 30 ch2 | Deck B: effect 1 mix | none |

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
| Left DELETE | Note 13 ch1 | Deck A: effect 2 on / off | Note 13 ch1, velocity 127 |
| Left MEMORY | Note 10 ch1 | Deck A: effect 3 on / off | Note 10 ch1, velocity 127 |
| Left QUANTIZE | Note 26 ch1 | Deck A: luma key on / off | Note 26 ch1, velocity 127 |
| Left TRACK SEARCH ◀◀ | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| Left SEARCH ◀◀ | Note 3 ch1 | Deck A: effect 4 on / off | Note 3 ch1, velocity 127 |
| Left TRACK SEARCH ▶▶ | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |
| Left SEARCH ▶▶ | Note 2 ch1 | Deck A: tile FX on / off | Note 2 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |
| Left TEMPO RANGE | Note 16 ch1 | Deck A: preset speed back to default | none |
| Left BEAT JUMP ◀ | Note 24 ch1 | Deck A: mirror horizontal on / off | Note 24 ch1, velocity 127 |
| Left 4 BEAT | Note 67 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 67 ch1, velocity 127 |
| Left BEAT JUMP ▶ | Note 22 ch1 | Deck A: play the frames backwards (hold) | Note 22 ch1, velocity 127 |
| Left 8 BEAT | Note 68 ch1 | Deck A: play the animation backwards (hold) | Note 68 ch1, velocity 127 |
| Left LOAD 1/3 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left SLIP REVERSE | Note 33 ch1 | Deck A: 3D FX on / off | Note 33 ch1, velocity 127 |
| Left TEMPO RESET | Note 19 ch1 | Deck A: flip horizontal on / off | Note 19 ch1, velocity 127 |
| Left SLIP | Note 44 ch1 | Deck A: edge detect on / off | Note 44 ch1, velocity 127 |
| Left KEY SYNC | Note 20 ch1 | Deck A: effect 1 on / off | Note 20 ch1, velocity 127 |

### Left buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right QUANTIZE | Note 26 ch2 | Deck B: luma key on / off | Note 26 ch2, velocity 127 |
| Right MEMORY | Note 10 ch2 | Deck B: effect 3 on / off | Note 10 ch2, velocity 127 |
| Right DELETE | Note 13 ch2 | Deck B: effect 2 on / off | Note 13 ch2, velocity 127 |
| Right CUE/LOOP CALL ▶ | Note 11 ch2 | Deck B: recall effect chain 4 | Note 11 ch2, velocity 127 |
| Right CUE/LOOP CALL ◀ | Note 12 ch2 | Deck B: recall effect chain 3 | Note 12 ch2, velocity 127 |
| Right RELOOP/EXIT | Note 8 ch2 | Deck B: speed follows the tempo on / off | Note 8 ch2, velocity 127 |
| Right LOOP OUT | Note 7 ch2 | Deck B: double speed on / off | Note 7 ch2, velocity 127 |
| Right LOOP IN | Note 6 ch2 | Deck B: half speed on / off | Note 6 ch2, velocity 127 |
| Right BEAT SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right TRACK SEARCH ▶▶ | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |
| Right SEARCH ▶▶ | Note 2 ch2 | Deck B: tile FX on / off | Note 2 ch2, velocity 127 |
| Right TRACK SEARCH ◀◀ | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SEARCH ◀◀ | Note 3 ch2 | Deck B: effect 4 on / off | Note 3 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right TEMPO RANGE | Note 16 ch2 | Deck B: preset speed back to default | none |
| Right LOAD 2/4 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right BEAT JUMP ▶ | Note 22 ch2 | Deck B: play the frames backwards (hold) | Note 22 ch2, velocity 127 |
| Right 8 BEAT | Note 68 ch2 | Deck B: play the animation backwards (hold) | Note 68 ch2, velocity 127 |
| Right BEAT JUMP ◀ | Note 24 ch2 | Deck B: mirror horizontal on / off | Note 24 ch2, velocity 127 |
| Right 4 BEAT | Note 67 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 67 ch2, velocity 127 |
| Right TEMPO RESET | Note 19 ch2 | Deck B: flip horizontal on / off | Note 19 ch2, velocity 127 |
| Right SLIP REVERSE | Note 33 ch2 | Deck B: 3D FX on / off | Note 33 ch2, velocity 127 |
| Right KEY SYNC | Note 20 ch2 | Deck B: effect 1 on / off | Note 20 ch2, velocity 127 |
| Right SLIP | Note 44 ch2 | Deck B: edge detect on / off | Note 44 ch2, velocity 127 |

### Right buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Left PAD 1 | Note 0 ch6 | Deck A: jump to a random frame | Note 0 ch6, velocity 37 |
| Hot cue: Left PAD 2 | Note 19 ch6 | Deck A: random presets, by itself | Note 19 ch6, velocity 37 |
| Hot cue: Left PAD 3 | Note 38 ch6 | Deck A: recall effect chain 1 | Note 38 ch6, velocity 37 |
| Hot cue: Left PAD 4 | Note 57 ch6 | Deck A: recall effect chain 2 | Note 57 ch6, velocity 37 |
| Hot cue: Left PAD 5 | Note 0 ch10 | Deck A: mirror vertical on / off | Note 0 ch10, velocity 37 |
| Hot cue: Left PAD 6 | Note 19 ch10 | Deck A: flip vertical on / off | Note 19 ch10, velocity 37 |
| Hot cue: Left PAD 7 | Note 38 ch10 | Deck A: all effects off | Note 38 ch10, velocity 37 |
| Hot cue: Left PAD 8 | Note 57 ch10 | Deck A: playlist on / off | Note 57 ch10, velocity 37 |

### Right Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Right PAD 1 | Note 0 ch7 | Deck B: jump to a random frame | Note 0 ch7, velocity 1 |
| Hot cue: Right PAD 2 | Note 19 ch7 | Deck B: random presets, by itself | Note 19 ch7, velocity 1 |
| Hot cue: Right PAD 3 | Note 38 ch7 | Deck B: recall effect chain 1 | Note 38 ch7, velocity 1 |
| Hot cue: Right PAD 4 | Note 57 ch7 | Deck B: recall effect chain 2 | Note 57 ch7, velocity 1 |
| Hot cue: Right PAD 5 | Note 0 ch11 | Deck B: mirror vertical on / off | Note 0 ch11, velocity 1 |
| Hot cue: Right PAD 6 | Note 19 ch11 | Deck B: flip vertical on / off | Note 19 ch11, velocity 1 |
| Hot cue: Right PAD 7 | Note 38 ch11 | Deck B: all effects off | Note 38 ch11, velocity 1 |
| Hot cue: Right PAD 8 | Note 57 ch11 | Deck B: playlist on / off | Note 57 ch11, velocity 1 |

### Left Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Left PAD 1 | Note 2 ch6 | Strobe (hold) | Note 2 ch6, velocity 53 |
| Beat loop: Left PAD 2 | Note 21 ch6 | One flash | Note 21 ch6, velocity 53 |
| Beat loop: Left PAD 3 | Note 40 ch6 | Blackout (hold) | Note 40 ch6, velocity 53 |
| Beat loop: Left PAD 4 | Note 59 ch6 | One blackout | Note 59 ch6, velocity 53 |
| Beat loop: Left PAD 5 | Note 2 ch10 | Deck A: chroma key on / off | Note 2 ch10, velocity 37 |
| Beat loop: Left PAD 6 | Note 21 ch10 | Tap the tempo | Note 21 ch10, velocity 29 |
| Beat loop: Left PAD 7 | Note 40 ch10 | Random colours on both decks | Note 40 ch10, velocity 29 |
| Beat loop: Left PAD 8 | Note 59 ch10 | Auto-cut on / off | Note 59 ch10, velocity 29 |

### Right Beat loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop: Right PAD 1 | Note 2 ch7 | Cut to the other deck | Note 2 ch7, velocity 29 |
| Beat loop: Right PAD 2 | Note 21 ch7 | Fade to the other deck | Note 21 ch7, velocity 29 |
| Beat loop: Right PAD 3 | Note 40 ch7 | Crossfader to the middle | Note 40 ch7, velocity 29 |
| Beat loop: Right PAD 4 | Note 59 ch7 | Previous blend mode | Note 59 ch7, velocity 29 |
| Beat loop: Right PAD 5 | Note 2 ch11 | Deck B: chroma key on / off | Note 2 ch11, velocity 1 |
| Beat loop: Right PAD 6 | Note 21 ch11 | Next blend mode | Note 21 ch11, velocity 29 |
| Beat loop: Right PAD 7 | Note 40 ch11 | Auto-cut half as often | Note 40 ch11, velocity 29 |
| Beat loop: Right PAD 8 | Note 59 ch11 | Auto-cut twice as often | Note 59 ch11, velocity 29 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 9 ch6 | Deck A: hard cuts for the AUTO row on / off | Note 9 ch6, velocity 37 |
| Beat jump: Left PAD 2 | Note 28 ch6 | Deck A: bypass effect 1 (hold) | Note 28 ch6, velocity 37 |
| Beat jump: Left PAD 3 | Note 47 ch6 | Deck A: bypass effect 2 (hold) | Note 47 ch6, velocity 37 |
| Beat jump: Left PAD 4 | Note 66 ch6 | Deck A: bypass effect 3 (hold) | Note 66 ch6, velocity 37 |
| Beat jump: Left PAD 5 | Note 9 ch10 | Deck A: bypass effect 4 (hold) | Note 9 ch10, velocity 37 |
| Beat jump: Left PAD 6 | Note 28 ch10 | Deck A: hue back to default | none |
| Beat jump: Left PAD 7 | Note 47 ch10 | Deck A: tile copies across back to default | none |
| Beat jump: Left PAD 8 | Note 66 ch10 | Deck A: tile copies down back to default | none |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 9 ch7 | Deck B: hard cuts for the AUTO row on / off | Note 9 ch7, velocity 1 |
| Beat jump: Right PAD 2 | Note 28 ch7 | Deck B: bypass effect 1 (hold) | Note 28 ch7, velocity 1 |
| Beat jump: Right PAD 3 | Note 47 ch7 | Deck B: bypass effect 2 (hold) | Note 47 ch7, velocity 1 |
| Beat jump: Right PAD 4 | Note 66 ch7 | Deck B: bypass effect 3 (hold) | Note 66 ch7, velocity 1 |
| Beat jump: Right PAD 5 | Note 9 ch11 | Deck B: bypass effect 4 (hold) | Note 9 ch11, velocity 1 |
| Beat jump: Right PAD 6 | Note 28 ch11 | Deck B: hue back to default | none |
| Beat jump: Right PAD 7 | Note 47 ch11 | Deck B: tile copies across back to default | none |
| Beat jump: Right PAD 8 | Note 66 ch11 | Deck B: tile copies down back to default | none |

### Left Gate cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Gate cue: Left PAD 1 | Note 11 ch6 | Deck A: recall effect chain 5 | Note 11 ch6, velocity 37 |
| Gate cue: Left PAD 2 | Note 30 ch6 | Deck A: recall effect chain 6 | Note 30 ch6, velocity 37 |
| Gate cue: Left PAD 3 | Note 49 ch6 | Deck A: recall effect chain 7 | Note 49 ch6, velocity 37 |
| Gate cue: Left PAD 4 | Note 68 ch6 | Deck A: recall effect chain 8 | Note 68 ch6, velocity 37 |
| Gate cue: Left PAD 5 | Note 11 ch10 | Go to the other deck (hold) | Note 11 ch10, velocity 29 |
| Gate cue: Left PAD 6 | Note 30 ch10 | Audio triggers the transition on / off | Note 30 ch10, velocity 29 |
| Gate cue: Left PAD 7 | Note 49 ch10 | Autopilot on / off | Note 49 ch10, velocity 29 |
| Gate cue: Left PAD 8 | Note 68 ch10 | TRIGGER: presets wait for TAKE on / off | Note 68 ch10, velocity 29 |

### Right Gate cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Gate cue: Right PAD 1 | Note 11 ch7 | Deck B: recall effect chain 5 | Note 11 ch7, velocity 1 |
| Gate cue: Right PAD 2 | Note 30 ch7 | Deck B: recall effect chain 6 | Note 30 ch7, velocity 1 |
| Gate cue: Right PAD 3 | Note 49 ch7 | Deck B: recall effect chain 7 | Note 49 ch7, velocity 1 |
| Gate cue: Right PAD 4 | Note 68 ch7 | Deck B: recall effect chain 8 | Note 68 ch7, velocity 1 |
| Gate cue: Right PAD 5 | Note 11 ch11 | Tempo back to automatic | Note 11 ch11, velocity 29 |
| Gate cue: Right PAD 6 | Note 30 ch11 | Strobe on / off | Note 30 ch11, velocity 53 |
| Gate cue: Right PAD 7 | Note 49 ch11 | Blackout on the beat on / off | Note 49 ch11, velocity 53 |
| Gate cue: Right PAD 8 | Note 68 ch11 | Auto-cut mode: cut | Note 68 ch11, velocity 29 |

### Left Beat loop 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop 2: Left PAD 1 | Note 13 ch6 | Recall snapshot 1 | Note 13 ch6, velocity 29 |
| Beat loop 2: Left PAD 2 | Note 32 ch6 | Recall snapshot 2 | Note 32 ch6, velocity 29 |
| Beat loop 2: Left PAD 3 | Note 51 ch6 | Recall snapshot 3 | Note 51 ch6, velocity 29 |
| Beat loop 2: Left PAD 4 | Note 70 ch6 | Recall snapshot 4 | Note 70 ch6, velocity 29 |
| Beat loop 2: Left PAD 5 | Note 13 ch10 | Recall snapshot 5 | Note 13 ch10, velocity 29 |
| Beat loop 2: Left PAD 6 | Note 32 ch10 | Recall snapshot 6 | Note 32 ch10, velocity 29 |
| Beat loop 2: Left PAD 7 | Note 51 ch10 | Recall snapshot 7 | Note 51 ch10, velocity 29 |
| Beat loop 2: Left PAD 8 | Note 70 ch10 | Recall snapshot 8 | Note 70 ch10, velocity 29 |

### Right Beat loop 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat loop 2: Right PAD 1 | Note 13 ch7 | Auto-cut mode: fade | Note 13 ch7, velocity 29 |
| Beat loop 2: Right PAD 2 | Note 32 ch7 | Auto-cut mode: alternate | Note 32 ch7, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left BEAT JUMP ◀ | Note 25 ch1 | CUT + TAKE: 1 cut, starting on deck A | Note 25 ch1, velocity 127 |
| SHIFT + Left BEAT JUMP ▶ | Note 23 ch1 | CUT + TAKE: 2 cuts, starting on deck A | Note 23 ch1, velocity 127 |
| SHIFT + Left SLIP REVERSE | Note 82 ch1 | CUT + TAKE: 3 cuts, starting on deck A | Note 82 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right BEAT JUMP ▶ | Note 23 ch2 | CUT + TAKE: 2 cuts, starting on deck B | Note 23 ch2, velocity 127 |
| SHIFT + Right BEAT JUMP ◀ | Note 25 ch2 | CUT + TAKE: 1 cut, starting on deck B | Note 25 ch2, velocity 127 |
| SHIFT + Right SLIP REVERSE | Note 82 ch2 | CUT + TAKE: 3 cuts, starting on deck B | Note 82 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
