# AlphaTheta DDJ-GRV6 mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 177 mappings, plus 16 preset launching pads. 134 controls echo. Not yet tried on a real AlphaTheta DDJ-GRV6.

**Ready to use with the factory settings.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Keep the left side on deck 1 and the right side on deck 2. Decks 3 and 4 send other numbers, which are not mapped.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the AlphaTheta DDJ-GRV6.

## Preset launching

Deck A: notes 0 to 7 ch8. Deck B: notes 0 to 7 ch10. Each block covers 1 row of 8 presets, so the PRESETS tab should show 8 columns or more. The pads follow the scrolling.

## Lights

Pads: blue = preset, red = playing on deck A, purple = playing on deck B. Function pads: orange = deck A, blue = deck B, yellow = the mix, pink = strobe and blackout. Buttons light while their function is on.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs.

## All controls

(hold) means it works while pressed.

### Left mixer channel, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left GAIN | CC 18 ch1 | Deck A: effect 2 mix | none |
| Left TRIM 3 | CC 4 ch3 | Deck A: hue spin | none |
| Left TRIM 1 | CC 4 ch1 | Deck A: effect 3 mix | none |
| Left HI 3 | CC 7 ch3 | Deck A: tile copies across | none |
| Left HI 1 | CC 7 ch1 | Deck A: hue of the reds | none |
| Left MID 3 | CC 11 ch3 | Deck A: tile copies down | none |
| Left MID 1 | CC 11 ch1 | Deck A: hue of the greens | none |
| Left LOW 3 | CC 15 ch3 | Deck A: luma key threshold | none |
| Left LOW 1 | CC 15 ch1 | Deck A: hue of the blues | none |
| Left COLOR 3 | CC 25 ch7 | Deck A: edge intensity | none |
| Left COLOR 1 | CC 23 ch7 | Deck A: effect 1 mix | none |
| CHANNEL FADER 3, press | Note 102 ch3 | Deck A: effect 4 mix back to default | none |

### Left mixer channel, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CHANNEL FADER 3 | CC 19 ch3 | Deck A: effect 4 mix | none |
| CHANNEL FADER 1, press | Note 102 ch1 | Deck A: opacity back to default | none |
| CHANNEL FADER 1 | CC 19 ch1 | Deck A: opacity | none |

### Right mixer channel, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right GAIN | CC 18 ch2 | Deck B: effect 2 mix | none |
| Right TRIM 2 | CC 4 ch2 | Deck B: effect 3 mix | none |
| Right TRIM 4 | CC 4 ch4 | Deck B: hue spin | none |
| Right HI 2 | CC 7 ch2 | Deck B: hue of the reds | none |
| Right HI 4 | CC 7 ch4 | Deck B: tile copies across | none |
| Right MID 2 | CC 11 ch2 | Deck B: hue of the greens | none |
| Right MID 4 | CC 11 ch4 | Deck B: tile copies down | none |
| Right LOW 2 | CC 15 ch2 | Deck B: hue of the blues | none |
| Right LOW 4 | CC 15 ch4 | Deck B: luma key threshold | none |
| Right COLOR 2 | CC 24 ch7 | Deck B: effect 1 mix | none |
| Right COLOR 4 | CC 26 ch7 | Deck B: edge intensity | none |
| CHANNEL FADER 2, press | Note 102 ch2 | Deck B: opacity back to default | none |

### Right mixer channel, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| CHANNEL FADER 2 | CC 19 ch2 | Deck B: opacity | none |
| CHANNEL FADER 4, press | Note 102 ch4 | Deck B: effect 4 mix back to default | none |
| CHANNEL FADER 4 | CC 19 ch4 | Deck B: effect 4 mix | none |

### Left knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |

### Right knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |

### Middle knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SMART ROTARY SELECTOR, press | Note 65 ch7 | Next page of presets | Note 65 ch7, velocity 127 |
| SMART ROTARY SELECTOR | CC 64 ch7 | Scroll the preset list | none |
| LEVEL/DEPTH | CC 2 ch5 | Strobe intensity | none |
| CROSSFADER, press | Note 80 ch7 | Cut to the other deck | Note 80 ch7, velocity 127 |
| CROSSFADER | CC 31 ch7 | Crossfader, deck A to deck B | none |

