# Pioneer DJ DDJ-RB mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 143 mappings, plus 16 preset launching pads. 123 controls echo. Not yet tried on a real Pioneer DJ DDJ-RB.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-RB.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch9. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL/DEPTH | CC 2 ch5 | Deck A: effect 1 mix | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left TRIM | CC 4 ch1 | Deck A: 3D FX mix | none |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 23 ch7 | Deck A: hue | none |
| CHANNEL FADER 1, press | Note 102 ch1 | Deck A: opacity back to default | none |
| CHANNEL FADER 1 | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL/DEPTH | CC 2 ch6 | Deck B: effect 1 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right TRIM | CC 4 ch2 | Deck B: 3D FX mix | none |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 24 ch7 | Deck B: hue | none |
| CHANNEL FADER 2, press | Note 102 ch2 | Deck B: opacity back to default | none |
| CHANNEL FADER 2 | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| MASTER CUE | Note 91 ch7 | Crossfader to the middle | Note 91 ch7, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD ◀ | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left FX1 ON | Note 71 ch5 | Deck A: effect 1 on / off | Note 71 ch5, velocity 127 |
| Left BEAT ◀ | Note 74 ch5 | Deck A: effect 2 on / off | Note 74 ch5, velocity 127 |
| Left BEAT ▶ | Note 75 ch5 | Deck A: effect 3 on / off | Note 75 ch5, velocity 127 |
| Left CUE 1 | Note 84 ch1 | Cut to deck A | Note 84 ch1, velocity 127 |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left LOOP IN | Note 16 ch1 | Deck A: half speed on / off | Note 16 ch1, velocity 127 |
| Left LOOP OUT | Note 17 ch1 | Deck A: double speed on / off | Note 17 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD ▶ | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right FX2 ON | Note 71 ch6 | Deck B: effect 1 on / off | Note 71 ch6, velocity 127 |
| Right BEAT ◀ | Note 74 ch6 | Deck B: effect 2 on / off | Note 74 ch6, velocity 127 |
| Right BEAT ▶ | Note 75 ch6 | Deck B: effect 3 on / off | Note 75 ch6, velocity 127 |
| Right CUE 2 | Note 84 ch2 | Cut to deck B | Note 84 ch2, velocity 127 |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right LOOP IN | Note 16 ch2 | Deck B: half speed on / off | Note 16 ch2, velocity 127 |
| Right LOOP OUT | Note 17 ch2 | Deck B: double speed on / off | Note 17 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Pad FX1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX1: Left PAD 1 | Note 16 ch8 | Deck A: effect 4 on / off | Note 16 ch8, velocity 127 |
| Pad FX1: Left PAD 2 | Note 17 ch8 | Deck A: tile FX on / off | Note 17 ch8, velocity 127 |
| Pad FX1: Left PAD 3 | Note 18 ch8 | Deck A: mirror horizontal on / off | Note 18 ch8, velocity 127 |
| Pad FX1: Left PAD 4 | Note 19 ch8 | Deck A: play the frames backwards (hold) | Note 19 ch8, velocity 127 |
| Pad FX1: Left PAD 5 | Note 20 ch8 | Deck A: speed follows the tempo on / off | Note 20 ch8, velocity 127 |
| Pad FX1: Left PAD 6 | Note 21 ch8 | Deck A: 3D FX on / off | Note 21 ch8, velocity 127 |
| Pad FX1: Left PAD 7 | Note 22 ch8 | Deck A: edge detect on / off | Note 22 ch8, velocity 127 |
| Pad FX1: Left PAD 8 | Note 23 ch8 | Deck A: luma key on / off | Note 23 ch8, velocity 127 |

### Right Pad FX1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX1: Right PAD 1 | Note 16 ch9 | Deck B: effect 4 on / off | Note 16 ch9, velocity 127 |
| Pad FX1: Right PAD 2 | Note 17 ch9 | Deck B: tile FX on / off | Note 17 ch9, velocity 127 |
| Pad FX1: Right PAD 3 | Note 18 ch9 | Deck B: mirror horizontal on / off | Note 18 ch9, velocity 127 |
| Pad FX1: Right PAD 4 | Note 19 ch9 | Deck B: play the frames backwards (hold) | Note 19 ch9, velocity 127 |
| Pad FX1: Right PAD 5 | Note 20 ch9 | Deck B: speed follows the tempo on / off | Note 20 ch9, velocity 127 |
| Pad FX1: Right PAD 6 | Note 21 ch9 | Deck B: 3D FX on / off | Note 21 ch9, velocity 127 |
| Pad FX1: Right PAD 7 | Note 22 ch9 | Deck B: edge detect on / off | Note 22 ch9, velocity 127 |
| Pad FX1: Right PAD 8 | Note 23 ch9 | Deck B: luma key on / off | Note 23 ch9, velocity 127 |

