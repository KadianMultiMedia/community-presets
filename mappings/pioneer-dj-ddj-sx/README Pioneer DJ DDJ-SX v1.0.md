# Pioneer DJ DDJ-SX mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 182 mappings, plus 16 preset launching pads. 132 controls echo. Not yet tried on a real Pioneer DJ DDJ-SX.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-SX.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch9. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer channel, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TRIM (1) | CC 4 ch3 | Deck A: black level | none |
| Left TRIM (2) | CC 4 ch1 | Deck A: 3D FX mix | none |
| Left HI (1) | CC 7 ch3 | Deck A: luma key threshold | none |
| Left HI (2) | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID (1) | CC 11 ch3 | Deck A: edge intensity | none |
| Left MID (2) | CC 11 ch1 | Deck A: hue of the greens | none |
| Left FILTER (1), press | Note 118 ch7 | Cut to the other deck | Note 118 ch7, velocity 127 |
| Left LOW (1) | CC 15 ch3 | Deck A: hue spin | none |
| Left FILTER (1) | CC 25 ch7 | Deck A: white level | none |
| Left FILTER (2), press | Note 116 ch7 | Deck A: hue back to default | none |
| Left LOW (2) | CC 15 ch1 | Deck A: hue of the blues | none |
| Left FILTER (2) | CC 23 ch7 | Deck A: hue | none |

### Left mixer channel, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CH FADER (1), press | Note 102 ch3 | Deck A: tile copies down back to default | none |
| CH FADER (1) | CC 19 ch3 | Deck A: tile copies down | none |
| CH FADER (2), press | Note 102 ch1 | Deck A: opacity back to default | none |
| CH FADER (2) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer channel, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TRIM (1) | CC 4 ch2 | Deck B: 3D FX mix | none |
| Right TRIM (2) | CC 4 ch4 | Deck B: black level | none |
| Right HI (1) | CC 7 ch2 | Deck B: hue of the reds | none |
| Right HI (2) | CC 7 ch4 | Deck B: luma key threshold | none |
| Right MID (1) | CC 11 ch2 | Deck B: hue of the greens | none |
| Right MID (2) | CC 11 ch4 | Deck B: edge intensity | none |
| Right FILTER (1), press | Note 117 ch7 | Deck B: hue back to default | none |
| Right LOW (1) | CC 15 ch2 | Deck B: hue of the blues | none |
| Right FILTER (1) | CC 24 ch7 | Deck B: hue | none |
| Right FILTER (2), press | Note 119 ch7 | Deck B: hue spin back to default | none |
| Right LOW (2) | CC 15 ch4 | Deck B: hue spin | none |
| Right FILTER (2) | CC 26 ch7 | Deck B: white level | none |

