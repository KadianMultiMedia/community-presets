# Pioneer DJ DDJ-800 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 159 mappings, plus 16 preset launching pads. 134 controls echo. Not yet tried on a real Pioneer DJ DDJ-800.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-800.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TRIM | CC 4 ch1 | Deck A: effect 2 mix | none |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left COLOR FX | CC 23 ch7 | Deck A: effect 1 mix | none |
| CHANNEL FADER 1 | CC 19 ch1 | Deck A: opacity | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TRIM | CC 4 ch2 | Deck B: effect 2 mix | none |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right COLOR FX | CC 24 ch7 | Deck B: effect 1 mix | none |
| CHANNEL FADER 2 | CC 19 ch2 | Deck B: opacity | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| MASTER CUE | Note 99 ch7 | Crossfader to the middle | Note 99 ch7, velocity 127 |
| COLOR FX | Note 0 ch7 | Cut to the other deck | Note 0 ch7, velocity 127 |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| BEAT FX ON/OFF | Note 71 ch5 | Strobe (hold) | Note 71 ch5, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left IN | Note 16 ch1 | Deck A: half speed on / off | Note 16 ch1, velocity 127 |
| Left OUT | Note 17 ch1 | Deck A: double speed on / off | Note 17 ch1, velocity 127 |
| Left LOAD ◀ | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left 4 BEAT/EXIT | Note 77 ch1 | Deck A: speed follows the tempo on / off | Note 77 ch1, velocity 127 |
| Left CUE/LOOP CALL ◀ | Note 81 ch1 | Deck A: recall effect chain 3 | Note 81 ch1, velocity 127 |
| Left CUE/LOOP CALL ▶ | Note 83 ch1 | Deck A: recall effect chain 4 | Note 83 ch1, velocity 127 |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left SEARCH ◀ | Note 94 ch1 | Deck A: previous preset, by itself | Note 94 ch1, velocity 127 |
| Left TEMPO RANGE | Note 96 ch1 | Deck A: preset speed back to default | none |
| Left SEARCH ▶ | Note 95 ch1 | Deck A: next preset, by itself | Note 95 ch1, velocity 127 |
| Left KEY SYNC | Note 101 ch1 | Deck A: effect 1 on / off | Note 101 ch1, velocity 127 |
| Left MEMORY | Note 61 ch1 | Deck A: effect 2 on / off | Note 61 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left MASTER TEMPO | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left DELETE | Note 62 ch1 | Deck A: effect 3 on / off | Note 62 ch1, velocity 127 |
| Left QUANTIZE | Note 53 ch1 | Deck A: luma key on / off | Note 53 ch1, velocity 127 |
| Left SLIP | Note 64 ch1 | Deck A: play the animation backwards (hold) | Note 64 ch1, velocity 127 |
| Left SLIP REVERSE | Note 21 ch1 | Deck A: play the frames backwards (hold) | Note 21 ch1, velocity 127 |
| Left CUE 1 | Note 84 ch1 | Cut to deck A | Note 84 ch1, velocity 127 |
| Left BEAT ◀ | Note 74 ch5 | Deck A: effect 4 on / off | Note 74 ch5, velocity 127 |
| Left PAGE ◀ | Note 36 ch1 | Deck A: tile FX on / off | Note 36 ch1, velocity 127 |
| Left PAGE ▶ | Note 44 ch1 | Deck A: mirror horizontal on / off | Note 44 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD ▶ | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right IN | Note 16 ch2 | Deck B: half speed on / off | Note 16 ch2, velocity 127 |
| Right OUT | Note 17 ch2 | Deck B: double speed on / off | Note 17 ch2, velocity 127 |
| Right 4 BEAT/EXIT | Note 77 ch2 | Deck B: speed follows the tempo on / off | Note 77 ch2, velocity 127 |
| Right CUE/LOOP CALL ◀ | Note 81 ch2 | Deck B: recall effect chain 3 | Note 81 ch2, velocity 127 |
| Right CUE/LOOP CALL ▶ | Note 83 ch2 | Deck B: recall effect chain 4 | Note 83 ch2, velocity 127 |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right SEARCH ◀ | Note 94 ch2 | Deck B: previous preset, by itself | Note 94 ch2, velocity 127 |
| Right TEMPO RANGE | Note 96 ch2 | Deck B: preset speed back to default | none |
| Right SEARCH ▶ | Note 95 ch2 | Deck B: next preset, by itself | Note 95 ch2, velocity 127 |
| Right KEY SYNC | Note 101 ch2 | Deck B: effect 1 on / off | Note 101 ch2, velocity 127 |
| Right MEMORY | Note 61 ch2 | Deck B: effect 2 on / off | Note 61 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right MASTER TEMPO | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right DELETE | Note 62 ch2 | Deck B: effect 3 on / off | Note 62 ch2, velocity 127 |
| Right QUANTIZE | Note 53 ch2 | Deck B: luma key on / off | Note 53 ch2, velocity 127 |
| Right SLIP | Note 64 ch2 | Deck B: play the animation backwards (hold) | Note 64 ch2, velocity 127 |
| Right SLIP REVERSE | Note 21 ch2 | Deck B: play the frames backwards (hold) | Note 21 ch2, velocity 127 |
| Right CUE 2 | Note 84 ch2 | Cut to deck B | Note 84 ch2, velocity 127 |
| Right BEAT ▶ | Note 75 ch5 | Deck B: effect 4 on / off | Note 75 ch5, velocity 127 |
| Right PAGE ◀ | Note 36 ch2 | Deck B: tile FX on / off | Note 36 ch2, velocity 127 |
| Right PAGE ▶ | Note 44 ch2 | Deck B: mirror horizontal on / off | Note 44 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Hot cue page 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue page 2: Left PAD 1 | Note 8 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 8 ch8, velocity 37 |
| Hot cue page 2: Left PAD 2 | Note 9 ch8 | Deck A: 3D FX on / off | Note 9 ch8, velocity 37 |
| Hot cue page 2: Left PAD 3 | Note 10 ch8 | Deck A: edge detect on / off | Note 10 ch8, velocity 37 |
| Hot cue page 2: Left PAD 4 | Note 11 ch8 | Deck A: flip horizontal on / off | Note 11 ch8, velocity 37 |
| Hot cue page 2: Left PAD 5 | Note 12 ch8 | Deck A: jump to a random frame | Note 12 ch8, velocity 37 |
| Hot cue page 2: Left PAD 6 | Note 13 ch8 | Deck A: random presets, by itself | Note 13 ch8, velocity 37 |
| Hot cue page 2: Left PAD 7 | Note 14 ch8 | Deck A: recall effect chain 1 | Note 14 ch8, velocity 37 |
| Hot cue page 2: Left PAD 8 | Note 15 ch8 | Deck A: recall effect chain 2 | Note 15 ch8, velocity 37 |

