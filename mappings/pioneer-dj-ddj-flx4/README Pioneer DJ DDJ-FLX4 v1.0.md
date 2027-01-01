# Pioneer DJ DDJ-FLX4 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 143 mappings, plus 16 preset launching pads. 121 controls echo. Not yet tried on a real Pioneer DJ DDJ-FLX4.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-FLX4.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: SMART FADER, MASTER CUE.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TRIM | CC 4 ch1 | Deck A: effect 2 mix | none |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left CFX | CC 23 ch7 | Deck A: effect 1 mix | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| CHANNEL FADER 1 | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TRIM | CC 4 ch2 | Deck B: effect 2 mix | none |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right CFX | CC 24 ch7 | Deck B: effect 1 mix | none |
| CHANNEL FADER 2 | CC 19 ch2 | Deck B: opacity | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| SMART CFX | Note 0 ch7 | Random colours on both decks | Note 0 ch7, velocity 127 |
| FX SELECT | Note 99 ch5 | Next blend mode | Note 99 ch5, velocity 127 |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| BEAT FX ON/OFF | Note 71 ch5 | Strobe (hold) | Note 71 ch5, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left IN | Note 16 ch1 | Deck A: half speed on / off | Note 16 ch1, velocity 127 |
| Left OUT | Note 17 ch1 | Deck A: double speed on / off | Note 17 ch1, velocity 127 |
| Left 4 BEAT/EXIT | Note 77 ch1 | Deck A: speed follows the tempo on / off | Note 77 ch1, velocity 127 |
| Left CUE/LOOP CALL ◀ | Note 81 ch1 | Deck A: recall effect chain 3 | Note 81 ch1, velocity 127 |
| Left CUE/LOOP CALL ▶ | Note 83 ch1 | Deck A: recall effect chain 4 | Note 83 ch1, velocity 127 |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left LOAD ◀ | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left BEAT ◀ | Note 74 ch5 | Deck A: effect 1 on / off | Note 74 ch5, velocity 127 |
| Left CUE 1 | Note 84 ch1 | Cut to deck A | Note 84 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD ▶ | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right IN | Note 16 ch2 | Deck B: half speed on / off | Note 16 ch2, velocity 127 |
| Right OUT | Note 17 ch2 | Deck B: double speed on / off | Note 17 ch2, velocity 127 |
| Right 4 BEAT/EXIT | Note 77 ch2 | Deck B: speed follows the tempo on / off | Note 77 ch2, velocity 127 |
| Right CUE/LOOP CALL ◀ | Note 81 ch2 | Deck B: recall effect chain 3 | Note 81 ch2, velocity 127 |
| Right CUE/LOOP CALL ▶ | Note 83 ch2 | Deck B: recall effect chain 4 | Note 83 ch2, velocity 127 |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right BEAT ▶ | Note 75 ch5 | Deck B: effect 1 on / off | Note 75 ch5, velocity 127 |
| Right CUE 2 | Note 84 ch2 | Cut to deck B | Note 84 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Left PAD 1 | Note 16 ch8 | Deck A: effect 2 on / off | Note 16 ch8, velocity 127 |
| Pad FX 1: Left PAD 2 | Note 17 ch8 | Deck A: effect 3 on / off | Note 17 ch8, velocity 127 |
| Pad FX 1: Left PAD 3 | Note 18 ch8 | Deck A: effect 4 on / off | Note 18 ch8, velocity 127 |
| Pad FX 1: Left PAD 4 | Note 19 ch8 | Deck A: tile FX on / off | Note 19 ch8, velocity 127 |
| Pad FX 1: Left PAD 5 | Note 20 ch8 | Deck A: mirror horizontal on / off | Note 20 ch8, velocity 127 |
| Pad FX 1: Left PAD 6 | Note 21 ch8 | Deck A: 3D FX on / off | Note 21 ch8, velocity 127 |
| Pad FX 1: Left PAD 7 | Note 22 ch8 | Deck A: edge detect on / off | Note 22 ch8, velocity 127 |
| Pad FX 1: Left PAD 8 | Note 23 ch8 | Deck A: luma key on / off | Note 23 ch8, velocity 127 |

