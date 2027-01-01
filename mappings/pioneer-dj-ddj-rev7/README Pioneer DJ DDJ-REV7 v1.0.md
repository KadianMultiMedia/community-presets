# Pioneer DJ DDJ-REV7 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 142 mappings, plus 16 preset launching pads. 116 controls echo. Not yet tried on a real Pioneer DJ DDJ-REV7.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ DDJ-REV7.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 2 rows of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BROWSE | CC 64 ch7 | Scroll the preset list | none |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left ISO HI | CC 7 ch1 | Deck A: hue of the reds | none |
| Left TRIM | CC 4 ch1 | Deck A: 3D FX mix | none |
| Left ISO MID | CC 11 ch1 | Deck A: hue of the greens | none |
| Left FILTER | CC 23 ch7 | Deck A: hue | none |
| Left ISO LOW | CC 15 ch1 | Deck A: hue of the blues | none |
| Left SAMPLER VOLUME | CC 3 ch7 | Deck A: effect 1 mix | none |
| CH FADER (1) | CC 19 ch1 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right ISO HI | CC 7 ch2 | Deck B: hue of the reds | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right ISO MID | CC 11 ch2 | Deck B: hue of the greens | none |
| Right TRIM | CC 4 ch2 | Deck B: 3D FX mix | none |
| Right ISO LOW | CC 15 ch2 | Deck B: hue of the blues | none |
| Right FILTER | CC 24 ch7 | Deck B: hue | none |
| CH FADER (2) | CC 19 ch2 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BEAT < | Note 6 ch7 | Auto-cut half as often | Note 6 ch7, velocity 127 |
| TAP | Note 10 ch7 | Tap the tempo | Note 10 ch7, velocity 127 |
| BEAT > | Note 7 ch7 | Auto-cut twice as often | Note 7 ch7, velocity 127 |
| FLANGER | Note 2 ch7 | Cut to the other deck | Note 2 ch7, velocity 127 |
| FX LEVER 1 | Note 80 ch5 | Fade to the other deck | Note 80 ch5, velocity 127 |
| LEVEL/DEPTH | CC 10 ch7 | Strobe intensity | none |
| FX LEVER 2 | Note 80 ch6 | Strobe (hold) | Note 80 ch6, velocity 127 |
| REVERB | Note 3 ch7 | Strobe on / off | Note 3 ch7, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO RANGE | Note 96 ch1 | Deck A: preset speed back to default | none |
| Left TEMPO RESET | Note 69 ch1 | Deck A: effect 1 on / off | Note 69 ch1, velocity 127 |
| Left KEY LOCK | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left BACK | Note 101 ch7 | Deck A: effect 2 on / off | Note 101 ch7, velocity 127 |
| Left LOAD | Note 70 ch7 | Deck A: random colours | Note 70 ch7, velocity 127 |
| Left AUTO LOOP | Note 20 ch1 | Deck A: speed follows the tempo on / off | Note 20 ch1, velocity 127 |
| Left LOOP 1/2X | Note 18 ch1 | Deck A: half speed on / off | Note 18 ch1, velocity 127 |
| Left LOOP 2X | Note 19 ch1 | Deck A: double speed on / off | Note 19 ch1, velocity 127 |
| Left SLIP | Note 64 ch1 | Deck A: play the animation backwards (hold) | Note 64 ch1, velocity 127 |
| Left CENSOR | Note 21 ch1 | Deck A: play the frames backwards (hold) | Note 21 ch1, velocity 127 |
| Left KEY - | Note 31 ch1 | Deck A: effect 3 on / off | Note 31 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left KEY + | Note 28 ch1 | Deck A: effect 4 on / off | Note 28 ch1, velocity 127 |
| Left INSTANT SCRATCH | Note 67 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 67 ch1, velocity 127 |
| Left SLOT 1 | Note 0 ch3 | Deck A: tile FX on / off | Note 0 ch3, velocity 127 |
| Left SLOT 2 | Note 1 ch3 | Deck A: mirror horizontal on / off | Note 1 ch3, velocity 127 |
| Left SLOT 3 | Note 2 ch3 | Deck A: 3D FX on / off | Note 2 ch3, velocity 127 |
| Left SLOT 4 | Note 3 ch3 | Deck A: edge detect on / off | Note 3 ch3, velocity 127 |
| Left ECHO | Note 0 ch7 | Deck A: flip horizontal on / off | Note 0 ch7, velocity 127 |
| Left SPIN | Note 1 ch7 | Deck A: jump to a random frame | Note 1 ch7, velocity 127 |
| Left PARAMETER < | Note 36 ch1 | Deck A: recall effect chain 1 | Note 36 ch1, velocity 127 |
| Left PARAMETER > | Note 44 ch1 | Deck A: recall effect chain 2 | Note 44 ch1, velocity 127 |
| Left SILENT CUE | Note 115 ch1 | Deck A: luma key on / off | Note 115 ch1, velocity 127 |
| Left SMOOTH ECHO | Note 9 ch7 | Deck A: random presets, by itself | Note 9 ch7, velocity 127 |