### Right Hot cue page 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue page 2: Right PAD 1 | Note 8 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 8 ch10, velocity 1 |
| Hot cue page 2: Right PAD 2 | Note 9 ch10 | Deck B: 3D FX on / off | Note 9 ch10, velocity 1 |
| Hot cue page 2: Right PAD 3 | Note 10 ch10 | Deck B: edge detect on / off | Note 10 ch10, velocity 1 |
| Hot cue page 2: Right PAD 4 | Note 11 ch10 | Deck B: flip horizontal on / off | Note 11 ch10, velocity 1 |
| Hot cue page 2: Right PAD 5 | Note 12 ch10 | Deck B: jump to a random frame | Note 12 ch10, velocity 1 |
| Hot cue page 2: Right PAD 6 | Note 13 ch10 | Deck B: random presets, by itself | Note 13 ch10, velocity 1 |
| Hot cue page 2: Right PAD 7 | Note 14 ch10 | Deck B: recall effect chain 1 | Note 14 ch10, velocity 1 |
| Hot cue page 2: Right PAD 8 | Note 15 ch10 | Deck B: recall effect chain 2 | Note 15 ch10, velocity 1 |

### Left Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Left PAD 1 | Note 16 ch8 | Deck A: mirror vertical on / off | Note 16 ch8, velocity 37 |
| Pad FX 1: Left PAD 2 | Note 17 ch8 | One flash | Note 17 ch8, velocity 53 |
| Pad FX 1: Left PAD 3 | Note 18 ch8 | Blackout (hold) | Note 18 ch8, velocity 53 |
| Pad FX 1: Left PAD 4 | Note 19 ch8 | One blackout | Note 19 ch8, velocity 53 |
| Pad FX 1: Left PAD 5 | Note 20 ch8 | Invert the picture (hold) | Note 20 ch8, velocity 53 |
| Pad FX 1: Left PAD 6 | Note 21 ch8 | Tap the tempo | Note 21 ch8, velocity 29 |
| Pad FX 1: Left PAD 7 | Note 22 ch8 | Random colours on both decks | Note 22 ch8, velocity 29 |
| Pad FX 1: Left PAD 8 | Note 23 ch8 | Auto-cut on / off | Note 23 ch8, velocity 29 |

