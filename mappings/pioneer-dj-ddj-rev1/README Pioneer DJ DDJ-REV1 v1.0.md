# Pioneer DJ DDJ-REV1 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 118 mappings, plus 16 preset launching pads. 100 controls echo. Not yet tried on a real Pioneer DJ DDJ-REV1.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-REV1.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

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
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left TRIM | CC 4 ch1 | Deck A: 3D FX mix | none |
| Left HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left LEVEL | CC 13 ch7 | Deck A: effect 1 mix | none |
| Left FILTER | CC 23 ch7 | Deck A: hue | none |
| Left MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| CH FADER (1) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right TRIM | CC 4 ch2 | Deck B: 3D FX mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right FILTER | CC 24 ch7 | Deck B: hue | none |
| Right LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| CH FADER (2) | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BROWSE | CC 64 ch7 | Scroll the preset list | none |
| LOCK ON / ON (1) | Note 80 ch5 | Cut to the other deck | Note 80 ch5, velocity 127 |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| LOCK ON / ON (2) | Note 80 ch6 | Fade to the other deck | Note 80 ch6, velocity 127 |
| 1 (1) | Note 112 ch5 | Strobe (hold) | Note 112 ch5, velocity 127 |
| 2 (1) | Note 113 ch5 | Blackout (hold) | Note 113 ch5, velocity 127 |
| 3 (1) | Note 114 ch5 | Invert the picture (hold) | Note 114 ch5, velocity 127 |
| 1 (2) | Note 112 ch6 | Tap the tempo | Note 112 ch6, velocity 127 |
| 2 (2) | Note 113 ch6 | Auto-cut on / off | Note 113 ch6, velocity 127 |
| 3 (2) | Note 114 ch6 | Go to the other deck (hold) | Note 114 ch6, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOAD | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left AUTO LOOP (1) | Note 20 ch1 | Deck A: speed follows the tempo on / off | Note 20 ch1, velocity 127 |
| Left 1/2X | Note 18 ch1 | Deck A: half speed on / off | Note 18 ch1, velocity 127 |
| Left 2X | Note 19 ch1 | Deck A: double speed on / off | Note 19 ch1, velocity 127 |
| Left SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left AUTO LOOP (2) | Note 30 ch1 | Deck A: effect 1 on / off | Note 30 ch1, velocity 127 |
| CH CUE (1) | Note 84 ch1 | Cut to deck A | Note 84 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |

### Right buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right AUTO LOOP (1) | Note 20 ch2 | Deck B: speed follows the tempo on / off | Note 20 ch2, velocity 127 |
| Right 1/2X | Note 18 ch2 | Deck B: half speed on / off | Note 18 ch2, velocity 127 |
| Right 2X | Note 19 ch2 | Deck B: double speed on / off | Note 19 ch2, velocity 127 |
| Right SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right AUTO LOOP (2) | Note 30 ch2 | Deck B: effect 1 on / off | Note 30 ch2, velocity 127 |
| CH CUE (2) | Note 84 ch2 | Cut to deck B | Note 84 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |

### Left Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Left PAD 1 | Note 16 ch8 | Deck A: effect 2 on / off | Note 16 ch8, velocity 127 |
| Auto loop: Left PAD 2 | Note 17 ch8 | Deck A: effect 3 on / off | Note 17 ch8, velocity 127 |
| Auto loop: Left PAD 3 | Note 18 ch8 | Deck A: effect 4 on / off | Note 18 ch8, velocity 127 |
| Auto loop: Left PAD 4 | Note 19 ch8 | Deck A: tile FX on / off | Note 19 ch8, velocity 127 |
| Auto loop: Left PAD 5 | Note 20 ch8 | Deck A: mirror horizontal on / off | Note 20 ch8, velocity 127 |
| Auto loop: Left PAD 6 | Note 21 ch8 | Deck A: 3D FX on / off | Note 21 ch8, velocity 127 |
| Auto loop: Left PAD 7 | Note 22 ch8 | Deck A: edge detect on / off | Note 22 ch8, velocity 127 |
| Auto loop: Left PAD 8 | Note 23 ch8 | Deck A: luma key on / off | Note 23 ch8, velocity 127 |

