# Pioneer DJ DDJ-REV5 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 153 mappings, plus 16 preset launching pads. 128 controls echo. Not yet tried on a real Pioneer DJ DDJ-REV5.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-REV5.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BASS (PAD 3).

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left BROWSE, press | Note 65 ch7 | Deck A: random colours | Note 65 ch7, velocity 127 |
| Left BROWSE | CC 64 ch7 | Scroll the preset list | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left FILTER | CC 23 ch7 | Deck A: effect 1 mix | none |
| Left TRIM | CC 4 ch1 | Deck A: effect 2 mix | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| CHANNEL FADER (1) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 24 ch7 | Deck B: effect 1 mix | none |
| Right TRIM | CC 4 ch2 | Deck B: effect 2 mix | none |
| CHANNEL FADER (2) | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BEAT ◀ | Note 6 ch5 | Auto-cut half as often | Note 6 ch5, velocity 127 |
| BEAT ▶ | Note 7 ch5 | Auto-cut twice as often | Note 7 ch5, velocity 127 |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left KEY LOCK | Note 9 ch1 | Deck A: link the speeds of both decks on / off | Note 9 ch1, velocity 127 |
| Left SYNC | Note 10 ch1 | Deck A: random preset | Note 10 ch1, velocity 127 |
| Left LOAD | Note 70 ch7 | Deck A: effect 1 on / off | Note 70 ch7, velocity 127 |
| Left AUTO LOOP | Note 4 ch1 | Deck A: speed follows the tempo on / off | Note 4 ch1, velocity 127 |
| Left 1/2X | Note 1 ch1 | Deck A: half speed on / off | Note 1 ch1, velocity 127 |
| Left 2X | Note 3 ch1 | Deck A: double speed on / off | Note 3 ch1, velocity 127 |
| Left SLIP | Note 40 ch1 | Deck A: play the animation backwards (hold) | Note 40 ch1, velocity 127 |
| Left CENSOR | Note 41 ch1 | Deck A: play the frames backwards (hold) | Note 41 ch1, velocity 127 |
| Left KEY − | Note 42 ch1 | Deck A: tile FX on / off | Note 42 ch1, velocity 127 |
| Left KEY + | Note 43 ch1 | Deck A: mirror horizontal on / off | Note 43 ch1, velocity 127 |
| Left VOCAL (PAD 1) | Note 120 ch8 | Deck A: effect 2 on / off | Note 120 ch8, velocity 127 |
| Left MELODY (PAD 2) | Note 121 ch8 | Deck A: effect 3 on / off | Note 121 ch8, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left DRUMS (PAD 4) | Note 123 ch8 | Deck A: effect 4 on / off | Note 123 ch8, velocity 127 |
| Left FX SELECT 1 | Note 112 ch5 | Deck A: hard cuts, no blend between presets on / off | Note 112 ch5, velocity 127 |
| Left FX SELECT 2 | Note 113 ch5 | Deck A: 3D FX on / off | Note 113 ch5, velocity 127 |
| Left FX SELECT 3 | Note 114 ch5 | Deck A: edge detect on / off | Note 114 ch5, velocity 127 |
| Left PARAMETER 1 ◀ | Note 96 ch1 | Deck A: recall effect chain 1 | Note 96 ch1, velocity 127 |
| Left PARAMETER 1 ▶ | Note 112 ch1 | Deck A: recall effect chain 2 | Note 112 ch1, velocity 127 |
| Left CUE CH1 | Note 7 ch1 | Cut to deck A | Note 7 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right KEY LOCK | Note 9 ch2 | Deck B: link the speeds of both decks on / off | Note 9 ch2, velocity 127 |
| Right SYNC | Note 10 ch2 | Deck B: random preset | Note 10 ch2, velocity 127 |
| Right LOAD | Note 71 ch7 | Deck B: effect 1 on / off | Note 71 ch7, velocity 127 |
| Right AUTO LOOP | Note 4 ch2 | Deck B: speed follows the tempo on / off | Note 4 ch2, velocity 127 |
| Right 1/2X | Note 1 ch2 | Deck B: half speed on / off | Note 1 ch2, velocity 127 |
| Right 2X | Note 3 ch2 | Deck B: double speed on / off | Note 3 ch2, velocity 127 |
| Right SLIP | Note 40 ch2 | Deck B: play the animation backwards (hold) | Note 40 ch2, velocity 127 |
| Right CENSOR | Note 41 ch2 | Deck B: play the frames backwards (hold) | Note 41 ch2, velocity 127 |
| Right KEY − | Note 42 ch2 | Deck B: tile FX on / off | Note 42 ch2, velocity 127 |
| Right KEY + | Note 43 ch2 | Deck B: mirror horizontal on / off | Note 43 ch2, velocity 127 |
| Right FX SELECT 1 | Note 112 ch6 | Deck B: hard cuts, no blend between presets on / off | Note 112 ch6, velocity 127 |
| Right FX SELECT 2 | Note 113 ch6 | Deck B: 3D FX on / off | Note 113 ch6, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX SELECT 3 | Note 114 ch6 | Deck B: edge detect on / off | Note 114 ch6, velocity 127 |
| Right VOCAL (PAD 1) | Note 120 ch10 | Deck B: effect 2 on / off | Note 120 ch10, velocity 127 |
| Right MELODY (PAD 2) | Note 121 ch10 | Deck B: effect 3 on / off | Note 121 ch10, velocity 127 |
| Right DRUMS (PAD 4) | Note 123 ch10 | Deck B: effect 4 on / off | Note 123 ch10, velocity 127 |
| Right PARAMETER 1 ◀ | Note 96 ch2 | Deck B: recall effect chain 1 | Note 96 ch2, velocity 127 |
| Right PARAMETER 1 ▶ | Note 112 ch2 | Deck B: recall effect chain 2 | Note 112 ch2, velocity 127 |
| Right CUE CH2 | Note 7 ch2 | Cut to deck B | Note 7 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Left PAD 1 | Note 8 ch8 | Deck A: flip horizontal on / off | Note 8 ch8, velocity 37 |
| Slicer: Left PAD 2 | Note 9 ch8 | Deck A: jump to a random frame | Note 9 ch8, velocity 37 |
| Slicer: Left PAD 3 | Note 10 ch8 | Deck A: luma key on / off | Note 10 ch8, velocity 37 |
| Slicer: Left PAD 4 | Note 11 ch8 | Deck A: random presets, by itself | Note 11 ch8, velocity 37 |
| Slicer: Left PAD 5 | Note 12 ch8 | Deck A: next preset, by itself | Note 12 ch8, velocity 37 |
| Slicer: Left PAD 6 | Note 13 ch8 | Deck A: previous preset, by itself | Note 13 ch8, velocity 37 |
| Slicer: Left PAD 7 | Note 14 ch8 | Deck A: recall effect chain 3 | Note 14 ch8, velocity 37 |
| Slicer: Left PAD 8 | Note 15 ch8 | Deck A: recall effect chain 4 | Note 15 ch8, velocity 37 |

