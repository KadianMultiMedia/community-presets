# Denon DJ MC6000MK2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 100 mappings, plus 8 preset launching pads. 0 controls echo. Not yet tried on a real Denon DJ MC6000MK2.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.
3. Set the input selectors to PC.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.

## Preset launching

Deck A: notes 33 to 36 ch1. Deck B: notes 33 to 36 ch3. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

This controller takes its light commands as control changes, and MD-VJ sends notes, so nothing on it can echo.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: PITCH.

## All controls

(hold) means it works while pressed.

### Left mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FILTER (left) | CC 102 ch1 | Deck A: hue | none |
| Left LEVEL (1) | CC 12 ch1 | Deck A: white level | none |
| Left LEVEL (2) | CC 1 ch1 | Deck A: 3D FX mix | none |
| Left HI (1) | CC 13 ch1 | Deck A: luma key threshold | none |
| Left HI (2) | CC 2 ch1 | Deck A: hue of the reds | none |
| Left MID (1) | CC 14 ch1 | Deck A: edge intensity | none |
| Left MID (2) | CC 3 ch1 | Deck A: hue of the greens | none |
| Left LOW (1) | CC 15 ch1 | Deck A: hue spin | none |
| Left LOW (2) | CC 4 ch1 | Deck A: hue of the blues | none |
| CH3 | CC 16 ch1 | Deck A: tile copies down | none |
| CH1 | CC 5 ch1 | Deck A: opacity | none |