### Middle buttons

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| DISCOVER | Note 53 ch7 | Strobe (hold) | Note 53 ch7, velocity 127 |
| BACK | Note 101 ch7 | Previous page of presets | Note 101 ch7, velocity 127 |
| VIEW | Note 122 ch7 | Blackout (hold) | Note 122 ch7, velocity 127 |
| PREVIEW | Note 54 ch7 | Fade to the other deck | Note 54 ch7, velocity 127 |
| MASTER CUE | Note 99 ch7 | Crossfader to the middle | Note 99 ch7, velocity 127 |
| SOUND COLOR FX | Note 0 ch7 | Invert the picture (hold) | Note 0 ch7, velocity 127 |
| CH SELECT 1 | Note 16 ch5 | Tap the tempo | Note 16 ch5, velocity 127 |
| CH SELECT 3 | Note 18 ch5 | Go to the other deck (hold) | Note 18 ch5, velocity 127 |
| CH SELECT 2 | Note 17 ch5 | Auto-cut on / off | Note 17 ch5, velocity 127 |
| CH SELECT 4 | Note 19 ch5 | TAKE the waiting preset | Note 19 ch5, velocity 127 |
| CH SELECT SP | Note 22 ch5 | Random colours on both decks | Note 22 ch5, velocity 127 |
| CH SELECT MST | Note 20 ch5 | Audio triggers the transition on / off | Note 20 ch5, velocity 127 |
| BEAT FX ON/OFF | Note 71 ch5 | Autopilot on / off | Note 71 ch5, velocity 127 |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left DRUM SWAP 1 | Note 0 ch1 | Deck A: effect 4 on / off | Note 0 ch1, velocity 127 |
| Left DRUM SWAP 2 | Note 1 ch1 | Deck A: tile FX on / off | Note 1 ch1, velocity 127 |
| Left DRUM SWAP 3 | Note 2 ch1 | Deck A: mirror horizontal on / off | Note 2 ch1, velocity 127 |
| Left DRUM SWAP 4 | Note 3 ch1 | Deck A: play the frames backwards (hold) | Note 3 ch1, velocity 127 |
| Left CAPTURE | Note 8 ch1 | Deck A: half speed on / off | Note 8 ch1, velocity 127 |
| Left DRUM ROLL 1 | Note 4 ch1 | Deck A: double speed on / off | Note 4 ch1, velocity 127 |
| Left DRUM ROLL 2 | Note 5 ch1 | Deck A: speed follows the tempo on / off | Note 5 ch1, velocity 127 |
| Left DRUM ROLL 3 | Note 6 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 6 ch1, velocity 127 |
| Left DRUM ROLL 4 | Note 7 ch1 | Deck A: play the animation backwards (hold) | Note 7 ch1, velocity 127 |
| Left LOAD 3 | Note 72 ch7 | Deck A: random colours | Note 72 ch7, velocity 127 |
| Left LOAD 1 | Note 70 ch7 | Deck A: effect 1 on / off | Note 70 ch7, velocity 127 |
| Left IN/4 BEAT | Note 16 ch1 | Deck A: 3D FX on / off | Note 16 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left OUT | Note 17 ch1 | Deck A: edge detect on / off | Note 17 ch1, velocity 127 |
| Left RELOOP/EXIT | Note 77 ch1 | Deck A: flip horizontal on / off | Note 77 ch1, velocity 127 |
| Left CUE/LOOP CALL ◀ | Note 81 ch1 | Deck A: recall effect chain 3 | Note 81 ch1, velocity 127 |
| Left CUE/LOOP CALL ▶ | Note 83 ch1 | Deck A: recall effect chain 4 | Note 83 ch1, velocity 127 |
| Left MEMORY | Note 61 ch1 | Deck A: jump to a random frame | Note 61 ch1, velocity 127 |
| Left SLIP | Note 64 ch1 | Deck A: luma key on / off | Note 64 ch1, velocity 127 |
| Left QUANTIZE | Note 53 ch1 | Deck A: random presets, by itself | Note 53 ch1, velocity 127 |
| Left BEAT ◀ | Note 74 ch5 | Deck A: next preset, by itself | Note 74 ch5, velocity 127 |
| Left CUE 3 | Note 84 ch3 | Cut to deck A | Note 84 ch3, velocity 127 |
| Left CUE 1 | Note 84 ch1 | Deck A: effect 2 on / off | Note 84 ch1, velocity 127 |
| Left MASTER TEMPO | Note 26 ch1 | Deck A: link the speeds of both decks on / off | Note 26 ch1, velocity 127 |
| Left CUE | Note 12 ch1 | Deck A: previous preset | Note 12 ch1, velocity 127 |