### Right Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Right PAD 1 | Note 8 ch10 | Deck B: flip horizontal on / off | Note 8 ch10, velocity 1 |
| Slicer: Right PAD 2 | Note 9 ch10 | Deck B: jump to a random frame | Note 9 ch10, velocity 1 |
| Slicer: Right PAD 3 | Note 10 ch10 | Deck B: luma key on / off | Note 10 ch10, velocity 1 |
| Slicer: Right PAD 4 | Note 11 ch10 | Deck B: random presets, by itself | Note 11 ch10, velocity 1 |
| Slicer: Right PAD 5 | Note 12 ch10 | Deck B: next preset, by itself | Note 12 ch10, velocity 1 |
| Slicer: Right PAD 6 | Note 13 ch10 | Deck B: previous preset, by itself | Note 13 ch10, velocity 1 |
| Slicer: Right PAD 7 | Note 14 ch10 | Deck B: recall effect chain 3 | Note 14 ch10, velocity 1 |
| Slicer: Right PAD 8 | Note 15 ch10 | Deck B: recall effect chain 4 | Note 15 ch10, velocity 1 |

### Left Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Left PAD 1 | Note 24 ch8 | Strobe (hold) | Note 24 ch8, velocity 53 |
| Freeze: Left PAD 2 | Note 25 ch8 | One flash | Note 25 ch8, velocity 53 |
| Freeze: Left PAD 3 | Note 26 ch8 | Blackout (hold) | Note 26 ch8, velocity 53 |
| Freeze: Left PAD 4 | Note 27 ch8 | One blackout | Note 27 ch8, velocity 53 |
| Freeze: Left PAD 5 | Note 28 ch8 | Invert the picture (hold) | Note 28 ch8, velocity 53 |
| Freeze: Left PAD 6 | Note 29 ch8 | Tap the tempo | Note 29 ch8, velocity 29 |
| Freeze: Left PAD 7 | Note 30 ch8 | Random colours on both decks | Note 30 ch8, velocity 29 |
| Freeze: Left PAD 8 | Note 31 ch8 | Auto-cut on / off | Note 31 ch8, velocity 29 |