### Left Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Left PAD 1 | Note 32 ch8 | Strobe (hold) | Note 32 ch8, velocity 127 |
| Slicer: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 127 |
| Slicer: Left PAD 3 | Note 34 ch8 | Blackout (hold) | Note 34 ch8, velocity 127 |
| Slicer: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 127 |
| Slicer: Left PAD 5 | Note 36 ch8 | Invert the picture (hold) | Note 36 ch8, velocity 127 |
| Slicer: Left PAD 6 | Note 37 ch8 | Tap the tempo | Note 37 ch8, velocity 127 |
| Slicer: Left PAD 7 | Note 38 ch8 | Random colours on both decks | Note 38 ch8, velocity 127 |
| Slicer: Left PAD 8 | Note 39 ch8 | Auto-cut on / off | Note 39 ch8, velocity 127 |

### Right Slicer pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Slicer: Right PAD 1 | Note 32 ch9 | Cut to the other deck | Note 32 ch9, velocity 127 |
| Slicer: Right PAD 2 | Note 33 ch9 | Fade to the other deck | Note 33 ch9, velocity 127 |
| Slicer: Right PAD 3 | Note 34 ch9 | Deck B: bypass effect 4 (hold) | Note 34 ch9, velocity 127 |
| Slicer: Right PAD 4 | Note 35 ch9 | TAKE the waiting preset | Note 35 ch9, velocity 127 |
| Slicer: Right PAD 5 | Note 36 ch9 | Previous blend mode | Note 36 ch9, velocity 127 |
| Slicer: Right PAD 6 | Note 37 ch9 | Next blend mode | Note 37 ch9, velocity 127 |
| Slicer: Right PAD 7 | Note 38 ch9 | Auto-cut half as often | Note 38 ch9, velocity 127 |
| Slicer: Right PAD 8 | Note 39 ch9 | Auto-cut twice as often | Note 39 ch9, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: mirror vertical on / off | Note 49 ch8, velocity 127 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: flip horizontal on / off | Note 50 ch8, velocity 127 |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: flip vertical on / off | Note 51 ch8, velocity 127 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: play the animation backwards (hold) | Note 52 ch8, velocity 127 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: jump to a random frame | Note 53 ch8, velocity 127 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: random presets, by itself | Note 54 ch8, velocity 127 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: next preset, by itself | Note 55 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch9 | Deck B: hard cuts, no blend between presets on / off | Note 48 ch9, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch9 | Deck B: mirror vertical on / off | Note 49 ch9, velocity 127 |
| Sampler: Right PAD 3 | Note 50 ch9 | Deck B: flip horizontal on / off | Note 50 ch9, velocity 127 |
| Sampler: Right PAD 4 | Note 51 ch9 | Deck B: flip vertical on / off | Note 51 ch9, velocity 127 |
| Sampler: Right PAD 5 | Note 52 ch9 | Deck B: play the animation backwards (hold) | Note 52 ch9, velocity 127 |
| Sampler: Right PAD 6 | Note 53 ch9 | Deck B: jump to a random frame | Note 53 ch9, velocity 127 |
| Sampler: Right PAD 7 | Note 54 ch9 | Deck B: random presets, by itself | Note 54 ch9, velocity 127 |
| Sampler: Right PAD 8 | Note 55 ch9 | Deck B: next preset, by itself | Note 55 ch9, velocity 127 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 64 ch8 | Deck A: recall effect chain 1 | Note 64 ch8, velocity 127 |
| Beat jump: Left PAD 2 | Note 65 ch8 | Deck A: recall effect chain 2 | Note 65 ch8, velocity 127 |
| Beat jump: Left PAD 3 | Note 66 ch8 | Deck A: recall effect chain 3 | Note 66 ch8, velocity 127 |
| Beat jump: Left PAD 4 | Note 67 ch8 | Deck A: recall effect chain 4 | Note 67 ch8, velocity 127 |
| Beat jump: Left PAD 5 | Note 68 ch8 | Deck A: recall effect chain 5 | Note 68 ch8, velocity 127 |
| Beat jump: Left PAD 6 | Note 69 ch8 | Deck A: recall effect chain 6 | Note 69 ch8, velocity 127 |
| Beat jump: Left PAD 7 | Note 70 ch8 | Deck A: recall effect chain 7 | Note 70 ch8, velocity 127 |
| Beat jump: Left PAD 8 | Note 71 ch8 | Deck A: recall effect chain 8 | Note 71 ch8, velocity 127 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 64 ch9 | Deck B: recall effect chain 1 | Note 64 ch9, velocity 127 |
| Beat jump: Right PAD 2 | Note 65 ch9 | Deck B: recall effect chain 2 | Note 65 ch9, velocity 127 |
| Beat jump: Right PAD 3 | Note 66 ch9 | Deck B: recall effect chain 3 | Note 66 ch9, velocity 127 |
| Beat jump: Right PAD 4 | Note 67 ch9 | Deck B: recall effect chain 4 | Note 67 ch9, velocity 127 |
| Beat jump: Right PAD 5 | Note 68 ch9 | Deck B: recall effect chain 5 | Note 68 ch9, velocity 127 |
| Beat jump: Right PAD 6 | Note 69 ch9 | Deck B: recall effect chain 6 | Note 69 ch9, velocity 127 |
| Beat jump: Right PAD 7 | Note 70 ch9 | Deck B: recall effect chain 7 | Note 70 ch9, velocity 127 |
| Beat jump: Right PAD 8 | Note 71 ch9 | Deck B: recall effect chain 8 | Note 71 ch9, velocity 127 |

