# Denon DJ SC LIVE 4 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 91 mappings, plus 16 preset launching pads. 59 controls echo. Not yet tried on a real Denon DJ SC LIVE 4.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch it to Computer Mode in its settings, and choose the computer as the source of the decks.
3. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Denon DJ SC LIVE 4.

## Preset launching

Deck A: notes 15 to 22 ch5. Deck B: notes 15 to 22 ch6. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: AUTO LOOP.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL 3 | CC 3 ch3 | Deck A: edge intensity | none |
| Left LEVEL 1 | CC 3 ch1 | Deck A: effect 2 mix | none |
| Left HIGH 3 | CC 4 ch3 | Deck A: effect 4 mix | none |
| Left HIGH 1 | CC 4 ch1 | Deck A: hue of the reds | none |
| Left MID 3 | CC 6 ch3 | Deck A: tile copies across | none |
| Left MID 1 | CC 6 ch1 | Deck A: hue of the greens | none |
| Left LOW 3 | CC 8 ch3 | Deck A: tile copies down | none |
| Left LOW 1 | CC 8 ch1 | Deck A: hue of the blues | none |
| Left SWEEP FX 3 | CC 11 ch3 | Deck A: luma key threshold | none |
| Left SWEEP FX 1 | CC 11 ch1 | Deck A: effect 1 mix | none |
| CHANNEL 3 | CC 14 ch3 | Deck A: effect 3 mix | none |
| CHANNEL 1 | CC 14 ch1 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL 2 | CC 3 ch2 | Deck B: effect 2 mix | none |
| Right LEVEL 4 | CC 3 ch4 | Deck B: edge intensity | none |
| Right HIGH 2 | CC 4 ch2 | Deck B: hue of the reds | none |
| Right HIGH 4 | CC 4 ch4 | Deck B: effect 4 mix | none |
| Right MID 2 | CC 6 ch2 | Deck B: hue of the greens | none |
| Right MID 4 | CC 6 ch4 | Deck B: tile copies across | none |
| Right LOW 2 | CC 8 ch2 | Deck B: hue of the blues | none |
| Right LOW 4 | CC 8 ch4 | Deck B: tile copies down | none |
| Right SWEEP FX 2 | CC 11 ch2 | Deck B: effect 1 mix | none |
| Right SWEEP FX 4 | CC 11 ch4 | Deck B: luma key threshold | none |
| CHANNEL 2 | CC 14 ch2 | Deck B: opacity | none |
| CHANNEL 4 | CC 14 ch4 | Deck B: effect 3 mix | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left PITCH | CC 31 ch5 | Deck A: preset speed | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BROWSE, press | Note 6 ch16 | Deck B: random colours | Note 6 ch16, velocity 127 |
| Right BROWSE | CC 5 ch16 | Scroll the preset list | none |
| Right PITCH | CC 31 ch6 | Deck B: preset speed | none |

### Middle knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| MAIN VOL | CC 20 ch16 | Strobe rate per beat | none |
| BPM FX SELECT, press | Note 30 ch16 | Cut to the other deck | Note 30 ch16, velocity 127 |
| BPM FX SELECT | CC 35 ch16 | Transition ramp time | none |
| TIME/PARAMETER, press | Note 25 ch16 | Fade to the other deck | Note 25 ch16, velocity 127 |
| TIME/PARAMETER | CC 36 ch16 | Sweep the blend modes | none |
| AMOUNT | CC 4 ch16 | Strobe intensity | none |
| CROSSFADER | CC 14 ch16 | Crossfader, deck A to deck B | none |