### Right Freeze pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Freeze: Right PAD 1 | Note 24 ch10 | Cut to the other deck | Note 24 ch10, velocity 29 |
| Freeze: Right PAD 2 | Note 25 ch10 | Fade to the other deck | Note 25 ch10, velocity 29 |
| Freeze: Right PAD 3 | Note 26 ch10 | Crossfader to the middle | Note 26 ch10, velocity 29 |
| Freeze: Right PAD 4 | Note 27 ch10 | TAKE the waiting preset | Note 27 ch10, velocity 29 |
| Freeze: Right PAD 5 | Note 28 ch10 | Previous blend mode | Note 28 ch10, velocity 29 |
| Freeze: Right PAD 6 | Note 29 ch10 | Next blend mode | Note 29 ch10, velocity 29 |
| Freeze: Right PAD 7 | Note 30 ch10 | Previous page of presets | Note 30 ch10, velocity 29 |
| Freeze: Right PAD 8 | Note 31 ch10 | Next page of presets | Note 31 ch10, velocity 29 |

### Left Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Left PAD 1 | Note 16 ch8 | Deck A: mirror vertical on / off | Note 16 ch8, velocity 37 |
| Pad FX 1: Left PAD 2 | Note 17 ch8 | Deck A: flip vertical on / off | Note 17 ch8, velocity 37 |
| Pad FX 1: Left PAD 3 | Note 18 ch8 | Deck A: all effects off | Note 18 ch8, velocity 37 |
| Pad FX 1: Left PAD 4 | Note 19 ch8 | Deck A: playlist on / off | Note 19 ch8, velocity 37 |
| Pad FX 1: Left PAD 5 | Note 20 ch8 | Deck A: chroma key on / off | Note 20 ch8, velocity 37 |
| Pad FX 1: Left PAD 6 | Note 21 ch8 | Deck A: hard cuts for the AUTO row on / off | Note 21 ch8, velocity 37 |
| Pad FX 1: Left PAD 7 | Note 22 ch8 | Deck A: bypass effect 1 (hold) | Note 22 ch8, velocity 37 |
| Pad FX 1: Left PAD 8 | Note 23 ch8 | Deck A: bypass effect 2 (hold) | Note 23 ch8, velocity 37 |

