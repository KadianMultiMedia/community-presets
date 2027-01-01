# Hercules DJControl Inpulse 200 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 82 mappings, plus 8 preset launching pads. 68 controls echo. Not yet tried on a real Hercules DJControl Inpulse 200.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Inpulse 200.

## Preset launching

Deck A: notes 0 to 3 ch7. Deck B: notes 0 to 3 ch8. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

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
| Left GAIN | CC 5 ch2 | Deck A: effect 2 mix | none |
| Left HIGH | CC 4 ch2 | Deck A: hue of the reds | none |
| Left LOW | CC 2 ch2 | Deck A: hue of the blues | none |
| Left FILTER | CC 1 ch2 | Deck A: effect 1 mix | none |
| Left TEMPO | CC 8 ch2 | Deck A: preset speed | none |
| Left VOLUME | CC 0 ch2 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right GAIN | CC 5 ch3 | Deck B: effect 2 mix | none |
| Right HIGH | CC 4 ch3 | Deck B: hue of the reds | none |
| Right LOW | CC 2 ch3 | Deck B: hue of the blues | none |
| Right FILTER | CC 1 ch3 | Deck B: effect 1 mix | none |
| Right TEMPO | CC 8 ch3 | Deck B: preset speed | none |
| Right VOLUME | CC 0 ch3 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 0 ch1 | Next page of presets | Note 0 ch1, velocity 127 |
| BROWSE | CC 1 ch1 | Scroll the preset list | none |
| ASSISTANT | Note 3 ch1 | Random colours on both decks | Note 3 ch1, velocity 127 |
| CROSSFADER | CC 0 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 13 ch2 | Deck A: random colours | Note 13 ch2, velocity 127 |
| Left VINYL | Note 3 ch2 | Deck A: hard cuts, no blend between presets on / off | Note 3 ch2, velocity 127 |
| Left LOOP IN | Note 9 ch2 | Deck A: half speed on / off | Note 9 ch2, velocity 127 |
| Left LOOP OUT | Note 10 ch2 | Deck A: double speed on / off | Note 10 ch2, velocity 127 |
| Left PFL | Note 12 ch2 | Cut to deck A | Note 12 ch2, velocity 127 |
| Left SYNC | Note 5 ch2 | Deck A: random preset | Note 5 ch2, velocity 127 |
| Left CUE | Note 6 ch2 | Deck A: previous preset | Note 6 ch2, velocity 127 |
| Left PLAY/PAUSE | Note 7 ch2 | Deck A: next preset | Note 7 ch2, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 13 ch3 | Deck B: random colours | Note 13 ch3, velocity 127 |
| Right VINYL | Note 3 ch3 | Deck B: hard cuts, no blend between presets on / off | Note 3 ch3, velocity 127 |
| Right PFL | Note 12 ch3 | Cut to deck B | Note 12 ch3, velocity 127 |
| Right LOOP IN | Note 9 ch3 | Deck B: half speed on / off | Note 9 ch3, velocity 127 |
| Right LOOP OUT | Note 10 ch3 | Deck B: double speed on / off | Note 10 ch3, velocity 127 |
| Right SYNC | Note 5 ch3 | Deck B: random preset | Note 5 ch3, velocity 127 |
| Right CUE | Note 6 ch3 | Deck B: previous preset | Note 6 ch3, velocity 127 |
| Right PLAY/PAUSE | Note 7 ch3 | Deck B: next preset | Note 7 ch3, velocity 127 |

### Left ROLL pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL: Left PAD 1 | Note 16 ch7 | Deck A: effect 1 on / off | Note 16 ch7, velocity 127 |
| ROLL: Left PAD 2 | Note 17 ch7 | Deck A: effect 2 on / off | Note 17 ch7, velocity 127 |
| ROLL: Left PAD 3 | Note 18 ch7 | Deck A: effect 3 on / off | Note 18 ch7, velocity 127 |
| ROLL: Left PAD 4 | Note 19 ch7 | Deck A: effect 4 on / off | Note 19 ch7, velocity 127 |

### Right ROLL pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ROLL: Right PAD 1 | Note 16 ch8 | Deck B: effect 1 on / off | Note 16 ch8, velocity 127 |
| ROLL: Right PAD 2 | Note 17 ch8 | Deck B: effect 2 on / off | Note 17 ch8, velocity 127 |
| ROLL: Right PAD 3 | Note 18 ch8 | Deck B: effect 3 on / off | Note 18 ch8, velocity 127 |
| ROLL: Right PAD 4 | Note 19 ch8 | Deck B: effect 4 on / off | Note 19 ch8, velocity 127 |

### Left FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Left PAD 1 | Note 32 ch7 | Strobe (hold) | Note 32 ch7, velocity 127 |
| FX: Left PAD 2 | Note 33 ch7 | One flash | Note 33 ch7, velocity 127 |
| FX: Left PAD 3 | Note 34 ch7 | Blackout (hold) | Note 34 ch7, velocity 127 |
| FX: Left PAD 4 | Note 35 ch7 | One blackout | Note 35 ch7, velocity 127 |