### Middle buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FILTER | Note 21 ch16 | Auto-cut on / off | Note 21 ch16, velocity 127 |
| NOISE | Note 23 ch16 | One flash | Note 23 ch16, velocity 127 |
| ECHO | Note 22 ch16 | Go to the other deck (hold) | Note 22 ch16, velocity 127 |
| WASH | Note 24 ch16 | Crossfader to the middle | Note 24 ch16, velocity 127 |
| CUE 3 | Note 13 ch3 | Strobe (hold) | Note 13 ch3, velocity 127 |
| CUE 1 | Note 13 ch1 | Blackout (hold) | Note 13 ch1, velocity 127 |
| CUE 2 | Note 13 ch2 | Invert the picture (hold) | Note 13 ch2, velocity 127 |
| CUE 4 | Note 13 ch4 | Tap the tempo | Note 13 ch4, velocity 127 |
| FX ON/OFF | Note 26 ch16 | TAKE the waiting preset | Note 26 ch16, velocity 127 |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left VIEW | Note 14 ch16 | Deck A: effect 2 on / off | Note 14 ch16, velocity 127 |
| Left LOAD ◄ | Note 1 ch16 | Deck A: random colours | Note 1 ch16, velocity 127 |
| Left VINYL | Note 35 ch5 | Deck A: hard cuts, no blend between presets on / off | Note 35 ch5, velocity 127 |
| Left IN | Note 37 ch5 | Deck A: half speed on / off | Note 37 ch5, velocity 127 |
| Left OUT | Note 38 ch5 | Deck A: double speed on / off | Note 38 ch5, velocity 127 |
| Left CENSOR | Note 1 ch5 | Deck A: play the frames backwards (hold) | Note 1 ch5, velocity 127 |
| Left SYNC | Note 8 ch5 | Deck A: random preset | Note 8 ch5, velocity 127 |
| Left KEY SYNC | Note 34 ch5 | Deck A: effect 1 on / off | Note 34 ch5, velocity 127 |
| Left TRACK SKIP ◄◄ | Note 4 ch5 | Deck A: previous preset, by itself | Note 4 ch5, velocity 127 |
| Left TRACK SKIP ►► | Note 5 ch5 | Deck A: next preset, by itself | Note 5 ch5, velocity 127 |
| Left BEAT JUMP ◄ | Note 6 ch5 | Deck A: tile FX on / off | Note 6 ch5, velocity 127 |
| Left BEAT JUMP ► | Note 7 ch5 | Deck A: mirror horizontal on / off | Note 7 ch5, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SLIP | Note 36 ch5 | Deck A: play the animation backwards (hold) | Note 36 ch5, velocity 127 |
| Left CUE | Note 9 ch5 | Deck A: previous preset | Note 9 ch5, velocity 127 |
| Left HOT CUE | Note 11 ch5 | Deck A: effect 3 on / off | Note 11 ch5, velocity 127 |
| Left LOOP | Note 12 ch5 | Deck A: speed follows the tempo on / off | Note 12 ch5, velocity 127 |
| Left ROLL | Note 13 ch5 | Deck A: effect 4 on / off | Note 13 ch5, velocity 127 |
| Left SLICER | Note 14 ch5 | Deck A: 3D FX on / off | Note 14 ch5, velocity 127 |
| Left PARAMETER ◄ | Note 23 ch5 | Deck A: recall effect chain 1 | Note 23 ch5, velocity 127 |
| Left PARAMETER ► | Note 24 ch5 | Deck A: recall effect chain 2 | Note 24 ch5, velocity 127 |
| Left PLAY/PAUSE | Note 10 ch5 | Deck A: next preset | Note 10 ch5, velocity 127 |
| Left PITCH BEND − | Note 29 ch5 | Deck A: edge detect on / off | Note 29 ch5, velocity 127 |
| Left PITCH BEND + | Note 30 ch5 | Deck A: flip horizontal on / off | Note 30 ch5, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BACK | Note 3 ch16 | Deck B: jump to a random frame | Note 3 ch16, velocity 127 |
| Right FWD | Note 4 ch16 | Deck B: luma key on / off | Note 4 ch16, velocity 127 |
| Right LOAD ► | Note 2 ch16 | Deck B: effect 2 on / off | Note 2 ch16, velocity 127 |
| Right VINYL | Note 35 ch6 | Deck B: hard cuts, no blend between presets on / off | Note 35 ch6, velocity 127 |
| Right IN | Note 37 ch6 | Deck B: half speed on / off | Note 37 ch6, velocity 127 |
| Right OUT | Note 38 ch6 | Deck B: double speed on / off | Note 38 ch6, velocity 127 |
| Right CENSOR | Note 1 ch6 | Deck B: play the frames backwards (hold) | Note 1 ch6, velocity 127 |
| Right SYNC | Note 8 ch6 | Deck B: random preset | Note 8 ch6, velocity 127 |
| Right KEY SYNC | Note 34 ch6 | Deck B: effect 1 on / off | Note 34 ch6, velocity 127 |
| Right TRACK SKIP ◄◄ | Note 4 ch6 | Deck B: previous preset, by itself | Note 4 ch6, velocity 127 |
| Right TRACK SKIP ►► | Note 5 ch6 | Deck B: next preset, by itself | Note 5 ch6, velocity 127 |
| Right BEAT JUMP ◄ | Note 6 ch6 | Deck B: tile FX on / off | Note 6 ch6, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT JUMP ► | Note 7 ch6 | Deck B: mirror horizontal on / off | Note 7 ch6, velocity 127 |
| Right SLIP | Note 36 ch6 | Deck B: play the animation backwards (hold) | Note 36 ch6, velocity 127 |
| Right CUE | Note 9 ch6 | Deck B: previous preset | Note 9 ch6, velocity 127 |
| Right HOT CUE | Note 11 ch6 | Deck B: effect 3 on / off | Note 11 ch6, velocity 127 |
| Right LOOP | Note 12 ch6 | Deck B: speed follows the tempo on / off | Note 12 ch6, velocity 127 |
| Right ROLL | Note 13 ch6 | Deck B: effect 4 on / off | Note 13 ch6, velocity 127 |
| Right SLICER | Note 14 ch6 | Deck B: 3D FX on / off | Note 14 ch6, velocity 127 |
| Right PARAMETER ◄ | Note 23 ch6 | Deck B: recall effect chain 1 | Note 23 ch6, velocity 127 |
| Right PARAMETER ► | Note 24 ch6 | Deck B: recall effect chain 2 | Note 24 ch6, velocity 127 |
| Right PLAY/PAUSE | Note 10 ch6 | Deck B: next preset | Note 10 ch6, velocity 127 |
| Right PITCH BEND − | Note 29 ch6 | Deck B: edge detect on / off | Note 29 ch6, velocity 127 |
| Right PITCH BEND + | Note 30 ch6 | Deck B: flip horizontal on / off | Note 30 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from a Mixxx mapping that is still being reviewed; github.com/openwave-studio/opendj (GPL-2.0-or-later).
