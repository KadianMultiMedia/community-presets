# Hercules DJControl AIR mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 54 mappings, plus 8 preset launching pads. 43 controls echo. Not yet tried on a real Hercules DJControl AIR.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Hercules DJControl AIR.

## Preset launching

Deck A: notes 9 to 12 ch1. Deck B: notes 31 to 34 ch1. Each block covers 2 rows of 2 presets, so the PRESETS tab should show 2 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The AIR sensor is left free, so a passing hand changes nothing. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TREBLE | CC 55 ch1 | Deck A: hue of the reds | none |
| Left PITCH | CC 52 ch1 | Deck A: preset speed | none |
| Left MID | CC 56 ch1 | Deck A: hue of the greens | none |
| Left BASS | CC 57 ch1 | Deck A: hue of the blues | none |
| Left VOLUME | CC 54 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TREBLE | CC 60 ch1 | Deck B: hue of the reds | none |
| Right PITCH | CC 53 ch1 | Deck B: preset speed | none |
| Right MID | CC 61 ch1 | Deck B: hue of the greens | none |
| Right BASS | CC 62 ch1 | Deck B: hue of the blues | none |
| Right VOLUME | CC 59 ch1 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SELECT UP | Note 50 ch1 | Previous page of presets | Note 50 ch1, velocity 127 |
| SELECT DOWN | Note 49 ch1 | Next page of presets | Note 49 ch1, velocity 127 |
| BROWSE UP | Note 51 ch1 | Cut to the other deck | Note 51 ch1, velocity 127 |
| FOLDERS | Note 54 ch1 | Fade to the other deck | Note 54 ch1, velocity 127 |
| BROWSE DOWN | Note 52 ch1 | Strobe (hold) | Note 52 ch1, velocity 127 |
| FILES | Note 53 ch1 | TAKE the waiting preset | Note 53 ch1, velocity 127 |
| REC | Note 48 ch1 | Blackout (hold) | Note 48 ch1, velocity 127 |
| MAGIC | Note 46 ch1 | Random colours on both decks | Note 46 ch1, velocity 127 |
| SCRATCH | Note 45 ch1 | Invert the picture (hold) | Note 45 ch1, velocity 127 |
| CROSSFADER | CC 58 ch1 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SYNC | Note 19 ch1 | Deck A: random preset | Note 19 ch1, velocity 127 |
| Left PITCH - | Note 13 ch1 | Deck A: previous preset, by itself | Note 13 ch1, velocity 127 |
| Left PITCH + | Note 14 ch1 | Deck A: next preset, by itself | Note 14 ch1, velocity 127 |
| Left REWIND | Note 15 ch1 | Deck A: effect 1 on / off | Note 15 ch1, velocity 127 |
| Left FORWARD | Note 16 ch1 | Deck A: effect 2 on / off | Note 16 ch1, velocity 127 |
| Left LOAD A | Note 21 ch1 | Deck A: random colours | Note 21 ch1, velocity 127 |
| Left PFL | Note 20 ch1 | Cut to deck A | Note 20 ch1, velocity 127 |
| Left CUE | Note 17 ch1 | Deck A: previous preset | Note 17 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 18 ch1 | Deck A: next preset | Note 18 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right SYNC | Note 41 ch1 | Deck B: random preset | Note 41 ch1, velocity 127 |
| Right PITCH - | Note 35 ch1 | Deck B: previous preset, by itself | Note 35 ch1, velocity 127 |
| Right PITCH + | Note 36 ch1 | Deck B: next preset, by itself | Note 36 ch1, velocity 127 |
| Right REWIND | Note 37 ch1 | Deck B: effect 1 on / off | Note 37 ch1, velocity 127 |
| Right FORWARD | Note 38 ch1 | Deck B: effect 2 on / off | Note 38 ch1, velocity 127 |
| Right LOAD B | Note 43 ch1 | Deck B: random colours | Note 43 ch1, velocity 127 |
| Right PFL | Note 42 ch1 | Cut to deck B | Note 42 ch1, velocity 127 |
| Right CUE | Note 39 ch1 | Deck B: previous preset | Note 39 ch1, velocity 127 |
| Right PLAY/PAUSE | Note 40 ch1 | Deck B: next preset | Note 40 ch1, velocity 127 |

### Left Instant fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Instant fx: Left PAD 1 | Note 1 ch1 | Deck A: effect 3 on / off | Note 1 ch1, velocity 127 |
| Instant fx: Left PAD 2 | Note 2 ch1 | Deck A: effect 4 on / off | Note 2 ch1, velocity 127 |
| Instant fx: Left PAD 3 | Note 3 ch1 | Deck A: tile FX on / off | Note 3 ch1, velocity 127 |
| Instant fx: Left PAD 4 | Note 4 ch1 | Deck A: mirror horizontal on / off | Note 4 ch1, velocity 127 |

### Right Instant fx pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Instant fx: Right PAD 1 | Note 23 ch1 | Deck B: effect 3 on / off | Note 23 ch1, velocity 127 |
| Instant fx: Right PAD 2 | Note 24 ch1 | Deck B: effect 4 on / off | Note 24 ch1, velocity 127 |
| Instant fx: Right PAD 3 | Note 25 ch1 | Deck B: tile FX on / off | Note 25 ch1, velocity 127 |
| Instant fx: Right PAD 4 | Note 26 ch1 | Deck B: mirror horizontal on / off | Note 26 ch1, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 5 ch1 | Deck A: play the frames backwards (hold) | Note 5 ch1, velocity 127 |
| Sampler: Left PAD 2 | Note 6 ch1 | One flash | Note 6 ch1, velocity 127 |
| Sampler: Left PAD 3 | Note 7 ch1 | Deck A: half speed on / off | Note 7 ch1, velocity 127 |
| Sampler: Left PAD 4 | Note 8 ch1 | One blackout | Note 8 ch1, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 27 ch1 | Deck B: play the frames backwards (hold) | Note 27 ch1, velocity 127 |
| Sampler: Right PAD 2 | Note 28 ch1 | Deck B: speed follows the tempo on / off | Note 28 ch1, velocity 127 |
| Sampler: Right PAD 3 | Note 29 ch1 | Deck B: half speed on / off | Note 29 ch1, velocity 127 |
| Sampler: Right PAD 4 | Note 30 ch1 | Deck B: double speed on / off | Note 30 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), with numbers from Mixxx's mapping, made by owners of the hardware.