### Right mixer channel, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CH FADER (3), press | Note 102 ch2 | Deck B: opacity back to default | none |
| CH FADER (3) | CC 19 ch2 | Deck B: opacity | none |
| CH FADER (4), press | Note 102 ch4 | Deck B: tile copies down back to default | none |
| CH FADER (4) | CC 19 ch4 | Deck B: tile copies down | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX1-1 | CC 2 ch5 | Deck A: effect 1 mix | none |
| Left FX1-2 | CC 4 ch5 | Deck A: effect 2 mix | none |
| Left FX1-3 | CC 6 ch5 | Deck A: effect 3 mix | none |
| Left BEATS, press | Note 67 ch5 | Deck A: effect 4 mix back to default | none |
| Left BEATS | CC 0 ch5 | Deck A: effect 4 mix | none |
| Left SAMPLER VOLUME | CC 3 ch7 | Deck A: tile copies across | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX2-1 | CC 2 ch6 | Deck B: effect 1 mix | none |
| Right FX2-2 | CC 4 ch6 | Deck B: effect 2 mix | none |
| Right FX2-3 | CC 6 ch6 | Deck B: effect 3 mix | none |
| Right BEATS, press | Note 67 ch6 | Deck B: effect 4 mix back to default | none |
| Right BEATS | CC 0 ch6 | Deck B: effect 4 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| BACK | Note 101 ch7 | Previous page of presets | Note 101 ch7, velocity 127 |
| LOAD PREPARE | Note 103 ch7 | TAKE the waiting preset | Note 103 ch7, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left ON (1) | Note 71 ch5 | Deck A: tile FX on / off | Note 71 ch5, velocity 127 |
| Left ON (2) | Note 72 ch5 | Deck A: mirror horizontal on / off | Note 72 ch5, velocity 127 |
| Left ON (3) | Note 73 ch5 | Deck A: half speed on / off | Note 73 ch5, velocity 127 |
| Left TAP | Note 74 ch5 | Deck A: effect 4 on / off | Note 74 ch5, velocity 127 |
| Left PANEL SELECT | Note 120 ch7 | Deck A: play the frames backwards (hold) | Note 120 ch7, velocity 127 |
| Left DUAL DECK | Note 122 ch7 | Deck A: double speed on / off | Note 122 ch7, velocity 127 |
| Left LOAD (1) | Note 72 ch7 | Deck A: random colours | Note 72 ch7, velocity 127 |
| Left LOAD (2) | Note 70 ch7 | Deck A: effect 1 on / off | Note 70 ch7, velocity 127 |
| Left AUTO LOOP | Note 20 ch1 | Deck A: speed follows the tempo on / off | Note 20 ch1, velocity 127 |
| Left GRID ADJUST | Note 121 ch1 | Deck A: flip horizontal on / off | Note 121 ch1, velocity 127 |
| Left 1/2X | Note 18 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 18 ch1, velocity 127 |
| Left GRID SLIDE | Note 10 ch1 | Deck A: luma key on / off | Note 10 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left 2X | Note 19 ch1 | Deck A: play the animation backwards (hold) | Note 19 ch1, velocity 127 |
| Left SLIP | Note 64 ch1 | Deck A: random presets, by itself | Note 64 ch1, velocity 127 |
| Left LOOP IN | Note 16 ch1 | Deck A: 3D FX on / off | Note 16 ch1, velocity 127 |
| Left VINYL | Note 23 ch1 | Deck A: next preset, by itself | Note 23 ch1, velocity 127 |
| Left LOOP OUT | Note 17 ch1 | Deck A: edge detect on / off | Note 17 ch1, velocity 127 |
| Left CENSOR | Note 21 ch1 | Deck A: jump to a random frame | Note 21 ch1, velocity 127 |
| Left KEYLOCK | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left CUE (2) | Note 84 ch3 | Deck A: previous preset | Note 84 ch3, velocity 127 |
| Left FX1 (1) | Note 78 ch7 | Deck A: previous preset, by itself | Note 78 ch7, velocity 127 |
| Left FX2 (1) | Note 82 ch7 | Deck A: recall effect chain 1 | Note 82 ch7, velocity 127 |
| Left CUE (3) | Note 84 ch1 | Deck A: effect 2 on / off | Note 84 ch1, velocity 127 |
| Left FX1 (2) | Note 76 ch7 | Deck A: recall effect chain 2 | Note 76 ch7, velocity 127 |

### Left buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX2 (2) | Note 80 ch7 | Deck A: recall effect chain 3 | Note 80 ch7, velocity 127 |
| Left SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left CUE (1) | Note 12 ch1 | Deck A: effect 3 on / off | Note 12 ch1, velocity 127 |
| Left PARAMETER ◀ | Note 36 ch1 | Deck A: recall effect chain 4 | Note 36 ch1, velocity 127 |
| Left PARAMETER ▶ | Note 44 ch1 | Deck A: mirror vertical on / off | Note 44 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right MASTER CUE | Note 99 ch7 | Deck B: play the frames backwards (hold) | Note 99 ch7, velocity 127 |
| Right ON (1) | Note 71 ch6 | Deck B: half speed on / off | Note 71 ch6, velocity 127 |
| Right ON (2) | Note 72 ch6 | Deck B: mirror horizontal on / off | Note 72 ch6, velocity 127 |
| Right ON (3) | Note 73 ch6 | Deck B: tile FX on / off | Note 73 ch6, velocity 127 |
| Right TAP | Note 74 ch6 | Deck B: effect 4 on / off | Note 74 ch6, velocity 127 |
| Right LOAD (1) | Note 71 ch7 | Deck B: effect 1 on / off | Note 71 ch7, velocity 127 |
| Right LOAD (2) | Note 73 ch7 | Deck B: random colours | Note 73 ch7, velocity 127 |
| Right DUAL DECK | Note 123 ch7 | Deck B: double speed on / off | Note 123 ch7, velocity 127 |
| Right AUTO LOOP | Note 20 ch2 | Deck B: speed follows the tempo on / off | Note 20 ch2, velocity 127 |
| Right GRID ADJUST | Note 121 ch2 | Deck B: flip horizontal on / off | Note 121 ch2, velocity 127 |
| Right 1/2X | Note 18 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 18 ch2, velocity 127 |
| Right GRID SLIDE | Note 10 ch2 | Deck B: luma key on / off | Note 10 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right 2X | Note 19 ch2 | Deck B: play the animation backwards (hold) | Note 19 ch2, velocity 127 |
| Right SLIP | Note 64 ch2 | Deck B: random presets, by itself | Note 64 ch2, velocity 127 |
| Right LOOP IN | Note 16 ch2 | Deck B: 3D FX on / off | Note 16 ch2, velocity 127 |
| Right VINYL | Note 23 ch2 | Deck B: next preset, by itself | Note 23 ch2, velocity 127 |
| Right LOOP OUT | Note 17 ch2 | Deck B: edge detect on / off | Note 17 ch2, velocity 127 |
| Right CENSOR | Note 21 ch2 | Deck B: jump to a random frame | Note 21 ch2, velocity 127 |
| Right CUE (2) | Note 84 ch2 | Deck B: effect 2 on / off | Note 84 ch2, velocity 127 |
| Right FX1 (1) | Note 77 ch7 | Deck B: recall effect chain 2 | Note 77 ch7, velocity 127 |
| Right FX2 (1) | Note 81 ch7 | Deck B: recall effect chain 3 | Note 81 ch7, velocity 127 |
| Right CUE (3) | Note 84 ch4 | Deck B: previous preset | Note 84 ch4, velocity 127 |
| Right FX1 (2) | Note 79 ch7 | Deck B: previous preset, by itself | Note 79 ch7, velocity 127 |
| Right FX2 (2) | Note 83 ch7 | Deck B: recall effect chain 1 | Note 83 ch7, velocity 127 |