### Left buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left BEAT SYNC | Note 88 ch1 | Deck A: random preset | Note 88 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 11 ch1 | Deck A: next preset | Note 11 ch1, velocity 127 |
| Left KEY SYNC | Note 101 ch1 | Deck A: effect 3 on / off | Note 101 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOAD 2 | Note 71 ch7 | Deck B: effect 1 on / off | Note 71 ch7, velocity 127 |
| Right LOAD 4 | Note 73 ch7 | Deck B: random colours | Note 73 ch7, velocity 127 |
| Right DRUM SWAP 1 | Note 0 ch2 | Deck B: effect 4 on / off | Note 0 ch2, velocity 127 |
| Right DRUM SWAP 2 | Note 1 ch2 | Deck B: tile FX on / off | Note 1 ch2, velocity 127 |
| Right DRUM SWAP 3 | Note 2 ch2 | Deck B: mirror horizontal on / off | Note 2 ch2, velocity 127 |
| Right DRUM SWAP 4 | Note 3 ch2 | Deck B: play the frames backwards (hold) | Note 3 ch2, velocity 127 |
| Right CAPTURE | Note 8 ch2 | Deck B: half speed on / off | Note 8 ch2, velocity 127 |
| Right DRUM ROLL 1 | Note 4 ch2 | Deck B: double speed on / off | Note 4 ch2, velocity 127 |
| Right DRUM ROLL 2 | Note 5 ch2 | Deck B: speed follows the tempo on / off | Note 5 ch2, velocity 127 |
| Right DRUM ROLL 3 | Note 6 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 6 ch2, velocity 127 |
| Right DRUM ROLL 4 | Note 7 ch2 | Deck B: play the animation backwards (hold) | Note 7 ch2, velocity 127 |
| Right IN/4 BEAT | Note 16 ch2 | Deck B: 3D FX on / off | Note 16 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right OUT | Note 17 ch2 | Deck B: edge detect on / off | Note 17 ch2, velocity 127 |
| Right RELOOP/EXIT | Note 77 ch2 | Deck B: flip horizontal on / off | Note 77 ch2, velocity 127 |
| Right CUE/LOOP CALL ◀ | Note 81 ch2 | Deck B: recall effect chain 3 | Note 81 ch2, velocity 127 |
| Right CUE/LOOP CALL ▶ | Note 83 ch2 | Deck B: recall effect chain 4 | Note 83 ch2, velocity 127 |
| Right MEMORY | Note 61 ch2 | Deck B: jump to a random frame | Note 61 ch2, velocity 127 |
| Right SLIP | Note 64 ch2 | Deck B: luma key on / off | Note 64 ch2, velocity 127 |
| Right QUANTIZE | Note 53 ch2 | Deck B: random presets, by itself | Note 53 ch2, velocity 127 |
| Right BEAT ▶ | Note 75 ch5 | Deck B: next preset, by itself | Note 75 ch5, velocity 127 |
| Right CUE 2 | Note 84 ch2 | Deck B: effect 2 on / off | Note 84 ch2, velocity 127 |
| Right CUE 4 | Note 84 ch4 | Cut to deck B | Note 84 ch4, velocity 127 |
| Right MASTER TEMPO | Note 26 ch2 | Deck B: link the speeds of both decks on / off | Note 26 ch2, velocity 127 |
| Right CUE | Note 12 ch2 | Deck B: previous preset | Note 12 ch2, velocity 127 |

### Right buttons, part 3

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right BEAT SYNC | Note 88 ch2 | Deck B: random preset | Note 88 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 11 ch2 | Deck B: next preset | Note 11 ch2, velocity 127 |
| Right KEY SYNC | Note 101 ch2 | Deck B: effect 3 on / off | Note 101 ch2, velocity 127 |

### Left Stems pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Stems: Left PAD 1 | Note 16 ch8 | Deck A: previous preset, by itself | Note 16 ch8, velocity 37 |
| Stems: Left PAD 2 | Note 17 ch8 | Deck A: recall effect chain 1 | Note 17 ch8, velocity 37 |
| Stems: Left PAD 3 | Note 18 ch8 | Deck A: recall effect chain 2 | Note 18 ch8, velocity 37 |
| Stems: Left PAD 4 | Note 19 ch8 | Deck A: mirror vertical on / off | Note 19 ch8, velocity 37 |
| Stems: Left PAD 5 | Note 20 ch8 | Deck A: flip vertical on / off | Note 20 ch8, velocity 37 |
| Stems: Left PAD 6 | Note 21 ch8 | Deck A: all effects off | Note 21 ch8, velocity 37 |
| Stems: Left PAD 7 | Note 22 ch8 | Deck A: playlist on / off | Note 22 ch8, velocity 37 |
| Stems: Left PAD 8 | Note 23 ch8 | Deck A: chroma key on / off | Note 23 ch8, velocity 37 |

