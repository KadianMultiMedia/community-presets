# Hercules DJControl Jogvision mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 87 mappings, plus 8 preset launching pads. 72 controls echo. Not yet tried on a real Hercules DJControl Jogvision.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl Jogvision.

## Preset launching

Deck A: notes 16 to 19 ch1. Deck B: notes 16 to 19 ch2. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: FX / LOOP MODE, AIR FX, MULTI FX.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PITCH | CC 2 ch1 | Deck A: preset speed | none |
| Left DRY/WET · LOOP SIZE | CC 68 ch1 | Deck A: effect 1 mix | none |
| Left TREBLE | CC 3 ch1 | Deck A: hue of the reds | none |
| Left MEDIUM | CC 4 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 5 ch1 | Deck A: hue of the blues | none |
| Left VOLUME | CC 1 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right DRY/WET · LOOP SIZE | CC 68 ch2 | Deck B: effect 1 mix | none |
| Right PITCH | CC 2 ch2 | Deck B: preset speed | none |
| Right TREBLE | CC 3 ch2 | Deck B: hue of the reds | none |
| Right MEDIUM | CC 4 ch2 | Deck B: hue of the greens | none |
| Right BASS | CC 5 ch2 | Deck B: hue of the blues | none |
| Right VOLUME | CC 1 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| AIR CONTROL | CC 15 ch1 | Strobe rate per beat | none |
| BROWSER, press | Note 79 ch1 | Next page of presets | Note 79 ch1, velocity 127 |
| BROWSER | CC 78 ch1 | Scroll the preset list | none |
| VINYL | Note 70 ch1 | Cut to the other deck | Note 70 ch1, velocity 127 |
| VIEW | Note 71 ch1 | Fade to the other deck | Note 71 ch1, velocity 127 |
| LOAD PREPARE | Note 72 ch1 | TAKE the waiting preset | Note 72 ch1, velocity 127 |
| CROSSFADER | CC 0 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX1 · LOOP X½ | Note 0 ch1 | Deck A: half speed on / off | Note 0 ch1, velocity 127 |
| Left FX2 · LOOP ON | Note 1 ch1 | Deck A: speed follows the tempo on / off | Note 1 ch1, velocity 127 |
| Left FX3 · LOOP X2 | Note 2 ch1 | Deck A: effect 1 on / off | Note 2 ch1, velocity 127 |
| Left KEY-LOCK · SLIP | Note 52 ch1 | Deck A: play the animation backwards (hold) | Note 52 ch1, velocity 127 |
| Left LOAD A | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left CUE (PFL) | Note 51 ch1 | Cut to deck A | Note 51 ch1, velocity 127 |
| Left MODE | Note 87 ch1 | Deck A: effect 2 on / off | Note 87 ch1, velocity 127 |
| Left CUE | Note 49 ch1 | Deck A: previous preset | Note 49 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 50 ch1 | Deck A: next preset | Note 50 ch1, velocity 127 |
| Left SYNC | Note 48 ch1 | Deck A: random preset | Note 48 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX1 · LOOP X½ | Note 0 ch2 | Deck B: half speed on / off | Note 0 ch2, velocity 127 |
| Right FX2 · LOOP ON | Note 1 ch2 | Deck B: speed follows the tempo on / off | Note 1 ch2, velocity 127 |
| Right FX3 · LOOP X2 | Note 2 ch2 | Deck B: effect 1 on / off | Note 2 ch2, velocity 127 |
| Right KEY-LOCK · SLIP | Note 52 ch2 | Deck B: play the animation backwards (hold) | Note 52 ch2, velocity 127 |
| Right LOAD B | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right CUE (PFL) | Note 51 ch2 | Cut to deck B | Note 51 ch2, velocity 127 |
| Right MODE | Note 87 ch2 | Deck B: effect 2 on / off | Note 87 ch2, velocity 127 |
| Right CUE | Note 49 ch2 | Deck B: previous preset | Note 49 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 50 ch2 | Deck B: next preset | Note 50 ch2, velocity 127 |
| Right SYNC | Note 48 ch2 | Deck B: random preset | Note 48 ch2, velocity 127 |

### Left CUES 5-8 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUES 5-8: Left PAD 1 | Note 20 ch1 | Deck A: effect 3 on / off | Note 20 ch1, velocity 127 |
| CUES 5-8: Left PAD 2 | Note 21 ch1 | Deck A: effect 4 on / off | Note 21 ch1, velocity 127 |
| CUES 5-8: Left PAD 3 | Note 22 ch1 | Deck A: tile FX on / off | Note 22 ch1, velocity 127 |
| CUES 5-8: Left PAD 4 | Note 23 ch1 | Deck A: mirror horizontal on / off | Note 23 ch1, velocity 127 |

### Right CUES 5-8 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUES 5-8: Right PAD 1 | Note 20 ch2 | Deck B: effect 3 on / off | Note 20 ch2, velocity 127 |
| CUES 5-8: Right PAD 2 | Note 21 ch2 | Deck B: effect 4 on / off | Note 21 ch2, velocity 127 |
| CUES 5-8: Right PAD 3 | Note 22 ch2 | Deck B: tile FX on / off | Note 22 ch2, velocity 127 |
| CUES 5-8: Right PAD 4 | Note 23 ch2 | Deck B: mirror horizontal on / off | Note 23 ch2, velocity 127 |