### Left buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left START/STOP | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |
| Left PITCH BEND - | Note 57 ch1 | Deck A: previous preset, by itself | Note 57 ch1, velocity 127 |
| Left PITCH BEND + | Note 58 ch1 | Deck A: next preset, by itself | Note 58 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO RANGE | Note 96 ch2 | Deck B: preset speed back to default | none |
| Right TEMPO RESET | Note 69 ch2 | Deck B: effect 1 on / off | Note 69 ch2, velocity 127 |
| Right KEY LOCK | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right LOAD | Note 71 ch7 | Deck B: random colours | Note 71 ch7, velocity 127 |
| Right AUTO LOOP | Note 20 ch2 | Deck B: speed follows the tempo on / off | Note 20 ch2, velocity 127 |
| Right LOOP 1/2X | Note 18 ch2 | Deck B: half speed on / off | Note 18 ch2, velocity 127 |
| Right LOOP 2X | Note 19 ch2 | Deck B: double speed on / off | Note 19 ch2, velocity 127 |
| Right SLIP | Note 64 ch2 | Deck B: play the animation backwards (hold) | Note 64 ch2, velocity 127 |
| Right CENSOR | Note 21 ch2 | Deck B: play the frames backwards (hold) | Note 21 ch2, velocity 127 |
| Right KEY - | Note 31 ch2 | Deck B: effect 3 on / off | Note 31 ch2, velocity 127 |
| Right KEY + | Note 28 ch2 | Deck B: effect 4 on / off | Note 28 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BRAKE | Note 4 ch7 | Deck B: effect 2 on / off | Note 4 ch7, velocity 127 |
| Right INSTANT SCRATCH | Note 67 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 67 ch2, velocity 127 |
| Right SLOT 1 | Note 0 ch4 | Deck B: tile FX on / off | Note 0 ch4, velocity 127 |
| Right SLOT 2 | Note 1 ch4 | Deck B: mirror horizontal on / off | Note 1 ch4, velocity 127 |
| Right SLOT 3 | Note 2 ch4 | Deck B: 3D FX on / off | Note 2 ch4, velocity 127 |
| Right SLOT 4 | Note 3 ch4 | Deck B: edge detect on / off | Note 3 ch4, velocity 127 |
| Right SILENT CUE | Note 115 ch2 | Deck B: luma key on / off | Note 115 ch2, velocity 127 |
| Right PARAMETER < | Note 36 ch2 | Deck B: recall effect chain 1 | Note 36 ch2, velocity 127 |
| Right PARAMETER > | Note 44 ch2 | Deck B: recall effect chain 2 | Note 44 ch2, velocity 127 |
| Right START/STOP | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |
| Right PITCH BEND - | Note 57 ch2 | Deck B: previous preset, by itself | Note 57 ch2, velocity 127 |
| Right PITCH BEND + | Note 58 ch2 | Deck B: next preset, by itself | Note 58 ch2, velocity 127 |