### Right Stems pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Stems: Right PAD 1 | Note 16 ch10 | Deck B: previous preset, by itself | Note 16 ch10, velocity 1 |
| Stems: Right PAD 2 | Note 17 ch10 | Deck B: recall effect chain 1 | Note 17 ch10, velocity 1 |
| Stems: Right PAD 3 | Note 18 ch10 | Deck B: recall effect chain 2 | Note 18 ch10, velocity 1 |
| Stems: Right PAD 4 | Note 19 ch10 | Deck B: mirror vertical on / off | Note 19 ch10, velocity 1 |
| Stems: Right PAD 5 | Note 20 ch10 | Deck B: flip vertical on / off | Note 20 ch10, velocity 1 |
| Stems: Right PAD 6 | Note 21 ch10 | Deck B: all effects off | Note 21 ch10, velocity 1 |
| Stems: Right PAD 7 | Note 22 ch10 | Deck B: playlist on / off | Note 22 ch10, velocity 1 |
| Stems: Right PAD 8 | Note 23 ch10 | Deck B: chroma key on / off | Note 23 ch10, velocity 1 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 32 ch8 | Deck A: hard cuts for the AUTO row on / off | Note 32 ch8, velocity 37 |
| Beat jump: Left PAD 2 | Note 33 ch8 | One flash | Note 33 ch8, velocity 53 |
| Beat jump: Left PAD 3 | Note 34 ch8 | Deck A: bypass effect 1 (hold) | Note 34 ch8, velocity 37 |
| Beat jump: Left PAD 4 | Note 35 ch8 | One blackout | Note 35 ch8, velocity 53 |
| Beat jump: Left PAD 5 | Note 36 ch8 | Deck A: bypass effect 2 (hold) | Note 36 ch8, velocity 37 |
| Beat jump: Left PAD 6 | Note 37 ch8 | Deck A: bypass effect 3 (hold) | Note 37 ch8, velocity 37 |
| Beat jump: Left PAD 7 | Note 38 ch8 | Deck A: bypass effect 4 (hold) | Note 38 ch8, velocity 37 |
| Beat jump: Left PAD 8 | Note 39 ch8 | Deck A: preset speed back to default | none |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 32 ch10 | Deck B: hard cuts for the AUTO row on / off | Note 32 ch10, velocity 1 |
| Beat jump: Right PAD 2 | Note 33 ch10 | Previous blend mode | Note 33 ch10, velocity 29 |
| Beat jump: Right PAD 3 | Note 34 ch10 | Deck B: bypass effect 1 (hold) | Note 34 ch10, velocity 1 |
| Beat jump: Right PAD 4 | Note 35 ch10 | Next blend mode | Note 35 ch10, velocity 29 |
| Beat jump: Right PAD 5 | Note 36 ch10 | Deck B: bypass effect 2 (hold) | Note 36 ch10, velocity 1 |
| Beat jump: Right PAD 6 | Note 37 ch10 | Deck B: bypass effect 3 (hold) | Note 37 ch10, velocity 1 |
| Beat jump: Right PAD 7 | Note 38 ch10 | Deck B: bypass effect 4 (hold) | Note 38 ch10, velocity 1 |
| Beat jump: Right PAD 8 | Note 39 ch10 | Deck B: preset speed back to default | none |

### Left Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Left PAD 1 | Note 48 ch8 | Deck A: hue back to default | none |
| Sampler: Left PAD 2 | Note 49 ch8 | Deck A: tile copies across back to default | none |
| Sampler: Left PAD 3 | Note 50 ch8 | Deck A: tile copies down back to default | none |
| Sampler: Left PAD 4 | Note 51 ch8 | Deck A: recall effect chain 5 | Note 51 ch8, velocity 37 |
| Sampler: Left PAD 5 | Note 52 ch8 | Deck A: recall effect chain 6 | Note 52 ch8, velocity 37 |
| Sampler: Left PAD 6 | Note 53 ch8 | Deck A: recall effect chain 7 | Note 53 ch8, velocity 37 |
| Sampler: Left PAD 7 | Note 54 ch8 | Deck A: recall effect chain 8 | Note 54 ch8, velocity 37 |
| Sampler: Left PAD 8 | Note 55 ch8 | TRIGGER: presets wait for TAKE on / off | Note 55 ch8, velocity 29 |