### Right FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX: Right PAD 1 | Note 32 ch8 | Cut to the other deck | Note 32 ch8, velocity 127 |
| FX: Right PAD 2 | Note 33 ch8 | Fade to the other deck | Note 33 ch8, velocity 127 |
| FX: Right PAD 3 | Note 34 ch8 | Crossfader to the middle | Note 34 ch8, velocity 127 |
| FX: Right PAD 4 | Note 35 ch8 | TAKE the waiting preset | Note 35 ch8, velocity 127 |

### Left SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Left PAD 1 | Note 48 ch7 | Deck A: mirror horizontal on / off | Note 48 ch7, velocity 127 |
| SAMPLER: Left PAD 2 | Note 49 ch7 | Deck A: mirror vertical on / off | Note 49 ch7, velocity 127 |
| SAMPLER: Left PAD 3 | Note 50 ch7 | Deck A: flip horizontal on / off | Note 50 ch7, velocity 127 |
| SAMPLER: Left PAD 4 | Note 51 ch7 | Deck A: flip vertical on / off | Note 51 ch7, velocity 127 |

### Right SAMPLER pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER: Right PAD 1 | Note 48 ch8 | Deck B: mirror horizontal on / off | Note 48 ch8, velocity 127 |
| SAMPLER: Right PAD 2 | Note 49 ch8 | Deck B: mirror vertical on / off | Note 49 ch8, velocity 127 |
| SAMPLER: Right PAD 3 | Note 50 ch8 | Deck B: flip horizontal on / off | Note 50 ch8, velocity 127 |
| SAMPLER: Right PAD 4 | Note 51 ch8 | Deck B: flip vertical on / off | Note 51 ch8, velocity 127 |

### Left FX with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX pads + SHIFT: Left PAD 1 | Note 40 ch7 | Deck A: recall effect chain 1 | Note 40 ch7, velocity 127 |
| FX pads + SHIFT: Left PAD 2 | Note 41 ch7 | Deck A: recall effect chain 2 | Note 41 ch7, velocity 127 |
| FX pads + SHIFT: Left PAD 3 | Note 42 ch7 | Deck A: recall effect chain 3 | Note 42 ch7, velocity 127 |
| FX pads + SHIFT: Left PAD 4 | Note 43 ch7 | Deck A: recall effect chain 4 | Note 43 ch7, velocity 127 |

### Right FX with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX pads + SHIFT: Right PAD 1 | Note 40 ch8 | Deck B: recall effect chain 1 | Note 40 ch8, velocity 127 |
| FX pads + SHIFT: Right PAD 2 | Note 41 ch8 | Deck B: recall effect chain 2 | Note 41 ch8, velocity 127 |
| FX pads + SHIFT: Right PAD 3 | Note 42 ch8 | Deck B: recall effect chain 3 | Note 42 ch8, velocity 127 |
| FX pads + SHIFT: Right PAD 4 | Note 43 ch8 | Deck B: recall effect chain 4 | Note 43 ch8, velocity 127 |

### Left SAMPLER with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER pads + SHIFT: Left PAD 1 | Note 56 ch7 | Recall snapshot 1 | Note 56 ch7, velocity 127 |
| SAMPLER pads + SHIFT: Left PAD 2 | Note 57 ch7 | Recall snapshot 2 | Note 57 ch7, velocity 127 |
| SAMPLER pads + SHIFT: Left PAD 3 | Note 58 ch7 | Recall snapshot 3 | Note 58 ch7, velocity 127 |
| SAMPLER pads + SHIFT: Left PAD 4 | Note 59 ch7 | Recall snapshot 4 | Note 59 ch7, velocity 127 |

### Right SAMPLER with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLER pads + SHIFT: Right PAD 1 | Note 56 ch8 | Auto-cut mode: cut | Note 56 ch8, velocity 127 |
| SAMPLER pads + SHIFT: Right PAD 2 | Note 57 ch8 | Auto-cut mode: fade | Note 57 ch8, velocity 127 |
| SAMPLER pads + SHIFT: Right PAD 3 | Note 58 ch8 | Auto-cut mode: alternate | Note 58 ch8, velocity 127 |
| SAMPLER pads + SHIFT: Right PAD 4 | Note 59 ch8 | Audio triggers the transition on / off | Note 59 ch8, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 5 ch5 | Deck A: random presets, by itself | Note 5 ch5, velocity 127 |
| SHIFT + Left CUE | Note 6 ch5 | Deck A: previous preset, by itself | Note 6 ch5, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 7 ch5 | Deck A: next preset, by itself | Note 7 ch5, velocity 127 |
| SHIFT + Left LOOP IN | Note 9 ch5 | Deck A: tile FX on / off | Note 9 ch5, velocity 127 |
| SHIFT + Left LOOP OUT | Note 10 ch5 | Deck A: play the frames backwards (hold) | Note 10 ch5, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 5 ch6 | Deck B: random presets, by itself | Note 5 ch6, velocity 127 |
| SHIFT + Right CUE | Note 6 ch6 | Deck B: previous preset, by itself | Note 6 ch6, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 7 ch6 | Deck B: next preset, by itself | Note 7 ch6, velocity 127 |
| SHIFT + Right LOOP IN | Note 9 ch6 | Deck B: tile FX on / off | Note 9 ch6, velocity 127 |
| SHIFT + Right LOOP OUT | Note 10 ch6 | Deck B: play the frames backwards (hold) | Note 10 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, checked against Hercules' MIDI command list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
