# Hercules DJControl Inpulse 300 MK2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 138 mappings, plus 16 preset launching pads. 118 controls echo. Not yet tried on a real Hercules DJControl Inpulse 300 MK2.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Inpulse 300 MK2.

## Preset launching

Deck A: notes 0 to 7 ch7. Deck B: notes 0 to 7 ch8. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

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
| Left DEPTH | CC 6 ch2 | Deck A: effect 1 mix | none |
| Left BEAT | CC 7 ch2 | Deck A: effect 2 mix | none |
| Left GAIN | CC 5 ch2 | Deck A: 3D FX mix | none |
| Left HIGH | CC 4 ch2 | Deck A: hue of the reds | none |
| Left MID | CC 3 ch2 | Deck A: hue of the greens | none |
| Left LOW | CC 2 ch2 | Deck A: hue of the blues | none |
| Left FILTER | CC 1 ch2 | Deck A: hue | none |
| Left VOLUME | CC 0 ch2 | Deck A: opacity | none |
| Left TEMPO | CC 8 ch2 | Deck A: preset speed | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right DEPTH | CC 6 ch3 | Deck B: effect 1 mix | none |
| Right BEAT | CC 7 ch3 | Deck B: effect 2 mix | none |
| Right GAIN | CC 5 ch3 | Deck B: 3D FX mix | none |
| Right HIGH | CC 4 ch3 | Deck B: hue of the reds | none |
| Right MID | CC 3 ch3 | Deck B: hue of the greens | none |
| Right LOW | CC 2 ch3 | Deck B: hue of the blues | none |
| Right FILTER | CC 1 ch3 | Deck B: hue | none |
| Right VOLUME | CC 0 ch3 | Deck B: opacity | none |
| Right TEMPO | CC 8 ch3 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSER, press | Note 0 ch1 | Next page of presets | Note 0 ch1, velocity 127 |
| BROWSER | CC 1 ch1 | Scroll the preset list | none |
| ASSISTANT | Note 3 ch1 | Random colours on both decks | Note 3 ch1, velocity 127 |
| CROSSFADER | CC 0 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX ON | Note 0 ch2 | Deck A: effect 1 on / off | Note 0 ch2, velocity 127 |
| Left LOAD | Note 13 ch2 | Deck A: random colours | Note 13 ch2, velocity 127 |
| Left Q | Note 2 ch2 | Deck A: luma key on / off | Note 2 ch2, velocity 127 |
| Left LOOP ON | Note 3 ch2 | Deck A: speed follows the tempo on / off | Note 3 ch2, velocity 127 |
| Left SLIP | Note 1 ch2 | Deck A: play the animation backwards (hold) | Note 1 ch2, velocity 127 |
| Left IN | Note 9 ch2 | Deck A: half speed on / off | Note 9 ch2, velocity 127 |
| Left OUT | Note 10 ch2 | Deck A: double speed on / off | Note 10 ch2, velocity 127 |
| Left SYNC | Note 5 ch2 | Deck A: random preset | Note 5 ch2, velocity 127 |
| Left CUE | Note 6 ch2 | Deck A: previous preset | Note 6 ch2, velocity 127 |
| Left PLAY/PAUSE | Note 7 ch2 | Deck A: next preset | Note 7 ch2, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 13 ch3 | Deck B: random colours | Note 13 ch3, velocity 127 |
| Right FX ON | Note 0 ch3 | Deck B: effect 1 on / off | Note 0 ch3, velocity 127 |
| Right Q | Note 2 ch3 | Deck B: luma key on / off | Note 2 ch3, velocity 127 |
| Right LOOP ON | Note 3 ch3 | Deck B: speed follows the tempo on / off | Note 3 ch3, velocity 127 |
| Right SLIP | Note 1 ch3 | Deck B: play the animation backwards (hold) | Note 1 ch3, velocity 127 |
| Right IN | Note 9 ch3 | Deck B: half speed on / off | Note 9 ch3, velocity 127 |
| Right OUT | Note 10 ch3 | Deck B: double speed on / off | Note 10 ch3, velocity 127 |
| Right SYNC | Note 5 ch3 | Deck B: random preset | Note 5 ch3, velocity 127 |
| Right CUE | Note 6 ch3 | Deck B: previous preset | Note 6 ch3, velocity 127 |
| Right PLAY/PAUSE | Note 7 ch3 | Deck B: next preset | Note 7 ch3, velocity 127 |