### Right mixer channel

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| FILTER (right) | CC 103 ch1 | Deck B: hue | none |
| Right LEVEL (1) | CC 7 ch1 | Deck B: 3D FX mix | none |
| Right LEVEL (2) | CC 17 ch1 | Deck B: white level | none |
| Right HI (1) | CC 8 ch1 | Deck B: hue of the reds | none |
| Right HI (2) | CC 18 ch1 | Deck B: luma key threshold | none |
| Right MID (1) | CC 9 ch1 | Deck B: hue of the greens | none |
| Right MID (2) | CC 19 ch1 | Deck B: edge intensity | none |
| Right LOW (1) | CC 10 ch1 | Deck B: hue of the blues | none |
| Right LOW (2) | CC 20 ch1 | Deck B: hue spin | none |
| CH2 | CC 11 ch1 | Deck B: opacity | none |
| CH4 | CC 21 ch1 | Deck B: tile copies down | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left FX1 KNOB 1 | CC 85 ch1 | Deck A: effect 2 mix | none |
| Left FX1 KNOB 2 | CC 86 ch1 | Deck A: effect 3 mix | none |
| Left FX1 KNOB 3 | CC 87 ch1 | Deck A: effect 4 mix | none |
| Left BEATS, press | Note 64 ch1 | Deck A: effect 1 mix back to default | none |
| Left BEATS | CC 88 ch1 | Deck A: effect 1 mix | none |
| Left PAN | CC 67 ch1 | Deck A: tile copies across | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right FX2 KNOB 1 | CC 89 ch1 | Deck B: effect 2 mix | none |
| Right FX2 KNOB 2 | CC 90 ch1 | Deck B: effect 3 mix | none |
| Right FX2 KNOB 3 | CC 91 ch1 | Deck B: effect 4 mix | none |
| Right BEATS, press | Note 65 ch1 | Deck B: effect 1 mix back to default | none |
| Right BEATS | CC 92 ch1 | Deck B: effect 1 mix | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| ON (1) | Note 22 ch1 | Cut to the other deck | none |
| ON (2) | Note 30 ch1 | Fade to the other deck | none |
| TRACK SELECT, press | Note 40 ch1 | Next page of presets | none |
| TRACK SELECT | CC 84 ch1 | Scroll the preset list | none |
| BACK | Note 48 ch1 | Previous page of presets | none |
| FWD | Note 41 ch1 | Strobe (hold) | none |
| PANEL | Note 100 ch1 | Blackout (hold) | none |
| VIEW | Note 76 ch1 | Invert the picture (hold) | none |
| AREA | Note 77 ch1 | Tap the tempo | none |
| LIST | Note 101 ch1 | Auto-cut on / off | none |
| CROSSFADER | CC 22 ch1 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left ON (1) | Note 21 ch1 | Deck A: effect 3 on / off | none |
| Left ON (2) | Note 18 ch1 | Deck A: effect 4 on / off | none |
| Left ON (3) | Note 19 ch1 | Deck A: tile FX on / off | none |
| Left TAP | Note 70 ch1 | Deck A: speed follows the tempo on / off | none |
| Left IN | Note 55 ch1 | Deck A: hard cuts, no blend between presets on / off | none |
| CH ASSIGN 3 (1) | Note 90 ch1 | Deck A: mirror horizontal on / off | none |
| CH ASSIGN 1 (1) | Note 88 ch1 | Deck A: play the frames backwards (hold) | none |
| Left OUT | Note 57 ch1 | Deck A: play the animation backwards (hold) | none |
| CH ASSIGN 2 (1) | Note 89 ch1 | Deck A: half speed on / off | none |
| Left − | Note 105 ch1 | Deck A: 3D FX on / off | none |
| CH ASSIGN 4 (1) | Note 91 ch1 | Deck A: double speed on / off | none |
| Left AUTO LOOP | Note 29 ch1 | Deck A: edge detect on / off | none |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left + | Note 106 ch1 | Deck A: flip horizontal on / off | none |
| Left LOAD ◄ | Note 98 ch1 | Deck A: random colours | none |
| Left CENSOR | Note 80 ch1 | Deck A: jump to a random frame | none |
| Left KEY LOCK | Note 6 ch1 | Deck A: link the speeds of both decks on / off | none |
| Left CUE (2) | Note 5 ch1 | Deck A: previous preset | none |
| Left CUE (3) | Note 1 ch1 | Deck A: effect 1 on / off | none |
| Left VINYL | Note 4 ch1 | Deck A: luma key on / off | none |
| Left SYNC | Note 107 ch1 | Deck A: random preset | none |
| Left CUE (1) | Note 66 ch1 | Deck A: effect 2 on / off | none |
| Left PLAY/PAUSE | Note 67 ch1 | Deck A: next preset | none |
| Left PITCH BEND − | Note 13 ch1 | Deck A: previous preset, by itself | none |
| Left PITCH BEND + | Note 12 ch1 | Deck A: next preset, by itself | none |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right ON (1) | Note 85 ch1 | Deck B: effect 4 on / off | none |
| Right ON (2) | Note 82 ch1 | Deck B: tile FX on / off | none |
| Right ON (3) | Note 83 ch1 | Deck B: effect 3 on / off | none |
| Right TAP | Note 71 ch1 | Deck B: speed follows the tempo on / off | none |
| Right LOAD ► | Note 99 ch3 | Deck B: random colours | none |
| Right IN | Note 55 ch3 | Deck B: hard cuts, no blend between presets on / off | none |
| CH ASSIGN 3 (2) | Note 94 ch1 | Deck B: mirror horizontal on / off | none |
| CH ASSIGN 1 (2) | Note 92 ch1 | Deck B: play the frames backwards (hold) | none |
| Right OUT | Note 57 ch3 | Deck B: play the animation backwards (hold) | none |
| CH ASSIGN 2 (2) | Note 93 ch1 | Deck B: half speed on / off | none |
| Right − | Note 105 ch3 | Deck B: 3D FX on / off | none |
| CH ASSIGN 4 (2) | Note 95 ch1 | Deck B: double speed on / off | none |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right AUTO LOOP | Note 29 ch3 | Deck B: edge detect on / off | none |
| Right + | Note 106 ch3 | Deck B: flip horizontal on / off | none |
| Right CENSOR | Note 80 ch3 | Deck B: jump to a random frame | none |
| Right CUE (2) | Note 2 ch1 | Deck B: effect 1 on / off | none |
| Right CUE (3) | Note 7 ch1 | Deck B: previous preset | none |
| Right KEY LOCK | Note 6 ch3 | Deck B: link the speeds of both decks on / off | none |
| Right VINYL | Note 4 ch3 | Deck B: luma key on / off | none |
| Right SYNC | Note 107 ch3 | Deck B: random preset | none |
| Right CUE (1) | Note 66 ch3 | Deck B: effect 2 on / off | none |
| Right PLAY/PAUSE | Note 67 ch3 | Deck B: next preset | none |
| Right PITCH BEND − | Note 13 ch3 | Deck B: previous preset, by itself | none |
| Right PITCH BEND + | Note 12 ch3 | Deck B: next preset, by itself | none |

### Left Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Left 1 | Note 23 ch1 | Deck A: random presets, by itself | none |
| Hot cue: Left 2 | Note 24 ch1 | Deck A: recall effect chain 1 | none |
| Hot cue: Left 3 | Note 25 ch1 | Deck A: recall effect chain 2 | none |
| Hot cue: Left 4 | Note 32 ch1 | Deck A: recall effect chain 3 | none |

### Right Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Right 1 | Note 23 ch3 | Deck B: random presets, by itself | none |
| Hot cue: Right 2 | Note 24 ch3 | Deck B: recall effect chain 1 | none |
| Hot cue: Right 3 | Note 25 ch3 | Deck B: recall effect chain 2 | none |
| Hot cue: Right 4 | Note 32 ch3 | Deck B: recall effect chain 3 | none |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