### Right Pad FX 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 1: Right PAD 1 | Note 16 ch10 | Deck B: effect 2 on / off | Note 16 ch10, velocity 127 |
| Pad FX 1: Right PAD 2 | Note 17 ch10 | Deck B: effect 3 on / off | Note 17 ch10, velocity 127 |
| Pad FX 1: Right PAD 3 | Note 18 ch10 | Deck B: effect 4 on / off | Note 18 ch10, velocity 127 |
| Pad FX 1: Right PAD 4 | Note 19 ch10 | Deck B: tile FX on / off | Note 19 ch10, velocity 127 |
| Pad FX 1: Right PAD 5 | Note 20 ch10 | Deck B: mirror horizontal on / off | Note 20 ch10, velocity 127 |
| Pad FX 1: Right PAD 6 | Note 21 ch10 | Deck B: 3D FX on / off | Note 21 ch10, velocity 127 |
| Pad FX 1: Right PAD 7 | Note 22 ch10 | Deck B: edge detect on / off | Note 22 ch10, velocity 127 |
| Pad FX 1: Right PAD 8 | Note 23 ch10 | Deck B: luma key on / off | Note 23 ch10, velocity 127 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 32 ch8 | Deck A: play the frames backwards (hold) | Note 32 ch8, velocity 127 |
| Beat jump: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 127 |
| Beat jump: Left PAD 3 | Note 34 ch8 | Blackout (hold) | Note 34 ch8, velocity 127 |
| Beat jump: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 127 |
| Beat jump: Left PAD 5 | Note 36 ch8 | Invert the picture (hold) | Note 36 ch8, velocity 127 |
| Beat jump: Left PAD 6 | Note 37 ch8 | Tap the tempo | Note 37 ch8, velocity 127 |
| Beat jump: Left PAD 7 | Note 38 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 38 ch8, velocity 127 |
| Beat jump: Left PAD 8 | Note 39 ch8 | Auto-cut on / off | Note 39 ch8, velocity 127 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 32 ch10 | Deck B: play the frames backwards (hold) | Note 32 ch10, velocity 127 |
| Beat jump: Right PAD 2 | Note 33 ch10 | Fade to the other deck | Note 33 ch10, velocity 127 |
| Beat jump: Right PAD 3 | Note 34 ch10 | Crossfader to the middle | Note 34 ch10, velocity 127 |
| Beat jump: Right PAD 4 | Note 35 ch10 | TAKE the waiting preset | Note 35 ch10, velocity 127 |
| Beat jump: Right PAD 5 | Note 36 ch10 | Previous blend mode | Note 36 ch10, velocity 127 |
| Beat jump: Right PAD 6 | Note 37 ch10 | Deck B: tile copies across back to default | none |
| Beat jump: Right PAD 7 | Note 38 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 38 ch10, velocity 127 |
| Beat jump: Right PAD 8 | Note 39 ch10 | Auto-cut twice as often | Note 39 ch10, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: play the animation backwards (hold) | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: mirror vertical on / off | Note 49 ch8, velocity 127 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: flip horizontal on / off | Note 50 ch8, velocity 127 |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: flip vertical on / off | Note 51 ch8, velocity 127 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: jump to a random frame | Note 52 ch8, velocity 127 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: random presets, by itself | Note 53 ch8, velocity 127 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: next preset, by itself | Note 54 ch8, velocity 127 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: previous preset, by itself | Note 55 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: play the animation backwards (hold) | Note 48 ch10, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: mirror vertical on / off | Note 49 ch10, velocity 127 |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: flip horizontal on / off | Note 50 ch10, velocity 127 |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: flip vertical on / off | Note 51 ch10, velocity 127 |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: jump to a random frame | Note 52 ch10, velocity 127 |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: random presets, by itself | Note 53 ch10, velocity 127 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: next preset, by itself | Note 54 ch10, velocity 127 |
| Sampler: Right PAD 8 | Note 55 ch10 | Deck B: previous preset, by itself | Note 55 ch10, velocity 127 |

### Left Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Left PAD 1 | Note 64 ch8 | Deck A: recall effect chain 1 | Note 64 ch8, velocity 127 |
| Keyboard: Left PAD 2 | Note 65 ch8 | Deck A: recall effect chain 2 | Note 65 ch8, velocity 127 |
| Keyboard: Left PAD 3 | Note 66 ch8 | Deck A: link the speeds of both decks on / off | Note 66 ch8, velocity 127 |
| Keyboard: Left PAD 4 | Note 67 ch8 | Deck A: all effects off | Note 67 ch8, velocity 127 |
| Keyboard: Left PAD 5 | Note 68 ch8 | Deck A: recall effect chain 5 | Note 68 ch8, velocity 127 |
| Keyboard: Left PAD 6 | Note 69 ch8 | Deck A: recall effect chain 6 | Note 69 ch8, velocity 127 |
| Keyboard: Left PAD 7 | Note 70 ch8 | Deck A: recall effect chain 7 | Note 70 ch8, velocity 127 |
| Keyboard: Left PAD 8 | Note 71 ch8 | Deck A: recall effect chain 8 | Note 71 ch8, velocity 127 |

### Right Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Right PAD 1 | Note 64 ch10 | Deck B: recall effect chain 1 | Note 64 ch10, velocity 127 |
| Keyboard: Right PAD 2 | Note 65 ch10 | Deck B: recall effect chain 2 | Note 65 ch10, velocity 127 |
| Keyboard: Right PAD 3 | Note 66 ch10 | Deck B: link the speeds of both decks on / off | Note 66 ch10, velocity 127 |
| Keyboard: Right PAD 4 | Note 67 ch10 | Deck B: all effects off | Note 67 ch10, velocity 127 |
| Keyboard: Right PAD 5 | Note 68 ch10 | Deck B: recall effect chain 5 | Note 68 ch10, velocity 127 |
| Keyboard: Right PAD 6 | Note 69 ch10 | Deck B: recall effect chain 6 | Note 69 ch10, velocity 127 |
| Keyboard: Right PAD 7 | Note 70 ch10 | Deck B: recall effect chain 7 | Note 70 ch10, velocity 127 |
| Keyboard: Right PAD 8 | Note 71 ch10 | Deck B: recall effect chain 8 | Note 71 ch10, velocity 127 |