### Left LOOP (ROLL) pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOOP (ROLL): Left PAD 1 | Note 16 ch7 | Deck A: effect 2 on / off | Note 16 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 2 | Note 17 ch7 | Deck A: effect 3 on / off | Note 17 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 3 | Note 18 ch7 | Deck A: effect 4 on / off | Note 18 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 4 | Note 19 ch7 | Deck A: tile FX on / off | Note 19 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 5 | Note 20 ch7 | Deck A: mirror horizontal on / off | Note 20 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 6 | Note 21 ch7 | Deck A: 3D FX on / off | Note 21 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 7 | Note 22 ch7 | Deck A: edge detect on / off | Note 22 ch7, velocity 116 |
| LOOP (ROLL): Left PAD 8 | Note 23 ch7 | Deck A: play the frames backwards (hold) | Note 23 ch7, velocity 116 |

### Right LOOP (ROLL) pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOOP (ROLL): Right PAD 1 | Note 16 ch8 | Deck B: effect 2 on / off | Note 16 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 2 | Note 17 ch8 | Deck B: effect 3 on / off | Note 17 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 3 | Note 18 ch8 | Deck B: effect 4 on / off | Note 18 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 4 | Note 19 ch8 | Deck B: tile FX on / off | Note 19 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 5 | Note 20 ch8 | Deck B: mirror horizontal on / off | Note 20 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 6 | Note 21 ch8 | Deck B: 3D FX on / off | Note 21 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 7 | Note 22 ch8 | Deck B: edge detect on / off | Note 22 ch8, velocity 3 |
| LOOP (ROLL): Right PAD 8 | Note 23 ch8 | Deck B: play the frames backwards (hold) | Note 23 ch8, velocity 3 |

### Left SLICER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SLICER: Left PAD 1 | Note 32 ch7 | Strobe (hold) | Note 32 ch7, velocity 99 |
| SLICER: Left PAD 2 | Note 33 ch7 | One flash | Note 33 ch7, velocity 99 |
| SLICER: Left PAD 3 | Note 34 ch7 | Blackout (hold) | Note 34 ch7, velocity 99 |
| SLICER: Left PAD 4 | Note 35 ch7 | One blackout | Note 35 ch7, velocity 99 |
| SLICER: Left PAD 5 | Note 36 ch7 | Invert the picture (hold) | Note 36 ch7, velocity 99 |
| SLICER: Left PAD 6 | Note 37 ch7 | Tap the tempo | Note 37 ch7, velocity 124 |
| SLICER: Left PAD 7 | Note 38 ch7 | Deck A: hard cuts, no blend between presets on / off | Note 38 ch7, velocity 116 |
| SLICER: Left PAD 8 | Note 39 ch7 | Auto-cut on / off | Note 39 ch7, velocity 124 |

### Right SLICER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SLICER: Right PAD 1 | Note 32 ch8 | Cut to the other deck | Note 32 ch8, velocity 124 |
| SLICER: Right PAD 2 | Note 33 ch8 | Fade to the other deck | Note 33 ch8, velocity 124 |
| SLICER: Right PAD 3 | Note 34 ch8 | Crossfader to the middle | Note 34 ch8, velocity 124 |
| SLICER: Right PAD 4 | Note 35 ch8 | TAKE the waiting preset | Note 35 ch8, velocity 124 |
| SLICER: Right PAD 5 | Note 36 ch8 | Previous blend mode | Note 36 ch8, velocity 124 |
| SLICER: Right PAD 6 | Note 37 ch8 | Next blend mode | Note 37 ch8, velocity 124 |
| SLICER: Right PAD 7 | Note 38 ch8 | Deck B: hard cuts, no blend between presets on / off | Note 38 ch8, velocity 3 |
| SLICER: Right PAD 8 | Note 39 ch8 | Auto-cut twice as often | Note 39 ch8, velocity 124 |