### Right Auto loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Auto loop: Right PAD 1 | Note 16 ch10 | Deck B: effect 2 on / off | Note 16 ch10, velocity 127 |
| Auto loop: Right PAD 2 | Note 17 ch10 | Deck B: effect 3 on / off | Note 17 ch10, velocity 127 |
| Auto loop: Right PAD 3 | Note 18 ch10 | Deck B: effect 4 on / off | Note 18 ch10, velocity 127 |
| Auto loop: Right PAD 4 | Note 19 ch10 | Deck B: tile FX on / off | Note 19 ch10, velocity 127 |
| Auto loop: Right PAD 5 | Note 20 ch10 | Deck B: mirror horizontal on / off | Note 20 ch10, velocity 127 |
| Auto loop: Right PAD 6 | Note 21 ch10 | Deck B: 3D FX on / off | Note 21 ch10, velocity 127 |
| Auto loop: Right PAD 7 | Note 22 ch10 | Deck B: edge detect on / off | Note 22 ch10, velocity 127 |
| Auto loop: Right PAD 8 | Note 23 ch10 | Deck B: luma key on / off | Note 23 ch10, velocity 127 |

### Left Tracking pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Tracking: Left PAD 1 | Note 32 ch8 | Deck A: play the frames backwards (hold) | Note 32 ch8, velocity 127 |
| Tracking: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 127 |
| Tracking: Left PAD 3 | Note 34 ch8 | Deck A: hard cuts, no blend between presets on / off | Note 34 ch8, velocity 127 |
| Tracking: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 127 |
| Tracking: Left PAD 5 | Note 36 ch8 | Deck A: play the animation backwards (hold) | Note 36 ch8, velocity 127 |
| Tracking: Left PAD 6 | Note 37 ch8 | Deck A: flip horizontal on / off | Note 37 ch8, velocity 127 |
| Tracking: Left PAD 7 | Note 38 ch8 | Random colours on both decks | Note 38 ch8, velocity 127 |
| Tracking: Left PAD 8 | Note 39 ch8 | Deck A: jump to a random frame | Note 39 ch8, velocity 127 |

