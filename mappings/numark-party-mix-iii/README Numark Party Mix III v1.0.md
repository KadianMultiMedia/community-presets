# Numark Party Mix III mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 44 mappings, plus 8 preset launching pads. 30 controls echo. Not yet tried on a real Numark Party Mix III.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Numark Party Mix III.

## Preset launching

Deck A: notes 20 to 23 ch5. Deck B: notes 20 to 23 ch6. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Simplified drawing.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 9 ch1 | Deck A: preset speed | none |
| Left HI | CC 23 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 24 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 25 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 26 ch1 | Deck A: effect 1 mix | none |
| CHANNEL VOLUME (1) | CC 28 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 23 ch2 | Deck B: hue of the reds | none |
| Right TEMPO | CC 9 ch2 | Deck B: preset speed | none |
| Right MID | CC 24 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 25 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 26 ch2 | Deck B: effect 1 mix | none |
| CHANNEL VOLUME (2) | CC 28 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE, press | Note 7 ch16 | Next page of presets | Note 7 ch16, velocity 127 |
| BROWSE | CC 0 ch16 | Scroll the preset list | none |
| FADE FX | Note 70 ch16 | Fade to the other deck | Note 70 ch16, velocity 127 |
| CROSSFADER | CC 8 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 2 ch16 | Deck A: random colours | Note 2 ch16, velocity 127 |
| Left CUE (PFL) | Note 27 ch1 | Cut to deck A | Note 27 ch1, velocity 127 |
| Left SYNC | Note 2 ch1 | Deck A: random preset | Note 2 ch1, velocity 127 |
| Left ACAPELLA | Note 70 ch1 | Deck A: effect 1 on / off | Note 70 ch1, velocity 127 |
| Left INSTRUMENTAL | Note 72 ch1 | Deck A: effect 2 on / off | Note 72 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 3 ch16 | Deck B: random colours | Note 3 ch16, velocity 127 |
| Right CUE (PFL) | Note 27 ch2 | Cut to deck B | Note 27 ch2, velocity 127 |
| Right SYNC | Note 2 ch2 | Deck B: random preset | Note 2 ch2, velocity 127 |
| Right ACAPELLA | Note 70 ch2 | Deck B: effect 1 on / off | Note 70 ch2, velocity 127 |
| Right INSTRUMENTAL | Note 72 ch2 | Deck B: effect 2 on / off | Note 72 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Left PAD 1 | Note 28 ch5 | Deck A: effect 3 on / off | Note 28 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 2 | Note 29 ch5 | Deck A: effect 4 on / off | Note 29 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 3 | Note 30 ch5 | Deck A: tile FX on / off | Note 30 ch5, velocity 127 |
| Pads pads + SHIFT: Left PAD 4 | Note 31 ch5 | Deck A: mirror horizontal on / off | Note 31 ch5, velocity 127 |

### Right Pads with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pads pads + SHIFT: Right PAD 1 | Note 28 ch6 | Deck B: effect 3 on / off | Note 28 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 2 | Note 29 ch6 | Deck B: effect 4 on / off | Note 29 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 3 | Note 30 ch6 | Deck B: tile FX on / off | Note 30 ch6, velocity 127 |
| Pads pads + SHIFT: Right PAD 4 | Note 31 ch6 | Deck B: mirror horizontal on / off | Note 31 ch6, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 3 ch1 | Deck A: random presets, by itself | Note 3 ch1, velocity 127 |
| SHIFT + Left CUE | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 3 ch2 | Deck B: random presets, by itself | Note 3 ch2, velocity 127 |
| SHIFT + Right CUE | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: a Mixxx mapping made by owners of the hardware (github.com/datacraftsolutions/NumarkPartyMixIII_mapping_for_Mixxx).