### Left SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Left PAD 1 | Note 48 ch7 | Deck A: flip horizontal on / off | Note 48 ch7, velocity 116 |
| SAMPLER: Left PAD 2 | Note 49 ch7 | Deck A: mirror vertical on / off | Note 49 ch7, velocity 116 |
| SAMPLER: Left PAD 3 | Note 50 ch7 | Deck A: jump to a random frame | Note 50 ch7, velocity 116 |
| SAMPLER: Left PAD 4 | Note 51 ch7 | Deck A: flip vertical on / off | Note 51 ch7, velocity 116 |
| SAMPLER: Left PAD 5 | Note 52 ch7 | Deck A: random presets, by itself | Note 52 ch7, velocity 116 |
| SAMPLER: Left PAD 6 | Note 53 ch7 | Deck A: next preset, by itself | Note 53 ch7, velocity 116 |
| SAMPLER: Left PAD 7 | Note 54 ch7 | Deck A: previous preset, by itself | Note 54 ch7, velocity 116 |
| SAMPLER: Left PAD 8 | Note 55 ch7 | Deck A: recall effect chain 1 | Note 55 ch7, velocity 116 |

### Right SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Right PAD 1 | Note 48 ch8 | Deck B: flip horizontal on / off | Note 48 ch8, velocity 3 |
| SAMPLER: Right PAD 2 | Note 49 ch8 | Deck B: mirror vertical on / off | Note 49 ch8, velocity 3 |
| SAMPLER: Right PAD 3 | Note 50 ch8 | Deck B: jump to a random frame | Note 50 ch8, velocity 3 |
| SAMPLER: Right PAD 4 | Note 51 ch8 | Deck B: flip vertical on / off | Note 51 ch8, velocity 3 |
| SAMPLER: Right PAD 5 | Note 52 ch8 | Deck B: random presets, by itself | Note 52 ch8, velocity 3 |
| SAMPLER: Right PAD 6 | Note 53 ch8 | Deck B: next preset, by itself | Note 53 ch8, velocity 3 |
| SAMPLER: Right PAD 7 | Note 54 ch8 | Deck B: previous preset, by itself | Note 54 ch8, velocity 3 |
| SAMPLER: Right PAD 8 | Note 55 ch8 | Deck B: recall effect chain 1 | Note 55 ch8, velocity 3 |

### Left TONEPLAY pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| TONEPLAY: Left PAD 1 | Note 64 ch7 | Deck A: recall effect chain 2 | Note 64 ch7, velocity 116 |
| TONEPLAY: Left PAD 2 | Note 65 ch7 | Deck A: recall effect chain 3 | Note 65 ch7, velocity 116 |
| TONEPLAY: Left PAD 3 | Note 66 ch7 | Deck A: recall effect chain 4 | Note 66 ch7, velocity 116 |
| TONEPLAY: Left PAD 4 | Note 67 ch7 | Deck A: link the speeds of both decks on / off | Note 67 ch7, velocity 116 |
| TONEPLAY: Left PAD 5 | Note 68 ch7 | Deck A: recall effect chain 5 | Note 68 ch7, velocity 116 |
| TONEPLAY: Left PAD 6 | Note 69 ch7 | Deck A: recall effect chain 6 | Note 69 ch7, velocity 116 |
| TONEPLAY: Left PAD 7 | Note 70 ch7 | Deck A: recall effect chain 7 | Note 70 ch7, velocity 116 |
| TONEPLAY: Left PAD 8 | Note 71 ch7 | Deck A: recall effect chain 8 | Note 71 ch7, velocity 116 |

### Right TONEPLAY pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| TONEPLAY: Right PAD 1 | Note 64 ch8 | Deck B: recall effect chain 2 | Note 64 ch8, velocity 3 |
| TONEPLAY: Right PAD 2 | Note 65 ch8 | Deck B: recall effect chain 3 | Note 65 ch8, velocity 3 |
| TONEPLAY: Right PAD 3 | Note 66 ch8 | Deck B: recall effect chain 4 | Note 66 ch8, velocity 3 |
| TONEPLAY: Right PAD 4 | Note 67 ch8 | Deck B: link the speeds of both decks on / off | Note 67 ch8, velocity 3 |
| TONEPLAY: Right PAD 5 | Note 68 ch8 | Deck B: recall effect chain 5 | Note 68 ch8, velocity 3 |
| TONEPLAY: Right PAD 6 | Note 69 ch8 | Deck B: recall effect chain 6 | Note 69 ch8, velocity 3 |
| TONEPLAY: Right PAD 7 | Note 70 ch8 | Deck B: recall effect chain 7 | Note 70 ch8, velocity 3 |
| TONEPLAY: Right PAD 8 | Note 71 ch8 | Deck B: recall effect chain 8 | Note 71 ch8, velocity 3 |