### Right Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Right PAD 1 | Note 16 ch10 | Deck B: mirror vertical on / off | Note 16 ch10, velocity 1 |
| Pad FX 1: Right PAD 2 | Note 17 ch10 | Fade to the other deck | Note 17 ch10, velocity 29 |
| Pad FX 1: Right PAD 3 | Note 18 ch10 | Go to the other deck (hold) | Note 18 ch10, velocity 29 |
| Pad FX 1: Right PAD 4 | Note 19 ch10 | TAKE the waiting preset | Note 19 ch10, velocity 29 |
| Pad FX 1: Right PAD 5 | Note 20 ch10 | Previous blend mode | Note 20 ch10, velocity 29 |
| Pad FX 1: Right PAD 6 | Note 21 ch10 | Next blend mode | Note 21 ch10, velocity 29 |
| Pad FX 1: Right PAD 7 | Note 22 ch10 | Auto-cut half as often | Note 22 ch10, velocity 29 |
| Pad FX 1: Right PAD 8 | Note 23 ch10 | Auto-cut twice as often | Note 23 ch10, velocity 29 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 32 ch8 | Deck A: flip vertical on / off | Note 32 ch8, velocity 37 |
| Beat jump: Left PAD 2 | Note 33 ch8 | Deck A: all effects off | Note 33 ch8, velocity 37 |
| Beat jump: Left PAD 3 | Note 34 ch8 | Deck A: playlist on / off | Note 34 ch8, velocity 37 |
| Beat jump: Left PAD 4 | Note 35 ch8 | Deck A: chroma key on / off | Note 35 ch8, velocity 37 |
| Beat jump: Left PAD 5 | Note 36 ch8 | Deck A: hard cuts for the AUTO row on / off | Note 36 ch8, velocity 37 |
| Beat jump: Left PAD 6 | Note 37 ch8 | Deck A: bypass effect 1 (hold) | Note 37 ch8, velocity 37 |
| Beat jump: Left PAD 7 | Note 38 ch8 | Deck A: bypass effect 2 (hold) | Note 38 ch8, velocity 37 |
| Beat jump: Left PAD 8 | Note 39 ch8 | Deck A: bypass effect 3 (hold) | Note 39 ch8, velocity 37 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 32 ch10 | Deck B: flip vertical on / off | Note 32 ch10, velocity 1 |
| Beat jump: Right PAD 2 | Note 33 ch10 | Deck B: all effects off | Note 33 ch10, velocity 1 |
| Beat jump: Right PAD 3 | Note 34 ch10 | Deck B: playlist on / off | Note 34 ch10, velocity 1 |
| Beat jump: Right PAD 4 | Note 35 ch10 | Deck B: chroma key on / off | Note 35 ch10, velocity 1 |
| Beat jump: Right PAD 5 | Note 36 ch10 | Deck B: hard cuts for the AUTO row on / off | Note 36 ch10, velocity 1 |
| Beat jump: Right PAD 6 | Note 37 ch10 | Deck B: bypass effect 1 (hold) | Note 37 ch10, velocity 1 |
| Beat jump: Right PAD 7 | Note 38 ch10 | Deck B: bypass effect 2 (hold) | Note 38 ch10, velocity 1 |
| Beat jump: Right PAD 8 | Note 39 ch10 | Deck B: bypass effect 3 (hold) | Note 39 ch10, velocity 1 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: bypass effect 4 (hold) | Note 48 ch8, velocity 37 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: hue back to default | none |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: tile copies across back to default | none |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: tile copies down back to default | none |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: recall effect chain 5 | Note 52 ch8, velocity 37 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: recall effect chain 6 | Note 53 ch8, velocity 37 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: recall effect chain 7 | Note 54 ch8, velocity 37 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: recall effect chain 8 | Note 55 ch8, velocity 37 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: bypass effect 4 (hold) | Note 48 ch10, velocity 1 |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: hue back to default | none |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: tile copies across back to default | none |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: tile copies down back to default | none |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: recall effect chain 5 | Note 52 ch10, velocity 1 |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: recall effect chain 6 | Note 53 ch10, velocity 1 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: recall effect chain 7 | Note 54 ch10, velocity 1 |
| Sampler: Right PAD 8 | Note 55 ch10 | Deck B: recall effect chain 8 | Note 55 ch10, velocity 1 |

