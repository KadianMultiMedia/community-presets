# Hercules DJControl Mix Ultra mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 110 mappings, plus 16 preset launching pads. 96 controls echo. Not yet tried on a real Hercules DJControl Mix Ultra.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Mix Ultra.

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
| Left HIGH · GAIN | CC 4 ch2 | Deck A: hue of the reds | none |
| Left TEMPO | CC 8 ch2 | Deck A: preset speed | none |
| Left MID | CC 3 ch2 | Deck A: hue of the greens | none |
| Left LOW | CC 2 ch2 | Deck A: hue of the blues | none |
| Left FILTER | CC 1 ch2 | Deck A: effect 1 mix | none |
| Left VOLUME | CC 0 ch2 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HIGH · GAIN | CC 4 ch3 | Deck B: hue of the reds | none |
| Right TEMPO | CC 8 ch3 | Deck B: preset speed | none |
| Right MID | CC 3 ch3 | Deck B: hue of the greens | none |
| Right LOW | CC 2 ch3 | Deck B: hue of the blues | none |
| Right FILTER | CC 1 ch3 | Deck B: effect 1 mix | none |
| Right VOLUME | CC 0 ch3 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSER, press | Note 0 ch1 | Next page of presets | Note 0 ch1, velocity 127 |
| BROWSER | CC 1 ch1 | Scroll the preset list | none |
| NEURAL MIX | Note 1 ch1 | Cut to the other deck | Note 1 ch1, velocity 127 |
| CROSSFADER | CC 0 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 13 ch2 | Deck A: random colours | Note 13 ch2, velocity 127 |
| Left HEADPHONE CUE | Note 12 ch2 | Cut to deck A | Note 12 ch2, velocity 127 |
| Left SYNC | Note 5 ch2 | Deck A: random preset | Note 5 ch2, velocity 127 |
| Left CUE | Note 6 ch2 | Deck A: previous preset | Note 6 ch2, velocity 127 |
| Left PLAY/PAUSE | Note 7 ch2 | Deck A: next preset | Note 7 ch2, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 13 ch3 | Deck B: random colours | Note 13 ch3, velocity 127 |
| Right HEADPHONE CUE | Note 12 ch3 | Cut to deck B | Note 12 ch3, velocity 127 |
| Right SYNC | Note 5 ch3 | Deck B: random preset | Note 5 ch3, velocity 127 |
| Right CUE | Note 6 ch3 | Deck B: previous preset | Note 6 ch3, velocity 127 |
| Right PLAY/PAUSE | Note 7 ch3 | Deck B: next preset | Note 7 ch3, velocity 127 |

### Left LOOP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOOP: Left PAD 1 | Note 16 ch7 | Deck A: effect 1 on / off | Note 16 ch7, velocity 116 |
| LOOP: Left PAD 2 | Note 17 ch7 | Deck A: effect 2 on / off | Note 17 ch7, velocity 116 |
| LOOP: Left PAD 3 | Note 18 ch7 | Deck A: effect 3 on / off | Note 18 ch7, velocity 116 |
| LOOP: Left PAD 4 | Note 19 ch7 | Deck A: effect 4 on / off | Note 19 ch7, velocity 116 |
| LOOP: Left PAD 5 | Note 20 ch7 | Deck A: tile FX on / off | Note 20 ch7, velocity 116 |
| LOOP: Left PAD 6 | Note 21 ch7 | Deck A: 3D FX on / off | Note 21 ch7, velocity 116 |
| LOOP: Left PAD 7 | Note 22 ch7 | Deck A: edge detect on / off | Note 22 ch7, velocity 116 |
| LOOP: Left PAD 8 | Note 23 ch7 | Deck A: luma key on / off | Note 23 ch7, velocity 116 |

### Right LOOP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LOOP: Right PAD 1 | Note 16 ch8 | Deck B: effect 1 on / off | Note 16 ch8, velocity 3 |
| LOOP: Right PAD 2 | Note 17 ch8 | Deck B: effect 2 on / off | Note 17 ch8, velocity 3 |
| LOOP: Right PAD 3 | Note 18 ch8 | Deck B: effect 3 on / off | Note 18 ch8, velocity 3 |
| LOOP: Right PAD 4 | Note 19 ch8 | Deck B: effect 4 on / off | Note 19 ch8, velocity 3 |
| LOOP: Right PAD 5 | Note 20 ch8 | Deck B: tile FX on / off | Note 20 ch8, velocity 3 |
| LOOP: Right PAD 6 | Note 21 ch8 | Deck B: 3D FX on / off | Note 21 ch8, velocity 3 |
| LOOP: Right PAD 7 | Note 22 ch8 | Deck B: edge detect on / off | Note 22 ch8, velocity 3 |
| LOOP: Right PAD 8 | Note 23 ch8 | Deck B: luma key on / off | Note 23 ch8, velocity 3 |