### Right Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Right PAD 1 | Note 16 ch10 | Deck B: mirror vertical on / off | Note 16 ch10, velocity 1 |
| Pad FX 1: Right PAD 2 | Note 17 ch10 | Deck B: flip vertical on / off | Note 17 ch10, velocity 1 |
| Pad FX 1: Right PAD 3 | Note 18 ch10 | Deck B: all effects off | Note 18 ch10, velocity 1 |
| Pad FX 1: Right PAD 4 | Note 19 ch10 | Deck B: playlist on / off | Note 19 ch10, velocity 1 |
| Pad FX 1: Right PAD 5 | Note 20 ch10 | Deck B: chroma key on / off | Note 20 ch10, velocity 1 |
| Pad FX 1: Right PAD 6 | Note 21 ch10 | Deck B: hard cuts for the AUTO row on / off | Note 21 ch10, velocity 1 |
| Pad FX 1: Right PAD 7 | Note 22 ch10 | Deck B: bypass effect 1 (hold) | Note 22 ch10, velocity 1 |
| Pad FX 1: Right PAD 8 | Note 23 ch10 | Deck B: bypass effect 2 (hold) | Note 23 ch10, velocity 1 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 32 ch8 | Deck A: bypass effect 3 (hold) | Note 32 ch8, velocity 37 |
| Beat jump: Left PAD 2 | Note 33 ch8 | Deck A: bypass effect 4 (hold) | Note 33 ch8, velocity 37 |
| Beat jump: Left PAD 3 | Note 34 ch8 | Deck A: preset speed back to default | none |
| Beat jump: Left PAD 4 | Note 35 ch8 | Deck A: hue back to default | none |
| Beat jump: Left PAD 5 | Note 36 ch8 | Deck A: recall effect chain 5 | Note 36 ch8, velocity 37 |
| Beat jump: Left PAD 6 | Note 37 ch8 | Deck A: recall effect chain 6 | Note 37 ch8, velocity 37 |
| Beat jump: Left PAD 7 | Note 38 ch8 | Deck A: recall effect chain 7 | Note 38 ch8, velocity 37 |
| Beat jump: Left PAD 8 | Note 39 ch8 | Deck A: recall effect chain 8 | Note 39 ch8, velocity 37 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 32 ch10 | Deck B: bypass effect 3 (hold) | Note 32 ch10, velocity 1 |
| Beat jump: Right PAD 2 | Note 33 ch10 | Deck B: bypass effect 4 (hold) | Note 33 ch10, velocity 1 |
| Beat jump: Right PAD 3 | Note 34 ch10 | Deck B: preset speed back to default | none |
| Beat jump: Right PAD 4 | Note 35 ch10 | Deck B: hue back to default | none |
| Beat jump: Right PAD 5 | Note 36 ch10 | Deck B: recall effect chain 5 | Note 36 ch10, velocity 1 |
| Beat jump: Right PAD 6 | Note 37 ch10 | Deck B: recall effect chain 6 | Note 37 ch10, velocity 1 |
| Beat jump: Right PAD 7 | Note 38 ch10 | Deck B: recall effect chain 7 | Note 38 ch10, velocity 1 |
| Beat jump: Right PAD 8 | Note 39 ch10 | Deck B: recall effect chain 8 | Note 39 ch10, velocity 1 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Recall snapshot 1 | Note 48 ch8, velocity 29 |
| Sampler: Left PAD 2 | Note 49 ch8 | Recall snapshot 2 | Note 49 ch8, velocity 29 |
| Sampler: Left PAD 3 | Note 50 ch8 | Recall snapshot 3 | Note 50 ch8, velocity 29 |
| Sampler: Left PAD 4 | Note 51 ch8 | Recall snapshot 4 | Note 51 ch8, velocity 29 |
| Sampler: Left PAD 5 | Note 52 ch8 | Recall snapshot 5 | Note 52 ch8, velocity 29 |
| Sampler: Left PAD 6 | Note 53 ch8 | Recall snapshot 6 | Note 53 ch8, velocity 29 |
| Sampler: Left PAD 7 | Note 54 ch8 | Recall snapshot 7 | Note 54 ch8, velocity 29 |
| Sampler: Left PAD 8 | Note 55 ch8 | Recall snapshot 8 | Note 55 ch8, velocity 29 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Auto-cut mode: cut | Note 48 ch10, velocity 29 |
| Sampler: Right PAD 2 | Note 49 ch10 | Auto-cut mode: fade | Note 49 ch10, velocity 29 |
| Sampler: Right PAD 3 | Note 50 ch10 | Auto-cut mode: alternate | Note 50 ch10, velocity 29 |
| Sampler: Right PAD 4 | Note 51 ch10 | Audio triggers the transition on / off | Note 51 ch10, velocity 29 |
| Sampler: Right PAD 5 | Note 52 ch10 | Autopilot on / off | Note 52 ch10, velocity 29 |
| Sampler: Right PAD 6 | Note 53 ch10 | TRIGGER: presets wait for TAKE on / off | Note 53 ch10, velocity 29 |
| Sampler: Right PAD 7 | Note 54 ch10 | Tempo back to automatic | Note 54 ch10, velocity 29 |
| Sampler: Right PAD 8 | Note 55 ch10 | Go to the other deck (hold) | Note 55 ch10, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left CUE | Note 28 ch1 | Deck A: tile copies across back to default | none |
| SHIFT + Left PLAY/PAUSE | Note 27 ch1 | Deck A: tile copies down back to default | none |
| SHIFT + Left AUTO LOOP | Note 20 ch1 | CUT + TAKE: 1 cut, starting on deck A | Note 20 ch1, velocity 127 |
| SHIFT + Left 1/2X | Note 16 ch1 | CUT + TAKE: 2 cuts, starting on deck A | Note 16 ch1, velocity 127 |
| SHIFT + Left 2X | Note 18 ch1 | CUT + TAKE: 3 cuts, starting on deck A | Note 18 ch1, velocity 127 |
| SHIFT + Left CENSOR | Note 57 ch1 | CUT + TAKE: 4 cuts, starting on deck A | Note 57 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right CUE | Note 28 ch2 | Deck B: tile copies across back to default | none |
| SHIFT + Right PLAY/PAUSE | Note 27 ch2 | Deck B: tile copies down back to default | none |
| SHIFT + Right AUTO LOOP | Note 20 ch2 | CUT + TAKE: 1 cut, starting on deck B | Note 20 ch2, velocity 127 |
| SHIFT + Right 1/2X | Note 16 ch2 | CUT + TAKE: 2 cuts, starting on deck B | Note 16 ch2, velocity 127 |
| SHIFT + Right 2X | Note 18 ch2 | CUT + TAKE: 3 cuts, starting on deck B | Note 18 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