### Left Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Left PAD 1 | Note 64 ch8 | Recall snapshot 1 | Note 64 ch8, velocity 29 |
| Keyboard: Left PAD 2 | Note 65 ch8 | Recall snapshot 2 | Note 65 ch8, velocity 29 |
| Keyboard: Left PAD 3 | Note 66 ch8 | Recall snapshot 3 | Note 66 ch8, velocity 29 |
| Keyboard: Left PAD 4 | Note 67 ch8 | Recall snapshot 4 | Note 67 ch8, velocity 29 |
| Keyboard: Left PAD 5 | Note 68 ch8 | Recall snapshot 5 | Note 68 ch8, velocity 29 |
| Keyboard: Left PAD 6 | Note 69 ch8 | Recall snapshot 6 | Note 69 ch8, velocity 29 |
| Keyboard: Left PAD 7 | Note 70 ch8 | Recall snapshot 7 | Note 70 ch8, velocity 29 |
| Keyboard: Left PAD 8 | Note 71 ch8 | Recall snapshot 8 | Note 71 ch8, velocity 29 |

### Right Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Right PAD 1 | Note 64 ch10 | Auto-cut mode: cut | Note 64 ch10, velocity 29 |
| Keyboard: Right PAD 2 | Note 65 ch10 | Auto-cut mode: fade | Note 65 ch10, velocity 29 |
| Keyboard: Right PAD 3 | Note 66 ch10 | Auto-cut mode: alternate | Note 66 ch10, velocity 29 |
| Keyboard: Right PAD 4 | Note 67 ch10 | Audio triggers the transition on / off | Note 67 ch10, velocity 29 |
| Keyboard: Right PAD 5 | Note 68 ch10 | Autopilot on / off | Note 68 ch10, velocity 29 |
| Keyboard: Right PAD 6 | Note 69 ch10 | TRIGGER: presets wait for TAKE on / off | Note 69 ch10, velocity 29 |
| Keyboard: Right PAD 7 | Note 70 ch10 | Tempo back to automatic | Note 70 ch10, velocity 29 |
| Keyboard: Right PAD 8 | Note 71 ch10 | Previous page of presets | Note 71 ch10, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD ◀ | Note 93 ch7 | Deck A: empty the deck | Note 93 ch7, velocity 127 |
| SHIFT + Left KEY SYNC | Note 100 ch1 | CUT + TAKE: 1 cut, starting on deck A | Note 100 ch1, velocity 127 |
| SHIFT + Left CUE 1 | Note 104 ch1 | CUT + TAKE: 2 cuts, starting on deck A | Note 104 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | CUT + TAKE: 3 cuts, starting on deck A | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | CUT + TAKE: 4 cuts, starting on deck A | Note 71 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD ▶ | Note 109 ch7 | Deck B: empty the deck | Note 109 ch7, velocity 127 |
| SHIFT + Right KEY SYNC | Note 100 ch2 | CUT + TAKE: 1 cut, starting on deck B | Note 100 ch2, velocity 127 |
| SHIFT + Right CUE 2 | Note 104 ch2 | CUT + TAKE: 2 cuts, starting on deck B | Note 104 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | CUT + TAKE: 3 cuts, starting on deck B | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | CUT + TAKE: 4 cuts, starting on deck B | Note 71 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + MASTER CUE | Note 98 ch7 | Strobe on / off | Note 98 ch7, velocity 127 |
| SHIFT + COLOR FX | Note 8 ch7 | Blackout on the beat on / off | Note 8 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
