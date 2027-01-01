# Denon DJ MC3000 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 82 mappings. 0 controls echo. Not yet tried on a real Denon DJ MC3000.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.

## Lights

This controller takes its light commands as control changes, and MD-VJ sends notes, so nothing on it can echo.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: SAMP., CUE 5-8, DECK CHG. A / C, PITCH, DECK CHG. B / D, FILTER, DECK A/C, DECK B/D, EFX, RECORD.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left EFX.1 | CC 85 ch1 | Deck A: effect 1 mix | none |
| Left EFX.2 | CC 86 ch1 | Deck A: effect 2 mix | none |
| Left EFX.3 | CC 87 ch1 | Deck A: effect 3 mix | none |
| Left EFX.4 | CC 88 ch1 | Deck A: effect 4 mix | none |
| Left HI | CC 2 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 3 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 4 ch1 | Deck A: hue of the blues | none |
| CHANNEL FADER (1) | CC 5 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right EFX.1 | CC 89 ch3 | Deck B: effect 1 mix | none |
| Right EFX.2 | CC 90 ch3 | Deck B: effect 2 mix | none |
| Right EFX.3 | CC 91 ch3 | Deck B: effect 3 mix | none |
| Right EFX.4 | CC 92 ch3 | Deck B: effect 4 mix | none |
| Right HI | CC 13 ch3 | Deck B: hue of the reds | none |
| Right MID | CC 14 ch3 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch3 | Deck B: hue of the blues | none |
| CHANNEL FADER (2) | CC 16 ch3 | Deck B: opacity | none |

### Middle knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| LEVEL (1) | CC 1 ch1 | Strobe intensity | none |
| LEVEL (2) | CC 12 ch3 | Strobe rate per beat | none |
| SEL., press | Note 40 ch1 | Cut to the other deck | none |
| SEL. | CC 84 ch1 | Transition ramp time | none |
| CROSSFADER | CC 22 ch1 | Crossfader, deck A to deck B | none |

### Middle buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FX ON 1 (1) | Note 86 ch1 | Tap the tempo | none |
| FX ON 2 (1) | Note 87 ch1 | Auto-cut on / off | none |
| FX ON 1 (2) | Note 86 ch3 | Go to the other deck (hold) | none |
| FX ON 2 (2) | Note 87 ch3 | Crossfader to the middle | none |
| LOAD A/C | Note 98 ch1 | Fade to the other deck | none |
| LOAD B/D | Note 99 ch1 | Strobe (hold) | none |
| BACK | Note 48 ch1 | Previous page of presets | none |
| FWD | Note 41 ch1 | TAKE the waiting preset | none |
| BROWSE | Note 100 ch1 | Random colours on both decks | none |
| SAMPLE | Note 76 ch1 | Audio triggers the transition on / off | none |
| CF MODE | Note 27 ch1 | Autopilot on / off | none |
| CUE (1) | Note 1 ch1 | Blackout (hold) | none |
| CUE (2) | Note 5 ch3 | Invert the picture (hold) | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left EFX.1 / SAMP.1 | Note 21 ch1 | Deck A: effect 4 on / off | none |
| Left EFX.2 / SAMP.2 | Note 18 ch1 | Deck A: tile FX on / off | none |
| Left EFX.3 / SAMP.3 | Note 19 ch1 | Deck A: mirror horizontal on / off | none |
| Left EFX.4 / SAMP.4 | Note 20 ch1 | Deck A: play the frames backwards (hold) | none |
| Left LOOP IN | Note 55 ch1 | Deck A: half speed on / off | none |
| Left LOOP OUT | Note 57 ch1 | Deck A: double speed on / off | none |
| Left − | Note 105 ch1 | Deck A: speed follows the tempo on / off | none |
| Left AUTO LOOP | Note 29 ch1 | Deck A: hard cuts, no blend between presets on / off | none |
| Left + | Note 106 ch1 | Deck A: play the animation backwards (hold) | none |
| Left CUE 5 | Note 72 ch1 | Cut to deck A | none |
| Left CUE 6 | Note 73 ch1 | Deck A: effect 1 on / off | none |
| Left CUE 7 | Note 74 ch1 | Deck A: effect 2 on / off | none |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left CUE 8 | Note 75 ch1 | Deck A: effect 3 on / off | none |
| Left KEY LOCK | Note 6 ch1 | Deck A: link the speeds of both decks on / off | none |
| Left VINYL MODE | Note 4 ch1 | Deck A: 3D FX on / off | none |
| Left SYNC | Note 107 ch1 | Deck A: random preset | none |
| Left CUE | Note 66 ch1 | Deck A: previous preset | none |
| Left PLAY/PAUSE | Note 67 ch1 | Deck A: next preset | none |
| Left PITCH BEND − | Note 13 ch1 | Deck A: previous preset, by itself | none |
| Left PITCH BEND + | Note 12 ch1 | Deck A: next preset, by itself | none |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right EFX.1 / SAMP.1 | Note 85 ch3 | Deck B: effect 4 on / off | none |
| Right EFX.2 / SAMP.2 | Note 82 ch3 | Deck B: tile FX on / off | none |
| Right EFX.3 / SAMP.3 | Note 83 ch3 | Deck B: mirror horizontal on / off | none |
| Right EFX.4 / SAMP.4 | Note 84 ch3 | Deck B: play the frames backwards (hold) | none |
| Right LOOP IN | Note 55 ch3 | Deck B: half speed on / off | none |
| Right LOOP OUT | Note 57 ch3 | Deck B: double speed on / off | none |
| Right − | Note 105 ch3 | Deck B: speed follows the tempo on / off | none |
| Right AUTO LOOP | Note 29 ch3 | Deck B: hard cuts, no blend between presets on / off | none |
| Right + | Note 106 ch3 | Deck B: play the animation backwards (hold) | none |
| Right CUE 5 | Note 72 ch3 | Cut to deck B | none |
| Right CUE 6 | Note 73 ch3 | Deck B: effect 1 on / off | none |
| Right CUE 7 | Note 74 ch3 | Deck B: effect 2 on / off | none |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CUE 8 | Note 75 ch3 | Deck B: effect 3 on / off | none |
| Right KEY LOCK | Note 6 ch3 | Deck B: link the speeds of both decks on / off | none |
| Right VINYL MODE | Note 4 ch3 | Deck B: 3D FX on / off | none |
| Right SYNC | Note 107 ch3 | Deck B: random preset | none |
| Right CUE | Note 66 ch3 | Deck B: previous preset | none |
| Right PLAY/PAUSE | Note 67 ch3 | Deck B: next preset | none |
| Right PITCH BEND − | Note 13 ch3 | Deck B: previous preset, by itself | none |
| Right PITCH BEND + | Note 12 ch3 | Deck B: next preset, by itself | none |

### Left Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left CUE 1 | Note 23 ch1 | Deck A: edge detect on / off | none |
| Left CUE 2 | Note 24 ch1 | Deck A: flip horizontal on / off | none |
| Left CUE 3 | Note 25 ch1 | Deck A: jump to a random frame | none |
| Left CUE 4 | Note 32 ch1 | Deck A: luma key on / off | none |

### Right Pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right CUE 1 | Note 23 ch3 | Deck B: edge detect on / off | none |
| Right CUE 2 | Note 24 ch3 | Deck B: flip horizontal on / off | none |
| Right CUE 3 | Note 25 ch3 | Deck B: jump to a random frame | none |
| Right CUE 4 | Note 32 ch3 | Deck B: luma key on / off | none |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware in 2012; github.com/openwave-studio/opendj (GPL-2.0-or-later).
