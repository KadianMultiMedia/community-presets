# Denon DJ PRIME GO mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 46 mappings, plus 8 preset launching pads. 30 controls echo. Not yet tried on a real Denon DJ PRIME GO.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch it to Computer Mode in its settings, and choose the computer as the source of the decks.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Denon DJ PRIME GO.

## Preset launching

Deck A: notes 15 to 18 ch3. Deck B: notes 15 to 18 ch4. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The pads send the same notes in every pad mode, so the pad mode buttons are free and are mapped too. The PRIME GO+ may send the same, but nobody has confirmed it. The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: FX SELECT, FX TIME, WET/DRY, ASSIGN 1, ASSIGN 2, FX ON, SWEEP FX B 1, SWEEP FX B 2, AUTO LOOP.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL 1 | CC 3 ch1 | Deck A: effect 2 mix | none |
| Left LOW 1 | CC 8 ch1 | Deck A: hue of the blues | none |
| Left MID 1 | CC 6 ch1 | Deck A: hue of the greens | none |
| Left HIGH 1 | CC 4 ch1 | Deck A: hue of the reds | none |
| Left SWEEP FX 1 | CC 11 ch1 | Deck A: effect 1 mix | none |
| Left PITCH | CC 31 ch3 | Deck A: preset speed | none |
| CHANNEL 1 | CC 14 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL 2 | CC 3 ch2 | Deck B: effect 2 mix | none |
| Right LOW 2 | CC 8 ch2 | Deck B: hue of the blues | none |
| Right MID 2 | CC 6 ch2 | Deck B: hue of the greens | none |
| Right HIGH 2 | CC 4 ch2 | Deck B: hue of the reds | none |
| Right SWEEP FX 2 | CC 11 ch2 | Deck B: effect 1 mix | none |
| CHANNEL 2 | CC 14 ch2 | Deck B: opacity | none |
| Right PITCH | CC 31 ch4 | Deck B: preset speed | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 3 ch16 | Previous page of presets | Note 3 ch16, velocity 127 |
| FWD | Note 4 ch16 | Strobe (hold) | Note 4 ch16, velocity 127 |
| BROWSE, press | Note 6 ch16 | Next page of presets | Note 6 ch16, velocity 127 |
| BROWSE | CC 5 ch16 | Scroll the preset list | none |
| SWEEP FX A 2 | Note 14 ch2 | One blackout | Note 14 ch2, velocity 127 |
| CUE 1 | Note 13 ch1 | Cut to the other deck | Note 13 ch1, velocity 127 |
| VIEW | Note 7 ch16 | Blackout (hold) | Note 7 ch16, velocity 127 |
| CUE 2 | Note 13 ch2 | Fade to the other deck | Note 13 ch2, velocity 127 |
| CROSSFADER | CC 14 ch16 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left SWEEP FX A 1 | Note 14 ch1 | Deck A: effect 1 on / off | Note 14 ch1, velocity 127 |
| Left LOAD ◄ | Note 1 ch16 | Deck A: random colours | Note 1 ch16, velocity 127 |
| Left SYNC | Note 8 ch3 | Deck A: random preset | Note 8 ch3, velocity 127 |
| Left VINYL | Note 35 ch3 | Deck A: hard cuts, no blend between presets on / off | Note 35 ch3, velocity 127 |
| Left CUE | Note 9 ch3 | Deck A: previous preset | Note 9 ch3, velocity 127 |
| Left PLAY/PAUSE | Note 10 ch3 | Deck A: next preset | Note 10 ch3, velocity 127 |
| Left PITCH BEND − | Note 29 ch3 | Deck A: previous preset, by itself | Note 29 ch3, velocity 127 |
| Left PITCH BEND + | Note 30 ch3 | Deck A: next preset, by itself | Note 30 ch3, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD ► | Note 2 ch16 | Deck B: random colours | Note 2 ch16, velocity 127 |
| Right SYNC | Note 8 ch4 | Deck B: random preset | Note 8 ch4, velocity 127 |
| Right VINYL | Note 35 ch4 | Deck B: hard cuts, no blend between presets on / off | Note 35 ch4, velocity 127 |
| Right CUE | Note 9 ch4 | Deck B: previous preset | Note 9 ch4, velocity 127 |
| Right PLAY/PAUSE | Note 10 ch4 | Deck B: next preset | Note 10 ch4, velocity 127 |
| Right PITCH BEND − | Note 29 ch4 | Deck B: previous preset, by itself | Note 29 ch4, velocity 127 |
| Right PITCH BEND + | Note 30 ch4 | Deck B: next preset, by itself | Note 30 ch4, velocity 127 |

### Left Bank 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Bank 2: Left PAD 1 / 5 | Note 19 ch3 | Deck A: effect 2 on / off | Note 19 ch3, velocity 56 |
| Bank 2: Left PAD 2 / 6 | Note 20 ch3 | Deck A: effect 3 on / off | Note 20 ch3, velocity 56 |
| Bank 2: Left PAD 3 / 7 | Note 21 ch3 | Deck A: effect 4 on / off | Note 21 ch3, velocity 56 |
| Bank 2: Left PAD 4 / 8 | Note 22 ch3 | Deck A: tile FX on / off | Note 22 ch3, velocity 56 |

### Right Bank 2 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Bank 2: Right PAD 1 / 5 | Note 19 ch4 | Deck B: effect 2 on / off | Note 19 ch4, velocity 3 |
| Bank 2: Right PAD 2 / 6 | Note 20 ch4 | Deck B: effect 3 on / off | Note 20 ch4, velocity 3 |
| Bank 2: Right PAD 3 / 7 | Note 21 ch4 | Deck B: effect 4 on / off | Note 21 ch4, velocity 3 |
| Bank 2: Right PAD 4 / 8 | Note 22 ch4 | Deck B: tile FX on / off | Note 22 ch4, velocity 3 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from a Mixxx mapping that is still being reviewed; github.com/openwave-studio/opendj (GPL-2.0-or-later).
