# Denon DJ LC6000 PRIME mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 27 mappings, plus 8 preset launching pads. 23 controls echo. Not yet tried on a real Denon DJ LC6000 PRIME.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Connect it to the computer by USB.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Denon DJ LC6000 PRIME.

## Preset launching

Deck A: notes 32 to 35 ch1. Deck B: notes 36 to 39 ch1. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

One deck plays the whole show here: pads 1 to 4 load deck A, pads 5 to 8 load deck B, both from the first four presets in the top row on screen. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SELECT / ZOOM | CC 6 ch1 | Scroll the preset list | none |
| AUTO LOOP / LOOP MOVE, press | Note 10 ch1 | Deck A: opacity back to default | none |
| AUTO LOOP / LOOP MOVE | CC 3 ch1 | Deck A: opacity | none |
| PITCH | CC 8 ch1 | Crossfader, deck A to deck B | none |

### Buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 16 ch1 | Deck A: random preset | Note 16 ch1, velocity 127 |
| FORWARD | Note 17 ch1 | Deck B: random preset | Note 17 ch1, velocity 127 |
| VINYL | Note 19 ch1 | Deck A: next preset | Note 19 ch1, velocity 127 |
| LOOP IN | Note 8 ch1 | Deck B: next preset | Note 8 ch1, velocity 127 |
| LOOP OUT | Note 9 ch1 | Strobe (hold) | Note 9 ch1, velocity 127 |
| SYNC | Note 20 ch1 | Tap the tempo | Note 20 ch1, velocity 127 |
| CENSOR / REVERSE | Note 7 ch1 | Blackout (hold) | Note 7 ch1, velocity 127 |
| KEY LOCK / RESET | Note 22 ch1 | Deck A: random colours | Note 22 ch1, velocity 127 |
| TRACK PREVIOUS | Note 5 ch1 | Deck B: random colours | Note 5 ch1, velocity 127 |
| TRACK NEXT | Note 6 ch1 | Deck A: effect 1 on / off | Note 6 ch1, velocity 127 |
| BEAT JUMP BACK | Note 3 ch1 | Deck B: effect 1 on / off | Note 3 ch1, velocity 127 |
| BEAT JUMP FORWARD | Note 4 ch1 | Invert the picture (hold) | Note 4 ch1, velocity 127 |

### Buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CUE | Note 2 ch1 | Fade to the other deck | Note 2 ch1, velocity 127 |
| SLIP | Note 23 ch1 | Auto-cut on / off | Note 23 ch1, velocity 127 |
| PLAY / PAUSE | Note 1 ch1 | Cut to the other deck | Note 1 ch1, velocity 127 |
| HOT CUE | Note 27 ch1 | Deck A: mirror horizontal on / off | Note 27 ch1, velocity 127 |
| LOOP | Note 30 ch1 | Deck B: mirror horizontal on / off | Note 30 ch1, velocity 127 |
| ROLL | Note 28 ch1 | Deck A: tile FX on / off | Note 28 ch1, velocity 127 |
| SLICER | Note 29 ch1 | Deck B: tile FX on / off | Note 29 ch1, velocity 127 |
| PARAMETER BACK | Note 68 ch1 | Go to the other deck (hold) | Note 68 ch1, velocity 127 |
| PARAMETER FORWARD | Note 69 ch1 | Auto-cut half as often | Note 69 ch1, velocity 127 |
| PITCH BEND - | Note 24 ch1 | Auto-cut twice as often | Note 24 ch1, velocity 127 |
| PITCH BEND + | Note 25 ch1 | TAKE the waiting preset | Note 25 ch1, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers: Denon DJ's own LC6000 PRIME MIDI specification v1.0. Positions: github.com/alex-foster-personal/opendj (Apache-2.0).
