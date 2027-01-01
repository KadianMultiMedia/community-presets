# Pioneer DJ DDJ-SB2 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 97 mappings, plus 8 preset launching pads. 79 controls echo. Not yet tried on a real Pioneer DJ DDJ-SB2.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-SB2.

## Preset launching

Deck A: notes 0 to 3 ch8. Deck B: notes 0 to 3 ch9. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LEVEL/BEATS | CC 0 ch5 | Deck A: effect 1 mix | none |
| Left TRIM | CC 4 ch1 | Deck A: 3D FX mix | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left FILTER | CC 23 ch7 | Deck A: hue | none |
| CHANNEL FADER (1) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TRIM | CC 4 ch2 | Deck B: 3D FX mix | none |
| Right LEVEL/BEATS | CC 0 ch6 | Deck B: effect 1 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 24 ch7 | Deck B: hue | none |
| CHANNEL FADER (2) | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE / BACK, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| BROWSE / BACK | CC 64 ch7 | Scroll the preset list | none |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left FX1 1 | Note 71 ch5 | Deck A: effect 2 on / off | Note 71 ch5, velocity 127 |
| Left FX1 2 | Note 72 ch5 | Deck A: effect 3 on / off | Note 72 ch5, velocity 127 |
| Left FX1 3 | Note 73 ch5 | Deck A: effect 4 on / off | Note 73 ch5, velocity 127 |
| Left KEY LOCK | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left CUE (2) | Note 84 ch1 | Deck A: previous preset | Note 84 ch1, velocity 127 |
| Left VINYL / SLIP | Note 23 ch1 | Deck A: play the animation backwards (hold) | Note 23 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |
| Left CUE (1) | Note 12 ch1 | Deck A: effect 1 on / off | Note 12 ch1, velocity 127 |
| Left SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right FX2 1 | Note 71 ch6 | Deck B: effect 2 on / off | Note 71 ch6, velocity 127 |
| Right FX2 2 | Note 72 ch6 | Deck B: effect 3 on / off | Note 72 ch6, velocity 127 |
| Right FX2 3 | Note 73 ch6 | Deck B: effect 4 on / off | Note 73 ch6, velocity 127 |
| Right KEY LOCK | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right CUE (2) | Note 84 ch2 | Deck B: previous preset | Note 84 ch2, velocity 127 |
| Right VINYL / SLIP | Note 23 ch2 | Deck B: play the animation backwards (hold) | Note 23 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |
| Right CUE (1) | Note 12 ch2 | Deck B: effect 1 on / off | Note 12 ch2, velocity 127 |
| Right SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |

### Left Hot cue 5-8 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue 5-8: Left PAD 1 | Note 64 ch8 | Deck A: tile FX on / off | Note 64 ch8, velocity 127 |
| Hot cue 5-8: Left PAD 2 | Note 65 ch8 | Deck A: mirror horizontal on / off | Note 65 ch8, velocity 127 |
| Hot cue 5-8: Left PAD 3 | Note 66 ch8 | Deck A: play the frames backwards (hold) | Note 66 ch8, velocity 127 |
| Hot cue 5-8: Left PAD 4 | Note 67 ch8 | Deck A: half speed on / off | Note 67 ch8, velocity 127 |

### Right Hot cue 5-8 pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue 5-8: Right PAD 1 | Note 64 ch9 | Deck B: tile FX on / off | Note 64 ch9, velocity 127 |
| Hot cue 5-8: Right PAD 2 | Note 65 ch9 | Deck B: mirror horizontal on / off | Note 65 ch9, velocity 127 |
| Hot cue 5-8: Right PAD 3 | Note 66 ch9 | Deck B: play the frames backwards (hold) | Note 66 ch9, velocity 127 |
| Hot cue 5-8: Right PAD 4 | Note 67 ch9 | Deck B: half speed on / off | Note 67 ch9, velocity 127 |

### Left Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Left PAD 1 | Note 16 ch8 | Strobe (hold) | Note 16 ch8, velocity 127 |
| Auto loop: Left PAD 2 | Note 17 ch8 | One flash | Note 17 ch8, velocity 127 |
| Auto loop: Left PAD 3 | Note 18 ch8 | Blackout (hold) | Note 18 ch8, velocity 127 |
| Auto loop: Left PAD 4 | Note 19 ch8 | One blackout | Note 19 ch8, velocity 127 |

### Right Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Right PAD 1 | Note 16 ch9 | Cut to the other deck | Note 16 ch9, velocity 127 |
| Auto loop: Right PAD 2 | Note 17 ch9 | Fade to the other deck | Note 17 ch9, velocity 127 |
| Auto loop: Right PAD 3 | Note 18 ch9 | Crossfader to the middle | Note 18 ch9, velocity 127 |
| Auto loop: Right PAD 4 | Note 19 ch9 | TAKE the waiting preset | Note 19 ch9, velocity 127 |