### Right Tracking pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Tracking: Right PAD 1 | Note 32 ch10 | Deck B: play the frames backwards (hold) | Note 32 ch10, velocity 127 |
| Tracking: Right PAD 2 | Note 33 ch10 | Deck B: bypass effect 3 (hold) | Note 33 ch10, velocity 127 |
| Tracking: Right PAD 3 | Note 34 ch10 | Deck B: hard cuts, no blend between presets on / off | Note 34 ch10, velocity 127 |
| Tracking: Right PAD 4 | Note 35 ch10 | TAKE the waiting preset | Note 35 ch10, velocity 127 |
| Tracking: Right PAD 5 | Note 36 ch10 | Deck B: play the animation backwards (hold) | Note 36 ch10, velocity 127 |
| Tracking: Right PAD 6 | Note 37 ch10 | Deck B: flip horizontal on / off | Note 37 ch10, velocity 127 |
| Tracking: Right PAD 7 | Note 38 ch10 | Auto-cut half as often | Note 38 ch10, velocity 127 |
| Tracking: Right PAD 8 | Note 39 ch10 | Deck B: jump to a random frame | Note 39 ch10, velocity 127 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: random presets, by itself | Note 48 ch8, velocity 127 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: mirror vertical on / off | Note 49 ch8, velocity 127 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: next preset, by itself | Note 50 ch8, velocity 127 |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: flip vertical on / off | Note 51 ch8, velocity 127 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: previous preset, by itself | Note 52 ch8, velocity 127 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: recall effect chain 1 | Note 53 ch8, velocity 127 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: recall effect chain 2 | Note 54 ch8, velocity 127 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: recall effect chain 3 | Note 55 ch8, velocity 127 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: random presets, by itself | Note 48 ch10, velocity 127 |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: mirror vertical on / off | Note 49 ch10, velocity 127 |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: next preset, by itself | Note 50 ch10, velocity 127 |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: flip vertical on / off | Note 51 ch10, velocity 127 |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: previous preset, by itself | Note 52 ch10, velocity 127 |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: recall effect chain 1 | Note 53 ch10, velocity 127 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: recall effect chain 2 | Note 54 ch10, velocity 127 |
| Sampler: Right PAD 8 | Note 55 ch10 | Deck B: recall effect chain 3 | Note 55 ch10, velocity 127 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD | Note 88 ch7 | Deck A: empty the deck | Note 88 ch7, velocity 127 |
| SHIFT + Left SYNC | Note 92 ch1 | Deck A: recall effect chain 4 | Note 92 ch1, velocity 127 |
| SHIFT + CH CUE (1) | Note 104 ch1 | Deck A: link the speeds of both decks on / off | Note 104 ch1, velocity 127 |
| SHIFT + Left PLAY/PAUSE | Note 71 ch1 | Deck A: all effects off | Note 71 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | Deck A: playlist on / off | Note 72 ch1, velocity 127 |
| SHIFT + Left AUTO LOOP (1) | Note 80 ch1 | Deck A: chroma key on / off | Note 80 ch1, velocity 127 |
| SHIFT + Left 1/2X | Note 16 ch1 | Deck A: hard cuts for the AUTO row on / off | Note 16 ch1, velocity 127 |
| SHIFT + Left 2X | Note 17 ch1 | Deck A: bypass effect 1 (hold) | Note 17 ch1, velocity 127 |
| SHIFT + Left AUTO LOOP (2) | Note 107 ch1 | Deck A: bypass effect 2 (hold) | Note 107 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD | Note 89 ch7 | Deck B: empty the deck | Note 89 ch7, velocity 127 |
| SHIFT + Right SYNC | Note 92 ch2 | Deck B: recall effect chain 4 | Note 92 ch2, velocity 127 |
| SHIFT + CH CUE (2) | Note 104 ch2 | Deck B: link the speeds of both decks on / off | Note 104 ch2, velocity 127 |
| SHIFT + Right PLAY/PAUSE | Note 71 ch2 | Deck B: all effects off | Note 71 ch2, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | Deck B: playlist on / off | Note 72 ch2, velocity 127 |
| SHIFT + Right AUTO LOOP (1) | Note 80 ch2 | Deck B: chroma key on / off | Note 80 ch2, velocity 127 |
| SHIFT + Right 1/2X | Note 16 ch2 | Deck B: hard cuts for the AUTO row on / off | Note 16 ch2, velocity 127 |
| SHIFT + Right 2X | Note 17 ch2 | Deck B: bypass effect 1 (hold) | Note 17 ch2, velocity 127 |
| SHIFT + Right AUTO LOOP (2) | Note 107 ch2 | Deck B: bypass effect 2 (hold) | Note 107 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + LOCK ON / ON (1) | Note 102 ch5 | Audio triggers the transition on / off | Note 102 ch5, velocity 127 |
| SHIFT + LOCK ON / ON (2) | Note 102 ch6 | Autopilot on / off | Note 102 ch6, velocity 127 |
| SHIFT + 1 (1) | Note 99 ch5 | TRIGGER: presets wait for TAKE on / off | Note 99 ch5, velocity 127 |
| SHIFT + 2 (1) | Note 6 ch5 | Previous page of presets | Note 6 ch5, velocity 127 |
| SHIFT + 3 (1) | Note 7 ch5 | Next page of presets | Note 7 ch5, velocity 127 |
| SHIFT + 1 (2) | Note 99 ch6 | Tempo back to automatic | Note 99 ch6, velocity 127 |
| SHIFT + 2 (2) | Note 6 ch6 | Strobe on / off | Note 6 ch6, velocity 127 |
| SHIFT + 3 (2) | Note 7 ch6 | Blackout on the beat on / off | Note 7 ch6, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), taken from AlphaTheta's MIDI message list.