### Right Sampler pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Sampler: Right PAD 1 | Note 48 ch10 | Deck B: hue back to default | none |
| Sampler: Right PAD 2 | Note 49 ch10 | Deck B: tile copies across back to default | none |
| Sampler: Right PAD 3 | Note 50 ch10 | Deck B: tile copies down back to default | none |
| Sampler: Right PAD 4 | Note 51 ch10 | Deck B: recall effect chain 5 | Note 51 ch10, velocity 1 |
| Sampler: Right PAD 5 | Note 52 ch10 | Deck B: recall effect chain 6 | Note 52 ch10, velocity 1 |
| Sampler: Right PAD 6 | Note 53 ch10 | Deck B: recall effect chain 7 | Note 53 ch10, velocity 1 |
| Sampler: Right PAD 7 | Note 54 ch10 | Deck B: recall effect chain 8 | Note 54 ch10, velocity 1 |
| Sampler: Right PAD 8 | Note 55 ch10 | Auto-cut half as often | Note 55 ch10, velocity 29 |

### Left Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Left PAD 1 | Note 64 ch8 | Tempo back to automatic | Note 64 ch8, velocity 29 |
| Keyboard: Left PAD 2 | Note 65 ch8 | Strobe on / off | Note 65 ch8, velocity 53 |
| Keyboard: Left PAD 3 | Note 66 ch8 | Blackout on the beat on / off | Note 66 ch8, velocity 53 |
| Keyboard: Left PAD 4 | Note 67 ch8 | Auto-cut mode: cut | Note 67 ch8, velocity 29 |
| Keyboard: Left PAD 5 | Note 68 ch8 | Auto-cut mode: fade | Note 68 ch8, velocity 29 |
| Keyboard: Left PAD 6 | Note 69 ch8 | Auto-cut mode: alternate | Note 69 ch8, velocity 29 |
| Keyboard: Left PAD 7 | Note 70 ch8 | Recall snapshot 1 | Note 70 ch8, velocity 29 |
| Keyboard: Left PAD 8 | Note 71 ch8 | Recall snapshot 2 | Note 71 ch8, velocity 29 |

### Right Keyboard pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Keyboard: Right PAD 1 | Note 64 ch10 | Auto-cut twice as often | Note 64 ch10, velocity 29 |
| Keyboard: Right PAD 2 | Note 65 ch10 | Recall snapshot 3 | Note 65 ch10, velocity 29 |
| Keyboard: Right PAD 3 | Note 66 ch10 | Recall snapshot 4 | Note 66 ch10, velocity 29 |
| Keyboard: Right PAD 4 | Note 67 ch10 | Recall snapshot 5 | Note 67 ch10, velocity 29 |
| Keyboard: Right PAD 5 | Note 68 ch10 | Recall snapshot 6 | Note 68 ch10, velocity 29 |
| Keyboard: Right PAD 6 | Note 69 ch10 | Recall snapshot 7 | Note 69 ch10, velocity 29 |
| Keyboard: Right PAD 7 | Note 70 ch10 | Recall snapshot 8 | Note 70 ch10, velocity 29 |

### Left side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Left LOAD 3 | Note 96 ch7 | Deck A: empty the deck | Note 96 ch7, velocity 127 |
| SHIFT + Left LOAD 1 | Note 88 ch7 | CUT + TAKE: 1 cut, starting on deck A | Note 88 ch7, velocity 127 |
| SHIFT + Left CUE 3 | Note 57 ch3 | CUT + TAKE: 2 cuts, starting on deck A | Note 57 ch3, velocity 127 |
| SHIFT + Left CUE 1 | Note 57 ch1 | CUT + TAKE: 3 cuts, starting on deck A | Note 57 ch1, velocity 127 |
| SHIFT + Left CUE | Note 72 ch1 | CUT + TAKE: 4 cuts, starting on deck A | Note 72 ch1, velocity 127 |

### Right side with SHIFT held

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| SHIFT + Right LOAD 2 | Note 89 ch7 | CUT + TAKE: 1 cut, starting on deck B | Note 89 ch7, velocity 127 |
| SHIFT + Right LOAD 4 | Note 97 ch7 | Deck B: empty the deck | Note 97 ch7, velocity 127 |
| SHIFT + Right CUE 2 | Note 57 ch2 | CUT + TAKE: 3 cuts, starting on deck B | Note 57 ch2, velocity 127 |
| SHIFT + Right CUE 4 | Note 57 ch4 | CUT + TAKE: 2 cuts, starting on deck B | Note 57 ch4, velocity 127 |
| SHIFT + Right CUE | Note 72 ch2 | CUT + TAKE: 4 cuts, starting on deck B | Note 72 ch2, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from the maker's MIDI message list; github.com/openwave-studio/opendj (GPL-2.0-or-later).