### Left Manual loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Manual loop: Left PAD 1 | Note 32 ch8 | Deck A: double speed on / off | Note 32 ch8, velocity 127 |
| Manual loop: Left PAD 2 | Note 33 ch8 | Deck A: mirror vertical on / off | Note 33 ch8, velocity 127 |
| Manual loop: Left PAD 3 | Note 34 ch8 | Deck A: flip horizontal on / off | Note 34 ch8, velocity 127 |
| Manual loop: Left PAD 4 | Note 35 ch8 | Deck A: flip vertical on / off | Note 35 ch8, velocity 127 |

### Right Manual loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Manual loop: Right PAD 1 | Note 32 ch9 | Deck B: double speed on / off | Note 32 ch9, velocity 127 |
| Manual loop: Right PAD 2 | Note 33 ch9 | Deck B: mirror vertical on / off | Note 33 ch9, velocity 127 |
| Manual loop: Right PAD 3 | Note 34 ch9 | Deck B: flip horizontal on / off | Note 34 ch9, velocity 127 |
| Manual loop: Right PAD 4 | Note 35 ch9 | Deck B: flip vertical on / off | Note 35 ch9, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: recall effect chain 1 | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: recall effect chain 2 | Note 49 ch8, velocity 127 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: recall effect chain 3 | Note 50 ch8, velocity 127 |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: recall effect chain 4 | Note 51 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch9 | Deck B: recall effect chain 1 | Note 48 ch9, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch9 | Deck B: recall effect chain 2 | Note 49 ch9, velocity 127 |
| Sampler: Right PAD 3 | Note 50 ch9 | Deck B: recall effect chain 3 | Note 50 ch9, velocity 127 |
| Sampler: Right PAD 4 | Note 51 ch9 | Deck B: recall effect chain 4 | Note 51 ch9, velocity 127 |

### Left Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Left PAD 1 | Note 80 ch8 | Recall snapshot 1 | Note 80 ch8, velocity 127 |
| Roll: Left PAD 2 | Note 81 ch8 | Recall snapshot 2 | Note 81 ch8, velocity 127 |
| Roll: Left PAD 3 | Note 82 ch8 | Recall snapshot 3 | Note 82 ch8, velocity 127 |
| Roll: Left PAD 4 | Note 83 ch8 | Recall snapshot 4 | Note 83 ch8, velocity 127 |

### Right Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Right PAD 1 | Note 80 ch9 | Auto-cut mode: cut | Note 80 ch9, velocity 127 |
| Roll: Right PAD 2 | Note 81 ch9 | Auto-cut mode: fade | Note 81 ch9, velocity 127 |
| Roll: Right PAD 3 | Note 82 ch9 | Auto-cut mode: alternate | Note 82 ch9, velocity 127 |
| Roll: Right PAD 4 | Note 83 ch9 | Audio triggers the transition on / off | Note 83 ch9, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD | Note 88 ch7 | Deck A: empty the deck | Note 88 ch7, velocity 127 |
| SHIFT + Left CUE (2) | Note 104 ch1 | Deck A: previous preset, by itself | Note 104 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: next preset, by itself | Note 71 ch1, velocity 127 |
| SHIFT + Left CUE (1) | Note 72 ch1 | Deck A: speed follows the tempo on / off | Note 72 ch1, velocity 127 |
| SHIFT + Left SYNC | Note 92 ch1 | Deck A: random presets, by itself | Note 92 ch1, velocity 127 |
| SHIFT + Left FX1 1 | Note 99 ch5 | Deck A: hard cuts, no blend between presets on / off | Note 99 ch5, velocity 127 |
| SHIFT + Left FX1 2 | Note 100 ch5 | Deck A: 3D FX on / off | Note 100 ch5, velocity 127 |
| SHIFT + Left FX1 3 | Note 101 ch5 | Deck A: edge detect on / off | Note 101 ch5, velocity 127 |
| SHIFT + Left KEY LOCK | Note 96 ch1 | Deck A: jump to a random frame | Note 96 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD | Note 89 ch7 | Deck B: empty the deck | Note 89 ch7, velocity 127 |
| SHIFT + Right CUE (2) | Note 104 ch2 | Deck B: previous preset, by itself | Note 104 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: next preset, by itself | Note 71 ch2, velocity 127 |
| SHIFT + Right CUE (1) | Note 72 ch2 | Deck B: speed follows the tempo on / off | Note 72 ch2, velocity 127 |
| SHIFT + Right SYNC | Note 92 ch2 | Deck B: random presets, by itself | Note 92 ch2, velocity 127 |
| SHIFT + Right FX2 1 | Note 99 ch6 | Deck B: hard cuts, no blend between presets on / off | Note 99 ch6, velocity 127 |
| SHIFT + Right FX2 2 | Note 100 ch6 | Deck B: 3D FX on / off | Note 100 ch6, velocity 127 |
| SHIFT + Right FX2 3 | Note 101 ch6 | Deck B: edge detect on / off | Note 101 ch6, velocity 127 |
| SHIFT + Right KEY LOCK | Note 96 ch2 | Deck B: jump to a random frame | Note 96 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, from Mixxx's mapping, made by owners of the hardware; github.com/openwave-studio/opendj (GPL-2.0-or-later).