### Left SAMPLES pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLES: Left PAD 1 | Note 32 ch1 | Strobe (hold) | Note 32 ch1, velocity 127 |
| SAMPLES: Left PAD 2 | Note 33 ch1 | One flash | Note 33 ch1, velocity 127 |
| SAMPLES: Left PAD 3 | Note 34 ch1 | Blackout (hold) | Note 34 ch1, velocity 127 |
| SAMPLES: Left PAD 4 | Note 35 ch1 | One blackout | Note 35 ch1, velocity 127 |

### Right SAMPLES pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLES: Right PAD 1 | Note 32 ch2 | Deck B: jump to a random frame | Note 32 ch2, velocity 127 |
| SAMPLES: Right PAD 2 | Note 33 ch2 | Deck B: luma key on / off | Note 33 ch2, velocity 127 |
| SAMPLES: Right PAD 3 | Note 34 ch2 | Crossfader to the middle | Note 34 ch2, velocity 127 |
| SAMPLES: Right PAD 4 | Note 35 ch2 | Deck B: link the speeds of both decks on / off | Note 35 ch2, velocity 127 |

### Left SAMPLE BANK pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLE BANK: Left PAD 1 | Note 36 ch1 | Deck A: play the frames backwards (hold) | Note 36 ch1, velocity 127 |
| SAMPLE BANK: Left PAD 2 | Note 37 ch1 | Deck A: mirror vertical on / off | Note 37 ch1, velocity 127 |
| SAMPLE BANK: Left PAD 3 | Note 38 ch1 | Deck A: flip horizontal on / off | Note 38 ch1, velocity 127 |
| SAMPLE BANK: Left PAD 4 | Note 39 ch1 | Deck A: flip vertical on / off | Note 39 ch1, velocity 127 |

### Right SAMPLE BANK pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SAMPLE BANK: Right PAD 1 | Note 36 ch2 | Deck B: play the frames backwards (hold) | Note 36 ch2, velocity 127 |
| SAMPLE BANK: Right PAD 2 | Note 37 ch2 | Deck B: mirror vertical on / off | Note 37 ch2, velocity 127 |
| SAMPLE BANK: Right PAD 3 | Note 38 ch2 | Deck B: flip horizontal on / off | Note 38 ch2, velocity 127 |
| SAMPLE BANK: Right PAD 4 | Note 39 ch2 | Deck B: flip vertical on / off | Note 39 ch2, velocity 127 |

### Left CUES 5-8 with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUES 5-8 pads + SHIFT: Left PAD 1 | Note 28 ch1 | Deck A: recall effect chain 1 | Note 28 ch1, velocity 127 |
| CUES 5-8 pads + SHIFT: Left PAD 2 | Note 29 ch1 | Deck A: recall effect chain 2 | Note 29 ch1, velocity 127 |
| CUES 5-8 pads + SHIFT: Left PAD 3 | Note 30 ch1 | Deck A: recall effect chain 3 | Note 30 ch1, velocity 127 |
| CUES 5-8 pads + SHIFT: Left PAD 4 | Note 31 ch1 | Deck A: recall effect chain 4 | Note 31 ch1, velocity 127 |

### Right CUES 5-8 with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUES 5-8 pads + SHIFT: Right PAD 1 | Note 28 ch2 | Deck B: recall effect chain 1 | Note 28 ch2, velocity 127 |
| CUES 5-8 pads + SHIFT: Right PAD 2 | Note 29 ch2 | Deck B: recall effect chain 2 | Note 29 ch2, velocity 127 |
| CUES 5-8 pads + SHIFT: Right PAD 3 | Note 30 ch2 | Deck B: recall effect chain 3 | Note 30 ch2, velocity 127 |
| CUES 5-8 pads + SHIFT: Right PAD 4 | Note 31 ch2 | Deck B: recall effect chain 4 | Note 31 ch2, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD A | Note 83 ch1 | Deck A: empty the deck | Note 83 ch1, velocity 127 |
| SHIFT + Left SYNC | Note 53 ch1 | Deck A: random presets, by itself | Note 53 ch1, velocity 127 |
| SHIFT + Left CUE | Note 54 ch1 | Deck A: previous preset, by itself | Note 54 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 55 ch1 | Deck A: next preset, by itself | Note 55 ch1, velocity 127 |
| SHIFT + Left FX1 · LOOP X½ | Note 12 ch1 | Deck A: double speed on / off | Note 12 ch1, velocity 127 |
| SHIFT + Left FX2 · LOOP ON | Note 13 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 13 ch1, velocity 127 |
| SHIFT + Left FX3 · LOOP X2 | Note 14 ch1 | Deck A: 3D FX on / off | Note 14 ch1, velocity 127 |
| SHIFT + Left KEY-LOCK · SLIP | Note 57 ch1 | Deck A: edge detect on / off | Note 57 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD B | Note 83 ch2 | Deck B: empty the deck | Note 83 ch2, velocity 127 |
| SHIFT + Right SYNC | Note 53 ch2 | Deck B: random presets, by itself | Note 53 ch2, velocity 127 |
| SHIFT + Right CUE | Note 54 ch2 | Deck B: previous preset, by itself | Note 54 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 55 ch2 | Deck B: next preset, by itself | Note 55 ch2, velocity 127 |
| SHIFT + Right FX1 · LOOP X½ | Note 12 ch2 | Deck B: double speed on / off | Note 12 ch2, velocity 127 |
| SHIFT + Right FX2 · LOOP ON | Note 13 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 13 ch2, velocity 127 |
| SHIFT + Right FX3 · LOOP X2 | Note 14 ch2 | Deck B: 3D FX on / off | Note 14 ch2, velocity 127 |
| SHIFT + Right KEY-LOCK · SLIP | Note 57 ch2 | Deck B: edge detect on / off | Note 57 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