### Right buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right KEYLOCK | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right CUE (1) | Note 12 ch2 | Deck B: effect 3 on / off | Note 12 ch2, velocity 127 |
| Right PARAMETER ◀ | Note 36 ch2 | Deck B: recall effect chain 4 | Note 36 ch2, velocity 127 |
| Right PARAMETER ▶ | Note 44 ch2 | Deck B: mirror vertical on / off | Note 44 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Left PAD 1 | Note 16 ch8 | Deck A: flip vertical on / off | Note 16 ch8, velocity 127 |
| Roll: Left PAD 2 | Note 17 ch8 | Deck A: all effects off | Note 17 ch8, velocity 127 |
| Roll: Left PAD 3 | Note 18 ch8 | Deck A: playlist on / off | Note 18 ch8, velocity 127 |
| Roll: Left PAD 4 | Note 19 ch8 | Deck A: chroma key on / off | Note 19 ch8, velocity 127 |
| Roll: Left PAD 5 | Note 20 ch8 | Deck A: hard cuts for the AUTO row on / off | Note 20 ch8, velocity 127 |
| Roll: Left PAD 6 | Note 21 ch8 | Deck A: bypass effect 1 (hold) | Note 21 ch8, velocity 127 |
| Roll: Left PAD 7 | Note 22 ch8 | Deck A: bypass effect 2 (hold) | Note 22 ch8, velocity 127 |
| Roll: Left PAD 8 | Note 23 ch8 | Deck A: bypass effect 3 (hold) | Note 23 ch8, velocity 127 |

### Right Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Right PAD 1 | Note 16 ch9 | Deck B: flip vertical on / off | Note 16 ch9, velocity 127 |
| Roll: Right PAD 2 | Note 17 ch9 | Deck B: all effects off | Note 17 ch9, velocity 127 |
| Roll: Right PAD 3 | Note 18 ch9 | Deck B: playlist on / off | Note 18 ch9, velocity 127 |
| Roll: Right PAD 4 | Note 19 ch9 | Deck B: chroma key on / off | Note 19 ch9, velocity 127 |
| Roll: Right PAD 5 | Note 20 ch9 | Deck B: hard cuts for the AUTO row on / off | Note 20 ch9, velocity 127 |
| Roll: Right PAD 6 | Note 21 ch9 | Deck B: bypass effect 1 (hold) | Note 21 ch9, velocity 127 |
| Roll: Right PAD 7 | Note 22 ch9 | Deck B: bypass effect 2 (hold) | Note 22 ch9, velocity 127 |
| Roll: Right PAD 8 | Note 23 ch9 | Deck B: bypass effect 3 (hold) | Note 23 ch9, velocity 127 |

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
| Slicer: Right PAD 1 | Note 32 ch9 | Audio triggers the transition on / off | Note 32 ch9, velocity 127 |
| Slicer: Right PAD 2 | Note 33 ch9 | Fade to the other deck | Note 33 ch9, velocity 127 |
| Slicer: Right PAD 3 | Note 34 ch9 | Crossfader to the middle | Note 34 ch9, velocity 127 |
| Slicer: Right PAD 4 | Note 35 ch9 | Autopilot on / off | Note 35 ch9, velocity 127 |
| Slicer: Right PAD 5 | Note 36 ch9 | Previous blend mode | Note 36 ch9, velocity 127 |
| Slicer: Right PAD 6 | Note 37 ch9 | Next blend mode | Note 37 ch9, velocity 127 |
| Slicer: Right PAD 7 | Note 38 ch9 | Auto-cut half as often | Note 38 ch9, velocity 127 |
| Slicer: Right PAD 8 | Note 39 ch9 | Auto-cut twice as often | Note 39 ch9, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: bypass effect 4 (hold) | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: preset speed back to default | none |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: tile copies across back to default | none |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: recall effect chain 5 | Note 51 ch8, velocity 127 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: recall effect chain 6 | Note 52 ch8, velocity 127 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: recall effect chain 7 | Note 53 ch8, velocity 127 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: recall effect chain 8 | Note 54 ch8, velocity 127 |
| Sampler: Left PAD 8 | Note 55 ch8 | Go to the other deck (hold) | Note 55 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch9 | Deck B: bypass effect 4 (hold) | Note 48 ch9, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch9 | Deck B: preset speed back to default | none |
| Sampler: Right PAD 3 | Note 50 ch9 | Deck B: tile copies across back to default | none |
| Sampler: Right PAD 4 | Note 51 ch9 | Deck B: recall effect chain 5 | Note 51 ch9, velocity 127 |
| Sampler: Right PAD 5 | Note 52 ch9 | Deck B: recall effect chain 6 | Note 52 ch9, velocity 127 |
| Sampler: Right PAD 6 | Note 53 ch9 | Deck B: recall effect chain 7 | Note 53 ch9, velocity 127 |
| Sampler: Right PAD 7 | Note 54 ch9 | Deck B: recall effect chain 8 | Note 54 ch9, velocity 127 |
| Sampler: Right PAD 8 | Note 55 ch9 | TRIGGER: presets wait for TAKE on / off | Note 55 ch9, velocity 127 |

