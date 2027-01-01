# Denon DJ DN-SC2000 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 30 mappings. 0 controls echo. Not yet tried on a real Denon DJ DN-SC2000.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.

## Lights

This controller takes its light commands as control changes, and MD-VJ sends notes, so nothing on it can echo.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: FX UNIT, DRY/WET, BROWSER, DUPLICATE, FX ON 2, SEL., PITCH.

## All controls

(hold) means it works while pressed.

### Mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| PARAM.1, press | Note 18 ch1 | Deck A: opacity back to default | none |
| PARAM.1 | CC 86 ch1 | Deck A: opacity | none |
| PARAM.2, press | Note 19 ch1 | Deck B: opacity back to default | none |
| PARAM.2 | CC 87 ch1 | Deck B: opacity | none |
| PARAM.3, press | Note 20 ch1 | Cut to the other deck | none |
| PARAM.3 | CC 88 ch1 | Crossfader, deck A to deck B | none |
| TRACK SELECT, press | Note 40 ch1 | Next page of presets | none |
| TRACK SELECT | CC 84 ch1 | Scroll the preset list | none |
| FILTER | CC 93 ch1 | Deck A: preset speed | none |

### Buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX ON 1 | Note 86 ch1 | Deck B: next preset | none |
| DECK CHG. | Note 3 ch1 | Strobe (hold) | none |
| PREVIOUS | Note 48 ch1 | Deck A: random preset | none |
| NEXT | Note 41 ch1 | Deck B: random preset | none |
| KEY LOCK | Note 6 ch1 | Blackout (hold) | none |
| SYNC | Note 107 ch1 | Tap the tempo | none |
| LOOP IN | Note 55 ch1 | Deck A: random colours | none |
| LOOP OUT | Note 57 ch1 | Deck B: random colours | none |
| BEAT − | Note 105 ch1 | Deck A: effect 1 on / off | none |
| AUTO LOOP | Note 29 ch1 | Deck B: effect 1 on / off | none |
| BEAT + | Note 106 ch1 | Invert the picture (hold) | none |
| PITCH BEND − | Note 13 ch1 | Auto-cut on / off | none |

### Buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| PITCH BEND + | Note 12 ch1 | Deck A: mirror horizontal on / off | none |
| ◄◄ | Note 17 ch1 | Deck B: mirror horizontal on / off | none |
| ►► | Note 16 ch1 | Deck A: tile FX on / off | none |
| CUE | Note 66 ch1 | Fade to the other deck | none |
| PLAY/PAUSE | Note 67 ch1 | Deck A: next preset | none |

### Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUE 1 / CUE 5 | Note 23 ch1 | Deck A: effect 2 on / off | none |
| CUE 2 / CUE 6 | Note 24 ch1 | Deck A: effect 3 on / off | none |
| CUE 3 / CUE 7 | Note 25 ch1 | Deck A: effect 4 on / off | none |
| CUE 4 / CUE 8 | Note 32 ch1 | Deck A: play the frames backwards (hold) | none |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
