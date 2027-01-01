# Pioneer DJ DDJ-ERGO mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 110 mappings, plus 8 preset launching pads. 79 controls echo. Not yet tried on a real Pioneer DJ DDJ-ERGO.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-ERGO.

## Preset launching

Deck A: notes 46 to 49 ch1. Deck B: notes 46 to 49 ch2. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TRIM | CC 3 ch7 | Deck A: 3D FX mix | none |
| Left HI | CC 7 ch7 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch7 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch7 | Deck A: hue of the blues | none |
| Left FILTER, press | Note 116 ch7 | Deck A: hue back to default | none |
| Left FILTER | CC 27 ch7 | Deck A: hue | none |
| CHANNEL FADER (1) | CC 19 ch7 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TRIM | CC 4 ch7 | Deck B: 3D FX mix | none |
| Right HI | CC 8 ch7 | Deck B: hue of the reds | none |
| Right MID | CC 12 ch7 | Deck B: hue of the greens | none |
| Right LOW | CC 16 ch7 | Deck B: hue of the blues | none |
| Right FILTER, press | Note 117 ch7 | Deck B: hue back to default | none |
| Right FILTER | CC 28 ch7 | Deck B: hue | none |
| CHANNEL FADER (2) | CC 21 ch7 | Deck B: opacity | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX1-1 | CC 2 ch5 | Deck A: effect 1 mix | none |
| Left FX1-2 | CC 4 ch5 | Deck A: effect 2 mix | none |
| Left FX1-3 | CC 6 ch5 | Deck A: effect 3 mix | none |
| Left BEATS | CC 0 ch5 | Deck A: effect 4 mix | none |
| Left AUTO LOOP, press | Note 20 ch1 | Deck A: tile copies across back to default | none |
| Left AUTO LOOP | CC 19 ch1 | Deck A: tile copies across | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX2-1 | CC 2 ch6 | Deck B: effect 1 mix | none |
| Right FX2-2 | CC 4 ch6 | Deck B: effect 2 mix | none |
| Right FX2-3 | CC 6 ch6 | Deck B: effect 3 mix | none |
| Right BEATS | CC 0 ch6 | Deck B: effect 4 mix | none |
| Right AUTO LOOP, press | Note 20 ch2 | Deck B: tile copies across back to default | none |
| Right AUTO LOOP | CC 19 ch2 | Deck B: tile copies across | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| PREVIEW | Note 101 ch7 | Cut to the other deck | Note 101 ch7, velocity 127 |
| SAMPLER VOLUME | CC 68 ch1 | Transition ramp time | none |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left ON (1) | Note 71 ch5 | Deck A: effect 2 on / off | Note 71 ch5, velocity 127 |
| Left ON (2) | Note 72 ch5 | Deck A: effect 3 on / off | Note 72 ch5, velocity 127 |
| Left ON (3) | Note 73 ch5 | Deck A: effect 4 on / off | Note 73 ch5, velocity 127 |
| Left TAP | Note 67 ch5 | Deck A: tile FX on / off | Note 67 ch5, velocity 127 |
| Left LOOP IN | Note 16 ch1 | Deck A: half speed on / off | Note 16 ch1, velocity 127 |
| Left LOOP OUT | Note 17 ch1 | Deck A: double speed on / off | Note 17 ch1, velocity 127 |
| Left VINYL | Note 21 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 21 ch1, velocity 127 |
| Left KEY LOCK | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left FX1 | Note 76 ch7 | Deck A: mirror horizontal on / off | Note 76 ch7, velocity 127 |
| Left FX2 | Note 80 ch7 | Deck A: play the frames backwards (hold) | Note 80 ch7, velocity 127 |
| Left CUE (2) | Note 84 ch7 | Deck A: previous preset | Note 84 ch7, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left CUE (1) | Note 12 ch1 | Deck A: effect 1 on / off | Note 12 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right ON (1) | Note 71 ch6 | Deck B: effect 4 on / off | Note 71 ch6, velocity 127 |
| Right ON (2) | Note 72 ch6 | Deck B: effect 3 on / off | Note 72 ch6, velocity 127 |
| Right ON (3) | Note 73 ch6 | Deck B: effect 2 on / off | Note 73 ch6, velocity 127 |
| Right TAP | Note 67 ch6 | Deck B: tile FX on / off | Note 67 ch6, velocity 127 |
| Right LOOP IN | Note 16 ch2 | Deck B: half speed on / off | Note 16 ch2, velocity 127 |
| Right LOOP OUT | Note 17 ch2 | Deck B: double speed on / off | Note 17 ch2, velocity 127 |
| Right VINYL | Note 21 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 21 ch2, velocity 127 |
| Right KEY LOCK | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right FX1 | Note 77 ch7 | Deck B: mirror horizontal on / off | Note 77 ch7, velocity 127 |
| Right FX2 | Note 81 ch7 | Deck B: play the frames backwards (hold) | Note 81 ch7, velocity 127 |
| Right CUE (2) | Note 85 ch7 | Deck B: previous preset | Note 85 ch7, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right CUE (1) | Note 12 ch2 | Deck B: effect 1 on / off | Note 12 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 60 ch1 | Deck A: speed follows the tempo on / off | Note 60 ch1, velocity 127 |
| Sampler: Left PAD 2 | Note 62 ch1 | Deck A: play the animation backwards (hold) | Note 62 ch1, velocity 127 |
| Sampler: Left PAD 3 | Note 64 ch1 | Deck A: 3D FX on / off | Note 64 ch1, velocity 127 |
| Sampler: Left PAD 4 | Note 66 ch1 | Deck A: edge detect on / off | Note 66 ch1, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 60 ch2 | Deck B: speed follows the tempo on / off | Note 60 ch2, velocity 127 |
| Sampler: Right PAD 2 | Note 62 ch2 | Deck B: play the animation backwards (hold) | Note 62 ch2, velocity 127 |
| Sampler: Right PAD 3 | Note 64 ch2 | Deck B: 3D FX on / off | Note 64 ch2, velocity 127 |
| Sampler: Right PAD 4 | Note 66 ch2 | Deck B: edge detect on / off | Note 66 ch2, velocity 127 |