### Left Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Left PAD 1 | Note 16 ch8 | Deck A: recall effect chain 3 | Note 16 ch8, velocity 37 |
| Roll: Left PAD 2 | Note 17 ch8 | Deck A: recall effect chain 4 | Note 17 ch8, velocity 37 |
| Roll: Left PAD 3 | Note 18 ch8 | Deck A: mirror vertical on / off | Note 18 ch8, velocity 37 |
| Roll: Left PAD 4 | Note 19 ch8 | Deck A: flip vertical on / off | Note 19 ch8, velocity 37 |
| Roll: Left PAD 5 | Note 20 ch8 | Deck A: all effects off | Note 20 ch8, velocity 37 |
| Roll: Left PAD 6 | Note 21 ch8 | Deck A: playlist on / off | Note 21 ch8, velocity 37 |
| Roll: Left PAD 7 | Note 22 ch8 | Deck A: chroma key on / off | Note 22 ch8, velocity 37 |
| Roll: Left PAD 8 | Note 23 ch8 | Deck A: hard cuts for the AUTO row on / off | Note 23 ch8, velocity 37 |

### Right Roll pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Roll: Right PAD 1 | Note 16 ch10 | Deck B: recall effect chain 3 | Note 16 ch10, velocity 1 |
| Roll: Right PAD 2 | Note 17 ch10 | Deck B: recall effect chain 4 | Note 17 ch10, velocity 1 |
| Roll: Right PAD 3 | Note 18 ch10 | Deck B: mirror vertical on / off | Note 18 ch10, velocity 1 |
| Roll: Right PAD 4 | Note 19 ch10 | Deck B: flip vertical on / off | Note 19 ch10, velocity 1 |
| Roll: Right PAD 5 | Note 20 ch10 | Deck B: all effects off | Note 20 ch10, velocity 1 |
| Roll: Right PAD 6 | Note 21 ch10 | Deck B: playlist on / off | Note 21 ch10, velocity 1 |
| Roll: Right PAD 7 | Note 22 ch10 | Deck B: chroma key on / off | Note 22 ch10, velocity 1 |
| Roll: Right PAD 8 | Note 23 ch10 | Deck B: hard cuts for the AUTO row on / off | Note 23 ch10, velocity 1 |

### Left Saved loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Saved loop: Left PAD 1 | Note 32 ch8 | Deck A: bypass effect 1 (hold) | Note 32 ch8, velocity 37 |
| Saved loop: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 53 |
| Saved loop: Left PAD 3 | Note 34 ch8 | Blackout (hold) | Note 34 ch8, velocity 53 |
| Saved loop: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 53 |
| Saved loop: Left PAD 5 | Note 36 ch8 | Invert the picture (hold) | Note 36 ch8, velocity 53 |
| Saved loop: Left PAD 6 | Note 37 ch8 | Deck A: bypass effect 2 (hold) | Note 37 ch8, velocity 37 |
| Saved loop: Left PAD 7 | Note 38 ch8 | Random colours on both decks | Note 38 ch8, velocity 29 |
| Saved loop: Left PAD 8 | Note 39 ch8 | Auto-cut on / off | Note 39 ch8, velocity 29 |