### Left Group 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Group 1: Left PAD 1 | Note 64 ch8 | Tempo back to automatic | Note 64 ch8, velocity 127 |
| Group 1: Left PAD 2 | Note 65 ch8 | Strobe on / off | Note 65 ch8, velocity 127 |
| Group 1: Left PAD 3 | Note 66 ch8 | Blackout on the beat on / off | Note 66 ch8, velocity 127 |
| Group 1: Left PAD 4 | Note 67 ch8 | Auto-cut mode: cut | Note 67 ch8, velocity 127 |
| Group 1: Left PAD 5 | Note 68 ch8 | Auto-cut mode: fade | Note 68 ch8, velocity 127 |
| Group 1: Left PAD 6 | Note 69 ch8 | Auto-cut mode: alternate | Note 69 ch8, velocity 127 |
| Group 1: Left PAD 7 | Note 70 ch8 | Recall snapshot 1 | Note 70 ch8, velocity 127 |
| Group 1: Left PAD 8 | Note 71 ch8 | Recall snapshot 2 | Note 71 ch8, velocity 127 |

### Right Group 1 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Group 1: Right PAD 1 | Note 64 ch9 | Recall snapshot 3 | Note 64 ch9, velocity 127 |
| Group 1: Right PAD 2 | Note 65 ch9 | Recall snapshot 4 | Note 65 ch9, velocity 127 |
| Group 1: Right PAD 3 | Note 66 ch9 | Recall snapshot 5 | Note 66 ch9, velocity 127 |
| Group 1: Right PAD 4 | Note 67 ch9 | Recall snapshot 6 | Note 67 ch9, velocity 127 |
| Group 1: Right PAD 5 | Note 68 ch9 | Recall snapshot 7 | Note 68 ch9, velocity 127 |
| Group 1: Right PAD 6 | Note 69 ch9 | Recall snapshot 8 | Note 69 ch9, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD (1) | Note 96 ch7 | Deck A: empty the deck | Note 96 ch7, velocity 127 |
| SHIFT + Left LOAD (2) | Note 88 ch7 | CUT + TAKE: 1 cut, starting on deck A | Note 88 ch7, velocity 127 |
| SHIFT + Left SYNC | Note 92 ch1 | CUT + TAKE: 2 cuts, starting on deck A | Note 92 ch1, velocity 127 |
| SHIFT + Left CUE (1) | Note 104 ch3 | CUT + TAKE: 3 cuts, starting on deck A | Note 104 ch3, velocity 127 |
| SHIFT + Left CUE (2) | Note 104 ch1 | CUT + TAKE: 4 cuts, starting on deck A | Note 104 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD (1) | Note 89 ch7 | CUT + TAKE: 1 cut, starting on deck B | Note 89 ch7, velocity 127 |
| SHIFT + Right LOAD (2) | Note 97 ch7 | Deck B: empty the deck | Note 97 ch7, velocity 127 |
| SHIFT + Right CUE (1) | Note 104 ch2 | CUT + TAKE: 4 cuts, starting on deck B | Note 104 ch2, velocity 127 |
| SHIFT + Right CUE (2) | Note 104 ch4 | CUT + TAKE: 3 cuts, starting on deck B | Note 104 ch4, velocity 127 |
| SHIFT + Right SYNC | Note 92 ch2 | CUT + TAKE: 2 cuts, starting on deck B | Note 92 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