### Left FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Left PAD 1 | Note 32 ch7 | Strobe (hold) | Note 32 ch7, velocity 99 |
| FX: Left PAD 2 | Note 33 ch7 | One flash | Note 33 ch7, velocity 99 |
| FX: Left PAD 3 | Note 34 ch7 | Blackout (hold) | Note 34 ch7, velocity 99 |
| FX: Left PAD 4 | Note 35 ch7 | One blackout | Note 35 ch7, velocity 99 |
| FX: Left PAD 5 | Note 36 ch7 | Invert the picture (hold) | Note 36 ch7, velocity 99 |
| FX: Left PAD 6 | Note 37 ch7 | Tap the tempo | Note 37 ch7, velocity 124 |
| FX: Left PAD 7 | Note 38 ch7 | Random colours on both decks | Note 38 ch7, velocity 124 |

### Right FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Right PAD 1 | Note 32 ch8 | Deck B: half speed on / off | Note 32 ch8, velocity 3 |
| FX: Right PAD 2 | Note 33 ch8 | Fade to the other deck | Note 33 ch8, velocity 124 |
| FX: Right PAD 3 | Note 34 ch8 | Crossfader to the middle | Note 34 ch8, velocity 124 |
| FX: Right PAD 4 | Note 35 ch8 | TAKE the waiting preset | Note 35 ch8, velocity 124 |
| FX: Right PAD 5 | Note 36 ch8 | Previous blend mode | Note 36 ch8, velocity 124 |
| FX: Right PAD 6 | Note 37 ch8 | Next blend mode | Note 37 ch8, velocity 124 |
| FX: Right PAD 7 | Note 38 ch8 | Auto-cut half as often | Note 38 ch8, velocity 124 |

### Left NEURAL MIX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| NEURAL MIX: Left PAD 1 | Note 48 ch7 | Deck A: mirror horizontal on / off | Note 48 ch7, velocity 116 |
| NEURAL MIX: Left PAD 2 | Note 49 ch7 | Deck A: mirror vertical on / off | Note 49 ch7, velocity 116 |
| NEURAL MIX: Left PAD 3 | Note 50 ch7 | Deck A: flip horizontal on / off | Note 50 ch7, velocity 116 |
| NEURAL MIX: Left PAD 4 | Note 51 ch7 | Deck A: flip vertical on / off | Note 51 ch7, velocity 116 |
| NEURAL MIX: Left PAD 5 | Note 52 ch7 | Deck A: play the frames backwards (hold) | Note 52 ch7, velocity 116 |
| NEURAL MIX: Left PAD 6 | Note 53 ch7 | Deck A: play the animation backwards (hold) | Note 53 ch7, velocity 116 |
| NEURAL MIX: Left PAD 7 | Note 54 ch7 | Deck A: jump to a random frame | Note 54 ch7, velocity 116 |
| NEURAL MIX: Left PAD 8 | Note 55 ch7 | Deck A: hard cuts, no blend between presets on / off | Note 55 ch7, velocity 116 |

### Right NEURAL MIX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| NEURAL MIX: Right PAD 1 | Note 48 ch8 | Deck B: mirror horizontal on / off | Note 48 ch8, velocity 3 |
| NEURAL MIX: Right PAD 2 | Note 49 ch8 | Deck B: mirror vertical on / off | Note 49 ch8, velocity 3 |
| NEURAL MIX: Right PAD 3 | Note 50 ch8 | Deck B: flip horizontal on / off | Note 50 ch8, velocity 3 |
| NEURAL MIX: Right PAD 4 | Note 51 ch8 | Deck B: flip vertical on / off | Note 51 ch8, velocity 3 |
| NEURAL MIX: Right PAD 5 | Note 52 ch8 | Deck B: play the frames backwards (hold) | Note 52 ch8, velocity 3 |
| NEURAL MIX: Right PAD 6 | Note 53 ch8 | Deck B: play the animation backwards (hold) | Note 53 ch8, velocity 3 |
| NEURAL MIX: Right PAD 7 | Note 54 ch8 | Deck B: jump to a random frame | Note 54 ch8, velocity 3 |
| NEURAL MIX: Right PAD 8 | Note 55 ch8 | Deck B: hard cuts, no blend between presets on / off | Note 55 ch8, velocity 3 |