### Left Pad FX2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX2: Left PAD 1 | Note 80 ch8 | Recall snapshot 1 | Note 80 ch8, velocity 127 |
| Pad FX2: Left PAD 2 | Note 81 ch8 | Recall snapshot 2 | Note 81 ch8, velocity 127 |
| Pad FX2: Left PAD 3 | Note 82 ch8 | Recall snapshot 3 | Note 82 ch8, velocity 127 |
| Pad FX2: Left PAD 4 | Note 83 ch8 | Recall snapshot 4 | Note 83 ch8, velocity 127 |
| Pad FX2: Left PAD 5 | Note 84 ch8 | Recall snapshot 5 | Note 84 ch8, velocity 127 |
| Pad FX2: Left PAD 6 | Note 85 ch8 | Recall snapshot 6 | Note 85 ch8, velocity 127 |
| Pad FX2: Left PAD 7 | Note 86 ch8 | Recall snapshot 7 | Note 86 ch8, velocity 127 |
| Pad FX2: Left PAD 8 | Note 87 ch8 | Recall snapshot 8 | Note 87 ch8, velocity 127 |

### Right Pad FX2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX2: Right PAD 1 | Note 80 ch9 | Auto-cut mode: cut | Note 80 ch9, velocity 127 |
| Pad FX2: Right PAD 2 | Note 81 ch9 | Auto-cut mode: fade | Note 81 ch9, velocity 127 |
| Pad FX2: Right PAD 3 | Note 82 ch9 | Auto-cut mode: alternate | Note 82 ch9, velocity 127 |
| Pad FX2: Right PAD 4 | Note 83 ch9 | Audio triggers the transition on / off | Note 83 ch9, velocity 127 |
| Pad FX2: Right PAD 5 | Note 84 ch9 | Autopilot on / off | Note 84 ch9, velocity 127 |
| Pad FX2: Right PAD 6 | Note 85 ch9 | TRIGGER: presets wait for TAKE on / off | Note 85 ch9, velocity 127 |
| Pad FX2: Right PAD 7 | Note 86 ch9 | Tempo back to automatic | Note 86 ch9, velocity 127 |
| Pad FX2: Right PAD 8 | Note 87 ch9 | Go to the other deck (hold) | Note 87 ch9, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD ◀ | Note 88 ch7 | Deck A: empty the deck | Note 88 ch7, velocity 127 |
| SHIFT + Left CUE 1 | Note 104 ch1 | Deck A: previous preset, by itself | Note 104 ch1, velocity 127 |
| SHIFT + Left BEAT SYNC | Note 92 ch1 | Deck A: link the speeds of both decks on / off | Note 92 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: all effects off | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: playlist on / off | Note 71 ch1, velocity 127 |
| SHIFT + Left FX1 ON | Note 99 ch5 | Deck A: chroma key on / off | Note 99 ch5, velocity 127 |
| SHIFT + Left BEAT ◀ | Note 102 ch5 | Deck A: hard cuts for the AUTO row on / off | Note 102 ch5, velocity 127 |
| SHIFT + Left BEAT ▶ | Note 107 ch5 | Deck A: bypass effect 1 (hold) | Note 107 ch5, velocity 127 |
| SHIFT + Left LOOP IN | Note 76 ch1 | Deck A: bypass effect 2 (hold) | Note 76 ch1, velocity 127 |
| SHIFT + Left LOOP OUT | Note 77 ch1 | Deck A: bypass effect 3 (hold) | Note 77 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD ▶ | Note 89 ch7 | Deck B: empty the deck | Note 89 ch7, velocity 127 |
| SHIFT + Right CUE 2 | Note 104 ch2 | Deck B: previous preset, by itself | Note 104 ch2, velocity 127 |
| SHIFT + Right BEAT SYNC | Note 92 ch2 | Deck B: link the speeds of both decks on / off | Note 92 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: all effects off | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: playlist on / off | Note 71 ch2, velocity 127 |
| SHIFT + Right FX2 ON | Note 99 ch6 | Deck B: chroma key on / off | Note 99 ch6, velocity 127 |
| SHIFT + Right BEAT ◀ | Note 102 ch6 | Deck B: hard cuts for the AUTO row on / off | Note 102 ch6, velocity 127 |
| SHIFT + Right BEAT ▶ | Note 107 ch6 | Deck B: bypass effect 1 (hold) | Note 107 ch6, velocity 127 |
| SHIFT + Right LOOP IN | Note 76 ch2 | Deck B: bypass effect 2 (hold) | Note 76 ch2, velocity 127 |
| SHIFT + Right LOOP OUT | Note 77 ch2 | Deck B: bypass effect 3 (hold) | Note 77 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + MASTER CUE | Note 120 ch7 | Previous page of presets | Note 120 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