### Left FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Left PAD 1 | Note 80 ch7 | Recall snapshot 1 | Note 80 ch7, velocity 124 |
| FX: Left PAD 2 | Note 81 ch7 | Recall snapshot 2 | Note 81 ch7, velocity 124 |
| FX: Left PAD 3 | Note 82 ch7 | Recall snapshot 3 | Note 82 ch7, velocity 124 |
| FX: Left PAD 4 | Note 83 ch7 | Recall snapshot 4 | Note 83 ch7, velocity 124 |
| FX: Left PAD 5 | Note 84 ch7 | Recall snapshot 5 | Note 84 ch7, velocity 124 |
| FX: Left PAD 6 | Note 85 ch7 | Recall snapshot 6 | Note 85 ch7, velocity 124 |
| FX: Left PAD 7 | Note 86 ch7 | Recall snapshot 7 | Note 86 ch7, velocity 124 |
| FX: Left PAD 8 | Note 87 ch7 | Recall snapshot 8 | Note 87 ch7, velocity 124 |

### Right FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Right PAD 1 | Note 80 ch8 | Auto-cut mode: cut | Note 80 ch8, velocity 124 |
| FX: Right PAD 2 | Note 81 ch8 | Auto-cut mode: fade | Note 81 ch8, velocity 124 |
| FX: Right PAD 3 | Note 82 ch8 | Auto-cut mode: alternate | Note 82 ch8, velocity 124 |
| FX: Right PAD 4 | Note 83 ch8 | Audio triggers the transition on / off | Note 83 ch8, velocity 124 |
| FX: Right PAD 5 | Note 84 ch8 | Autopilot on / off | Note 84 ch8, velocity 124 |
| FX: Right PAD 6 | Note 85 ch8 | TRIGGER: presets wait for TAKE on / off | Note 85 ch8, velocity 124 |
| FX: Right PAD 7 | Note 86 ch8 | Tempo back to automatic | Note 86 ch8, velocity 124 |
| FX: Right PAD 8 | Note 87 ch8 | Go to the other deck (hold) | Note 87 ch8, velocity 124 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 5 ch5 | Deck A: all effects off | Note 5 ch5, velocity 127 |
| SHIFT + Left CUE | Note 6 ch5 | Deck A: playlist on / off | Note 6 ch5, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 7 ch5 | Deck A: chroma key on / off | Note 7 ch5, velocity 127 |
| SHIFT + Left FX ON | Note 0 ch5 | Deck A: hard cuts for the AUTO row on / off | Note 0 ch5, velocity 127 |
| SHIFT + Left Q | Note 2 ch5 | Deck A: bypass effect 1 (hold) | Note 2 ch5, velocity 127 |
| SHIFT + Left SLIP | Note 1 ch5 | Deck A: bypass effect 2 (hold) | Note 1 ch5, velocity 127 |
| SHIFT + Left IN | Note 9 ch5 | Deck A: bypass effect 3 (hold) | Note 9 ch5, velocity 127 |
| SHIFT + Left OUT | Note 10 ch5 | Deck A: bypass effect 4 (hold) | Note 10 ch5, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 5 ch6 | Deck B: all effects off | Note 5 ch6, velocity 127 |
| SHIFT + Right CUE | Note 6 ch6 | Deck B: playlist on / off | Note 6 ch6, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 7 ch6 | Deck B: chroma key on / off | Note 7 ch6, velocity 127 |
| SHIFT + Right FX ON | Note 0 ch6 | Deck B: hard cuts for the AUTO row on / off | Note 0 ch6, velocity 127 |
| SHIFT + Right Q | Note 2 ch6 | Deck B: bypass effect 1 (hold) | Note 2 ch6, velocity 127 |
| SHIFT + Right SLIP | Note 1 ch6 | Deck B: bypass effect 2 (hold) | Note 1 ch6, velocity 127 |
| SHIFT + Right IN | Note 9 ch6 | Deck B: bypass effect 3 (hold) | Note 9 ch6, velocity 127 |
| SHIFT + Right OUT | Note 10 ch6 | Deck B: bypass effect 4 (hold) | Note 10 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, built from the Inpulse 300 and checked against djay Pro's; github.com/openwave-studio/opendj (GPL-2.0-or-later).