### Right Saved loop pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Saved loop: Right PAD 1 | Note 32 ch10 | Deck B: bypass effect 1 (hold) | Note 32 ch10, velocity 1 |
| Saved loop: Right PAD 2 | Note 33 ch10 | Deck B: flip horizontal on / off | Note 33 ch10, velocity 1 |
| Saved loop: Right PAD 3 | Note 34 ch10 | Crossfader to the middle | Note 34 ch10, velocity 29 |
| Saved loop: Right PAD 4 | Note 35 ch10 | TAKE the waiting preset | Note 35 ch10, velocity 29 |
| Saved loop: Right PAD 5 | Note 36 ch10 | Previous blend mode | Note 36 ch10, velocity 29 |
| Saved loop: Right PAD 6 | Note 37 ch10 | Deck B: bypass effect 2 (hold) | Note 37 ch10, velocity 1 |
| Saved loop: Right PAD 7 | Note 38 ch10 | Deck B: jump to a random frame | Note 38 ch10, velocity 1 |
| Saved loop: Right PAD 8 | Note 39 ch10 | Deck B: random presets, by itself | Note 39 ch10, velocity 1 |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: bypass effect 3 (hold) | Note 48 ch8, velocity 37 |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: bypass effect 4 (hold) | Note 49 ch8, velocity 37 |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: hue back to default | none |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: tile copies across back to default | none |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: tile copies down back to default | none |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: recall effect chain 5 | Note 53 ch8, velocity 37 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: recall effect chain 6 | Note 54 ch8, velocity 37 |
| Sampler: Left PAD 8 | Note 55 ch8 | Deck A: recall effect chain 7 | Note 55 ch8, velocity 37 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: bypass effect 3 (hold) | Note 48 ch10, velocity 1 |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: bypass effect 4 (hold) | Note 49 ch10, velocity 1 |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: hue back to default | none |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: tile copies across back to default | none |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: tile copies down back to default | none |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: recall effect chain 5 | Note 53 ch10, velocity 1 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: recall effect chain 6 | Note 54 ch10, velocity 1 |
| Sampler: Right PAD 8 | Note 55 ch10 | Deck B: recall effect chain 7 | Note 55 ch10, velocity 1 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left SYNC | Note 92 ch1 | Deck A: recall effect chain 8 | Note 92 ch1, velocity 127 |
| SHIFT + Left LOAD | Note 93 ch7 | Deck A: empty the deck | Note 93 ch7, velocity 127 |
| SHIFT + Left START/STOP | Note 71 ch1 | CUT + TAKE: 1 cut, starting on deck A | Note 71 ch1, velocity 127 |
| SHIFT + Left TEMPO RANGE | Note 52 ch1 | CUT + TAKE: 2 cuts, starting on deck A | Note 52 ch1, velocity 127 |
| SHIFT + Left TEMPO RESET | Note 55 ch1 | CUT + TAKE: 3 cuts, starting on deck A | Note 55 ch1, velocity 127 |
| SHIFT + Left KEY LOCK | Note 25 ch1 | CUT + TAKE: 4 cuts, starting on deck A | Note 25 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right SYNC | Note 92 ch2 | Deck B: recall effect chain 8 | Note 92 ch2, velocity 127 |
| SHIFT + Right LOAD | Note 109 ch7 | Deck B: empty the deck | Note 109 ch7, velocity 127 |
| SHIFT + Right START/STOP | Note 71 ch2 | CUT + TAKE: 1 cut, starting on deck B | Note 71 ch2, velocity 127 |
| SHIFT + Right TEMPO RANGE | Note 52 ch2 | CUT + TAKE: 2 cuts, starting on deck B | Note 52 ch2, velocity 127 |
| SHIFT + Right TEMPO RESET | Note 55 ch2 | CUT + TAKE: 3 cuts, starting on deck B | Note 55 ch2, velocity 127 |
| SHIFT + Right KEY LOCK | Note 25 ch2 | CUT + TAKE: 4 cuts, starting on deck B | Note 25 ch2, velocity 127 |
| SHIFT + Right AUTO LOOP | Note 80 ch2 | Next blend mode | Note 80 ch2, velocity 127 |

### Middle section with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + BEAT < | Note 18 ch7 | Go to the other deck (hold) | Note 18 ch7, velocity 127 |
| SHIFT + TAP | Note 22 ch7 | Audio triggers the transition on / off | Note 22 ch7, velocity 127 |
| SHIFT + BEAT > | Note 19 ch7 | Autopilot on / off | Note 19 ch7, velocity 127 |
| SHIFT + FLANGER | Note 14 ch7 | TRIGGER: presets wait for TAKE on / off | Note 14 ch7, velocity 127 |
| SHIFT + REVERB | Note 15 ch7 | Previous page of presets | Note 15 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: the panel measurements in github.com/alex-foster-personal/opendj (Apache-2.0), taken from AlphaTheta's MIDI message list.