### Left Pad FX 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 2: Left PAD 1 | Note 80 ch8 | Recall snapshot 1 | Note 80 ch8, velocity 127 |
| Pad FX 2: Left PAD 2 | Note 81 ch8 | Recall snapshot 2 | Note 81 ch8, velocity 127 |
| Pad FX 2: Left PAD 3 | Note 82 ch8 | Recall snapshot 3 | Note 82 ch8, velocity 127 |
| Pad FX 2: Left PAD 4 | Note 83 ch8 | Recall snapshot 4 | Note 83 ch8, velocity 127 |
| Pad FX 2: Left PAD 5 | Note 84 ch8 | Recall snapshot 5 | Note 84 ch8, velocity 127 |
| Pad FX 2: Left PAD 6 | Note 85 ch8 | Recall snapshot 6 | Note 85 ch8, velocity 127 |
| Pad FX 2: Left PAD 7 | Note 86 ch8 | Recall snapshot 7 | Note 86 ch8, velocity 127 |
| Pad FX 2: Left PAD 8 | Note 87 ch8 | Recall snapshot 8 | Note 87 ch8, velocity 127 |

### Right Pad FX 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX 2: Right PAD 1 | Note 80 ch10 | Auto-cut mode: cut | Note 80 ch10, velocity 127 |
| Pad FX 2: Right PAD 2 | Note 81 ch10 | Auto-cut mode: fade | Note 81 ch10, velocity 127 |
| Pad FX 2: Right PAD 3 | Note 82 ch10 | Auto-cut mode: alternate | Note 82 ch10, velocity 127 |
| Pad FX 2: Right PAD 4 | Note 83 ch10 | Audio triggers the transition on / off | Note 83 ch10, velocity 127 |
| Pad FX 2: Right PAD 5 | Note 84 ch10 | Autopilot on / off | Note 84 ch10, velocity 127 |
| Pad FX 2: Right PAD 6 | Note 85 ch10 | TRIGGER: presets wait for TAKE on / off | Note 85 ch10, velocity 127 |
| Pad FX 2: Right PAD 7 | Note 86 ch10 | Tempo back to automatic | Note 86 ch10, velocity 127 |
| Pad FX 2: Right PAD 8 | Note 87 ch10 | Go to the other deck (hold) | Note 87 ch10, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left BEAT SYNC | Note 96 ch1 | Deck A: playlist on / off | Note 96 ch1, velocity 127 |
| SHIFT + Left CUE 1 | Note 104 ch1 | Deck A: chroma key on / off | Note 104 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: hard cuts for the AUTO row on / off | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 14 ch1 | Deck A: bypass effect 1 (hold) | Note 14 ch1, velocity 127 |
| SHIFT + Left IN | Note 76 ch1 | Deck A: bypass effect 2 (hold) | Note 76 ch1, velocity 127 |
| SHIFT + Left OUT | Note 78 ch1 | Deck A: bypass effect 3 (hold) | Note 78 ch1, velocity 127 |
| SHIFT + Left 4 BEAT/EXIT | Note 80 ch1 | Deck A: bypass effect 4 (hold) | Note 80 ch1, velocity 127 |
| SHIFT + Left CUE/LOOP CALL ◀ | Note 62 ch1 | Deck A: preset speed back to default | none |
| SHIFT + Left CUE/LOOP CALL ▶ | Note 61 ch1 | Deck A: hue back to default | none |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right BEAT SYNC | Note 96 ch2 | Deck B: playlist on / off | Note 96 ch2, velocity 127 |
| SHIFT + Right CUE 2 | Note 104 ch2 | Deck B: chroma key on / off | Note 104 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: hard cuts for the AUTO row on / off | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 14 ch2 | Deck B: bypass effect 1 (hold) | Note 14 ch2, velocity 127 |
| SHIFT + Right IN | Note 76 ch2 | Deck B: bypass effect 2 (hold) | Note 76 ch2, velocity 127 |
| SHIFT + Right OUT | Note 78 ch2 | Deck B: bypass effect 3 (hold) | Note 78 ch2, velocity 127 |
| SHIFT + Right 4 BEAT/EXIT | Note 80 ch2 | Deck B: bypass effect 4 (hold) | Note 80 ch2, velocity 127 |
| SHIFT + Right CUE/LOOP CALL ◀ | Note 62 ch2 | Deck B: preset speed back to default | none |
| SHIFT + Right CUE/LOOP CALL ▶ | Note 61 ch2 | Deck B: hue back to default | none |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + FX SELECT | Note 100 ch5 | Previous page of presets | Note 100 ch5, velocity 127 |
| SHIFT + BEAT FX ON/OFF | Note 67 ch5 | Strobe on / off | Note 67 ch5, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list and tried on the hardware by its authors; github.com/openwave-studio/opendj (GPL-2.0-or-later).