### Left Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Left PAD 1 | Note 95 ch1 | Strobe (hold) | Note 95 ch1, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 2 | Note 96 ch1 | One flash | Note 96 ch1, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 3 | Note 97 ch1 | Blackout (hold) | Note 97 ch1, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 4 | Note 98 ch1 | One blackout | Note 98 ch1, velocity 127 |

### Right Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Right PAD 1 | Note 95 ch2 | Deck B: chroma key on / off | Note 95 ch2, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 2 | Note 96 ch2 | Fade to the other deck | Note 96 ch2, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 3 | Note 97 ch2 | Crossfader to the middle | Note 97 ch2, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 4 | Note 98 ch2 | TAKE the waiting preset | Note 98 ch2, velocity 127 |

### Left Sampler with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler pads + SHIFT: Left PAD 1 | Note 61 ch1 | Deck A: flip horizontal on / off | Note 61 ch1, velocity 127 |
| Sampler pads + SHIFT: Left PAD 2 | Note 63 ch1 | Deck A: mirror vertical on / off | Note 63 ch1, velocity 127 |
| Sampler pads + SHIFT: Left PAD 3 | Note 65 ch1 | Deck A: jump to a random frame | Note 65 ch1, velocity 127 |
| Sampler pads + SHIFT: Left PAD 4 | Note 67 ch1 | Deck A: flip vertical on / off | Note 67 ch1, velocity 127 |

### Right Sampler with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler pads + SHIFT: Right PAD 1 | Note 61 ch2 | Deck B: flip horizontal on / off | Note 61 ch2, velocity 127 |
| Sampler pads + SHIFT: Right PAD 2 | Note 63 ch2 | Deck B: mirror vertical on / off | Note 63 ch2, velocity 127 |
| Sampler pads + SHIFT: Right PAD 3 | Note 65 ch2 | Deck B: jump to a random frame | Note 65 ch2, velocity 127 |
| Sampler pads + SHIFT: Right PAD 4 | Note 67 ch2 | Deck B: flip vertical on / off | Note 67 ch2, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD | Note 88 ch7 | Deck A: empty the deck | Note 88 ch7, velocity 127 |
| SHIFT + Left SYNC | Note 92 ch1 | Deck A: random presets, by itself | Note 92 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: previous preset, by itself | Note 72 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: next preset, by itself | Note 71 ch1, velocity 127 |
| SHIFT + Left ON (1) | Note 99 ch5 | Deck A: luma key on / off | Note 99 ch5, velocity 127 |
| SHIFT + Left ON (2) | Note 100 ch5 | Deck A: recall effect chain 1 | Note 100 ch5, velocity 127 |
| SHIFT + Left ON (3) | Note 101 ch5 | Deck A: recall effect chain 2 | Note 101 ch5, velocity 127 |
| SHIFT + Left TAP | Note 64 ch5 | Deck A: recall effect chain 3 | Note 64 ch5, velocity 127 |
| SHIFT + Left LOOP IN | Note 76 ch1 | Deck A: recall effect chain 4 | Note 76 ch1, velocity 127 |
| SHIFT + Left LOOP OUT | Note 77 ch1 | Deck A: all effects off | Note 77 ch1, velocity 127 |
| SHIFT + Left KEY LOCK | Note 27 ch1 | Deck A: playlist on / off | Note 27 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD | Note 89 ch7 | Deck B: empty the deck | Note 89 ch7, velocity 127 |
| SHIFT + Right SYNC | Note 92 ch2 | Deck B: random presets, by itself | Note 92 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: previous preset, by itself | Note 72 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: next preset, by itself | Note 71 ch2, velocity 127 |
| SHIFT + Right ON (1) | Note 99 ch6 | Deck B: recall effect chain 2 | Note 99 ch6, velocity 127 |
| SHIFT + Right ON (2) | Note 100 ch6 | Deck B: recall effect chain 1 | Note 100 ch6, velocity 127 |
| SHIFT + Right ON (3) | Note 101 ch6 | Deck B: luma key on / off | Note 101 ch6, velocity 127 |
| SHIFT + Right TAP | Note 64 ch6 | Deck B: recall effect chain 3 | Note 64 ch6, velocity 127 |
| SHIFT + Right LOOP IN | Note 76 ch2 | Deck B: recall effect chain 4 | Note 76 ch2, velocity 127 |
| SHIFT + Right LOOP OUT | Note 77 ch2 | Deck B: all effects off | Note 77 ch2, velocity 127 |
| SHIFT + Right KEY LOCK | Note 27 ch2 | Deck B: playlist on / off | Note 27 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + PREVIEW | Note 102 ch7 | Invert the picture (hold) | Note 102 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from rekordbox's own mapping; github.com/openwave-studio/opendj (GPL-2.0-or-later).