### Left BOUNCE LOOP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BOUNCE LOOP: Left PAD 1 | Note 80 ch7 | Deck A: recall effect chain 1 | Note 80 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 2 | Note 81 ch7 | Deck A: recall effect chain 2 | Note 81 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 3 | Note 82 ch7 | Deck A: recall effect chain 3 | Note 82 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 4 | Note 83 ch7 | Deck A: recall effect chain 4 | Note 83 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 5 | Note 84 ch7 | Deck A: recall effect chain 5 | Note 84 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 6 | Note 85 ch7 | Deck A: recall effect chain 6 | Note 85 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 7 | Note 86 ch7 | Deck A: recall effect chain 7 | Note 86 ch7, velocity 116 |
| BOUNCE LOOP: Left PAD 8 | Note 87 ch7 | Deck A: recall effect chain 8 | Note 87 ch7, velocity 116 |

### Right BOUNCE LOOP pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BOUNCE LOOP: Right PAD 1 | Note 80 ch8 | Deck B: recall effect chain 1 | Note 80 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 2 | Note 81 ch8 | Deck B: recall effect chain 2 | Note 81 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 3 | Note 82 ch8 | Deck B: recall effect chain 3 | Note 82 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 4 | Note 83 ch8 | Deck B: recall effect chain 4 | Note 83 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 5 | Note 84 ch8 | Deck B: recall effect chain 5 | Note 84 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 6 | Note 85 ch8 | Deck B: recall effect chain 6 | Note 85 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 7 | Note 86 ch8 | Deck B: recall effect chain 7 | Note 86 ch8, velocity 3 |
| BOUNCE LOOP: Right PAD 8 | Note 87 ch8 | Deck B: recall effect chain 8 | Note 87 ch8, velocity 3 |

### Left SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Left PAD 1 | Note 112 ch7 | Recall snapshot 1 | Note 112 ch7, velocity 124 |
| SAMPLER: Left PAD 2 | Note 113 ch7 | Recall snapshot 2 | Note 113 ch7, velocity 124 |
| SAMPLER: Left PAD 3 | Note 114 ch7 | Recall snapshot 3 | Note 114 ch7, velocity 124 |
| SAMPLER: Left PAD 4 | Note 115 ch7 | Recall snapshot 4 | Note 115 ch7, velocity 124 |
| SAMPLER: Left PAD 5 | Note 116 ch7 | Recall snapshot 5 | Note 116 ch7, velocity 124 |
| SAMPLER: Left PAD 6 | Note 117 ch7 | Recall snapshot 6 | Note 117 ch7, velocity 124 |
| SAMPLER: Left PAD 7 | Note 118 ch7 | Recall snapshot 7 | Note 118 ch7, velocity 124 |
| SAMPLER: Left PAD 8 | Note 119 ch7 | Recall snapshot 8 | Note 119 ch7, velocity 124 |

### Right SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Right PAD 1 | Note 112 ch8 | Auto-cut mode: cut | Note 112 ch8, velocity 124 |
| SAMPLER: Right PAD 2 | Note 113 ch8 | Auto-cut mode: fade | Note 113 ch8, velocity 124 |
| SAMPLER: Right PAD 3 | Note 114 ch8 | Auto-cut mode: alternate | Note 114 ch8, velocity 124 |
| SAMPLER: Right PAD 4 | Note 115 ch8 | Audio triggers the transition on / off | Note 115 ch8, velocity 124 |
| SAMPLER: Right PAD 5 | Note 116 ch8 | Autopilot on / off | Note 116 ch8, velocity 124 |
| SAMPLER: Right PAD 6 | Note 117 ch8 | TRIGGER: presets wait for TAKE on / off | Note 117 ch8, velocity 124 |
| SAMPLER: Right PAD 7 | Note 118 ch8 | Tempo back to automatic | Note 118 ch8, velocity 124 |
| SAMPLER: Right PAD 8 | Note 119 ch8 | Go to the other deck (hold) | Note 119 ch8, velocity 124 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 5 ch5 | Deck A: random presets, by itself | Note 5 ch5, velocity 127 |
| SHIFT + Left CUE | Note 6 ch5 | Deck A: previous preset, by itself | Note 6 ch5, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 7 ch5 | Deck A: next preset, by itself | Note 7 ch5, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 5 ch6 | Deck B: random presets, by itself | Note 5 ch6, velocity 127 |
| SHIFT + Right CUE | Note 6 ch6 | Deck B: previous preset, by itself | Note 6 ch6, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 7 ch6 | Deck B: next preset, by itself | Note 7 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from the manual and the notes djay Pro uses; github.com/openwave-studio/opendj (GPL-2.0-or-later).
