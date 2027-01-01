# Pioneer DJ XDJ-RR mapping for MD-VJ, version 1.0

Made 1 January 2027 for MD-VJ 1.3.1 (53). 125 mappings, plus 8 preset launching pads. 106 controls echo. Not yet tried on a real Pioneer DJ XDJ-RR.

**Check first: part of its numbers could not be confirmed.**

## On the controller

1. Quit rekordbox, Serato, djay and other DJ software first: they also answer the controller and send it their own lights.
2. Switch the unit to PC control: connect it by USB and choose the computer as the source, the way you do for rekordbox performance mode.

## Import

1. MD-VJ > MIDI & DATA tab > MIDI SETTINGS FILE > **EXPORT**, to keep your present set-up.
2. **IMPORT**, and choose the .json file. It replaces your MIDI, audio, beat, accent and key mappings, the DATA settings and PRESET LAUNCHING. The keys go back to the ones MD-VJ starts with.
3. On the CONTROLLER LIGHTS card, set SEND LIGHTS TO to the Pioneer DJ XDJ-RR.

## Preset launching

Deck A: notes 0 to 3 ch6. Deck B: notes 0 to 3 ch7. Each block covers 1 row of 4 presets, so the PRESETS tab should show 4 columns or more. The pads follow the scrolling.

## Lights

The buttons and pads light while their function is on. The preset pads light when they hold a preset; these pads have one colour, so all three states look the same.

Keep Caps Lock off: while KEYBOARD SHIFT is active, MD-VJ stops keeping the lights in step.

## Good to know

The jog wheels are not mapped: they send movement, not a position. SHIFT and the master, headphone and microphone controls keep their own jobs. Left free, because they send control changes or their numbers are not known: BEAT ◀, BEAT ▶, ECHO, REVERB, FLANGER, BEAT FX ON/OFF, DUB ECHO, PITCH, NOISE, FILTER and a few more.

## All controls

(hold) means it works while pressed.

### Left mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left TEMPO | CC 0 ch1 | Deck A: preset speed | none |
| Left TRIM | CC 1 ch5 | Deck A: effect 2 mix | none |
| Left HI | CC 2 ch5 | Deck A: hue of the reds | none |
| Left MID | CC 3 ch5 | Deck A: hue of the greens | none |
| Left LOW | CC 4 ch5 | Deck A: hue of the blues | none |
| Left COLOR | CC 5 ch5 | Deck A: effect 1 mix | none |
| CH FADER (1) | CC 17 ch5 | Deck A: opacity | none |

### Right mixer, knobs and faders

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LEVEL/DEPTH | CC 91 ch5 | Deck B: effect 3 mix | none |
| Right TRIM | CC 6 ch5 | Deck B: effect 2 mix | none |
| Right TEMPO | CC 0 ch2 | Deck B: preset speed | none |
| Right HI | CC 7 ch5 | Deck B: hue of the reds | none |
| Right MID | CC 8 ch5 | Deck B: hue of the greens | none |
| Right LOW | CC 9 ch5 | Deck B: hue of the blues | none |
| Right COLOR | CC 10 ch5 | Deck B: effect 1 mix | none |
| CH FADER (2) | CC 18 ch5 | Deck B: opacity | none |

### Middle section

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| BACK | Note 50 ch1 | Previous page of presets | Note 50 ch1, velocity 127 |
| ROTARY SELECTOR, press | Note 51 ch1 | Next page of presets | Note 51 ch1, velocity 127 |
| ROTARY SELECTOR | CC 79 ch1 | Scroll the preset list | none |
| TAG TRACK | Note 48 ch1 | TAKE the waiting preset | Note 48 ch1, velocity 127 |
| CROSSFADER | CC 11 ch5 | Crossfader, deck A to deck B | none |

### Left buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left LOOP IN | Note 6 ch1 | Deck A: half speed on / off | Note 6 ch1, velocity 127 |
| Left LOOP OUT | Note 7 ch1 | Deck A: double speed on / off | Note 7 ch1, velocity 127 |
| Left RELOOP/EXIT | Note 8 ch1 | Deck A: speed follows the tempo on / off | Note 8 ch1, velocity 127 |
| Left CALL ◀ | Note 12 ch1 | Deck A: recall effect chain 3 | Note 12 ch1, velocity 127 |
| Left CALL ▶ | Note 11 ch1 | Deck A: recall effect chain 4 | Note 11 ch1, velocity 127 |
| Left QUANTIZE | Note 9 ch1 | Deck A: luma key on / off | Note 9 ch1, velocity 127 |
| Left TRACK SEARCH ◀◀ | Note 5 ch1 | Deck A: previous preset, by itself | Note 5 ch1, velocity 127 |
| Left TRACK SEARCH ▶▶ | Note 4 ch1 | Deck A: next preset, by itself | Note 4 ch1, velocity 127 |
| Left SEARCH ◀◀ | Note 3 ch1 | Deck A: effect 1 on / off | Note 3 ch1, velocity 127 |
| Left SEARCH ▶▶ | Note 2 ch1 | Deck A: effect 2 on / off | Note 2 ch1, velocity 127 |
| Left BEAT SYNC | Note 31 ch1 | Deck A: random preset | Note 31 ch1, velocity 127 |
| Left MASTER TEMPO | Note 17 ch1 | Deck A: link the speeds of both decks on / off | Note 17 ch1, velocity 127 |

### Left buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Left VINYL | Note 18 ch1 | Deck A: hard cuts, no blend between presets on / off | Note 18 ch1, velocity 127 |
| Left TEMPO RANGE | Note 16 ch1 | Deck A: preset speed back to default | none |
| Left LOAD 1 | Note 81 ch1 | Deck A: random colours | Note 81 ch1, velocity 127 |
| Left CUE | Note 1 ch1 | Deck A: previous preset | Note 1 ch1, velocity 127 |
| Left PLAY/PAUSE | Note 0 ch1 | Deck A: next preset | Note 0 ch1, velocity 127 |

### Right buttons, part 1

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right LOOP IN | Note 6 ch2 | Deck B: half speed on / off | Note 6 ch2, velocity 127 |
| Right LOOP OUT | Note 7 ch2 | Deck B: double speed on / off | Note 7 ch2, velocity 127 |
| Right RELOOP/EXIT | Note 8 ch2 | Deck B: speed follows the tempo on / off | Note 8 ch2, velocity 127 |
| Right CALL ◀ | Note 12 ch2 | Deck B: recall effect chain 3 | Note 12 ch2, velocity 127 |
| Right CALL ▶ | Note 11 ch2 | Deck B: recall effect chain 4 | Note 11 ch2, velocity 127 |
| Right TRACK SEARCH ◀◀ | Note 5 ch2 | Deck B: previous preset, by itself | Note 5 ch2, velocity 127 |
| Right TRACK SEARCH ▶▶ | Note 4 ch2 | Deck B: next preset, by itself | Note 4 ch2, velocity 127 |
| Right SEARCH ◀◀ | Note 3 ch2 | Deck B: effect 1 on / off | Note 3 ch2, velocity 127 |
| Right SEARCH ▶▶ | Note 2 ch2 | Deck B: effect 2 on / off | Note 2 ch2, velocity 127 |
| Right BEAT SYNC | Note 31 ch2 | Deck B: random preset | Note 31 ch2, velocity 127 |
| Right MASTER TEMPO | Note 17 ch2 | Deck B: link the speeds of both decks on / off | Note 17 ch2, velocity 127 |
| Right VINYL | Note 18 ch2 | Deck B: hard cuts, no blend between presets on / off | Note 18 ch2, velocity 127 |

### Right buttons, part 2

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Right TEMPO RANGE | Note 16 ch2 | Deck B: preset speed back to default | none |
| Right LOAD 2 | Note 81 ch2 | Deck B: random colours | Note 81 ch2, velocity 127 |
| Right CUE | Note 1 ch2 | Deck B: previous preset | Note 1 ch2, velocity 127 |
| Right PLAY/PAUSE | Note 0 ch2 | Deck B: next preset | Note 0 ch2, velocity 127 |

### Left Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Left PAD 5 | Note 64 ch6 | Deck A: effect 3 on / off | Note 64 ch6, velocity 127 |
| Hot cue: Left PAD 6 | Note 65 ch6 | Deck A: effect 4 on / off | Note 65 ch6, velocity 127 |
| Hot cue: Left PAD 7 | Note 66 ch6 | Deck A: tile FX on / off | Note 66 ch6, velocity 127 |
| Hot cue: Left PAD 8 | Note 67 ch6 | Deck A: mirror horizontal on / off | Note 67 ch6, velocity 127 |

### Right Hot cue pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue: Right PAD 5 | Note 64 ch7 | Deck B: effect 3 on / off | Note 64 ch7, velocity 127 |
| Hot cue: Right PAD 6 | Note 65 ch7 | Deck B: effect 4 on / off | Note 65 ch7, velocity 127 |
| Hot cue: Right PAD 7 | Note 66 ch7 | Deck B: tile FX on / off | Note 66 ch7, velocity 127 |
| Hot cue: Right PAD 8 | Note 67 ch7 | Deck B: mirror horizontal on / off | Note 67 ch7, velocity 127 |

### Left Pad FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX: Left PAD 1 | Note 32 ch6 | Strobe (hold) | Note 32 ch6, velocity 127 |
| Pad FX: Left PAD 2 | Note 33 ch6 | One flash | Note 33 ch6, velocity 127 |
| Pad FX: Left PAD 3 | Note 34 ch6 | Blackout (hold) | Note 34 ch6, velocity 127 |
| Pad FX: Left PAD 4 | Note 35 ch6 | One blackout | Note 35 ch6, velocity 127 |
| Pad FX: Left PAD 5 | Note 96 ch6 | Invert the picture (hold) | Note 96 ch6, velocity 127 |
| Pad FX: Left PAD 6 | Note 97 ch6 | Tap the tempo | Note 97 ch6, velocity 127 |
| Pad FX: Left PAD 7 | Note 98 ch6 | Random colours on both decks | Note 98 ch6, velocity 127 |
| Pad FX: Left PAD 8 | Note 99 ch6 | Auto-cut on / off | Note 99 ch6, velocity 127 |

### Right Pad FX pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX: Right PAD 1 | Note 32 ch7 | Cut to the other deck | Note 32 ch7, velocity 127 |
| Pad FX: Right PAD 2 | Note 33 ch7 | Fade to the other deck | Note 33 ch7, velocity 127 |
| Pad FX: Right PAD 3 | Note 34 ch7 | Crossfader to the middle | Note 34 ch7, velocity 127 |
| Pad FX: Right PAD 4 | Note 35 ch7 | Deck B: luma key on / off | Note 35 ch7, velocity 127 |
| Pad FX: Right PAD 5 | Note 96 ch7 | Previous blend mode | Note 96 ch7, velocity 127 |
| Pad FX: Right PAD 6 | Note 97 ch7 | Next blend mode | Note 97 ch7, velocity 127 |
| Pad FX: Right PAD 7 | Note 98 ch7 | Auto-cut half as often | Note 98 ch7, velocity 127 |
| Pad FX: Right PAD 8 | Note 99 ch7 | Auto-cut twice as often | Note 99 ch7, velocity 127 |

### Left Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Left PAD 1 | Note 48 ch6 | Deck A: play the frames backwards (hold) | Note 48 ch6, velocity 127 |
| Beat jump: Left PAD 2 | Note 49 ch6 | Deck A: mirror vertical on / off | Note 49 ch6, velocity 127 |
| Beat jump: Left PAD 3 | Note 50 ch6 | Deck A: flip horizontal on / off | Note 50 ch6, velocity 127 |
| Beat jump: Left PAD 4 | Note 51 ch6 | Deck A: flip vertical on / off | Note 51 ch6, velocity 127 |
| Beat jump: Left PAD 5 | Note 112 ch6 | Deck A: play the animation backwards (hold) | Note 112 ch6, velocity 127 |
| Beat jump: Left PAD 6 | Note 113 ch6 | Deck A: 3D FX on / off | Note 113 ch6, velocity 127 |
| Beat jump: Left PAD 7 | Note 114 ch6 | Deck A: jump to a random frame | Note 114 ch6, velocity 127 |
| Beat jump: Left PAD 8 | Note 115 ch6 | Deck A: edge detect on / off | Note 115 ch6, velocity 127 |

### Right Beat jump pads

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Beat jump: Right PAD 1 | Note 48 ch7 | Deck B: play the frames backwards (hold) | Note 48 ch7, velocity 127 |
| Beat jump: Right PAD 2 | Note 49 ch7 | Deck B: mirror vertical on / off | Note 49 ch7, velocity 127 |
| Beat jump: Right PAD 3 | Note 50 ch7 | Deck B: flip horizontal on / off | Note 50 ch7, velocity 127 |
| Beat jump: Right PAD 4 | Note 51 ch7 | Deck B: flip vertical on / off | Note 51 ch7, velocity 127 |
| Beat jump: Right PAD 5 | Note 112 ch7 | Deck B: play the animation backwards (hold) | Note 112 ch7, velocity 127 |
| Beat jump: Right PAD 6 | Note 113 ch7 | Deck B: 3D FX on / off | Note 113 ch7, velocity 127 |
| Beat jump: Right PAD 7 | Note 114 ch7 | Deck B: jump to a random frame | Note 114 ch7, velocity 127 |
| Beat jump: Right PAD 8 | Note 115 ch7 | Deck B: edge detect on / off | Note 115 ch7, velocity 127 |

### Left Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Left PAD 1 | Note 8 ch6 | Deck A: recall effect chain 1 | Note 8 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 2 | Note 9 ch6 | Deck A: recall effect chain 2 | Note 9 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 3 | Note 10 ch6 | Deck A: random presets, by itself | Note 10 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 4 | Note 11 ch6 | Deck A: all effects off | Note 11 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 5 | Note 72 ch6 | Deck A: recall effect chain 5 | Note 72 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 6 | Note 73 ch6 | Deck A: recall effect chain 6 | Note 73 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 7 | Note 74 ch6 | Deck A: recall effect chain 7 | Note 74 ch6, velocity 127 |
| Hot cue pads + SHIFT: Left PAD 8 | Note 75 ch6 | Deck A: recall effect chain 8 | Note 75 ch6, velocity 127 |

### Right Hot cue with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Hot cue pads + SHIFT: Right PAD 1 | Note 8 ch7 | Deck B: recall effect chain 1 | Note 8 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 2 | Note 9 ch7 | Deck B: recall effect chain 2 | Note 9 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 3 | Note 10 ch7 | Deck B: random presets, by itself | Note 10 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 4 | Note 11 ch7 | Deck B: all effects off | Note 11 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 5 | Note 72 ch7 | Deck B: recall effect chain 5 | Note 72 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 6 | Note 73 ch7 | Deck B: recall effect chain 6 | Note 73 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 7 | Note 74 ch7 | Deck B: recall effect chain 7 | Note 74 ch7, velocity 127 |
| Hot cue pads + SHIFT: Right PAD 8 | Note 75 ch7 | Deck B: recall effect chain 8 | Note 75 ch7, velocity 127 |

### Left Pad FX with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX pads + SHIFT: Left PAD 1 | Note 40 ch6 | Recall snapshot 1 | Note 40 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 2 | Note 41 ch6 | Recall snapshot 2 | Note 41 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 3 | Note 42 ch6 | Recall snapshot 3 | Note 42 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 4 | Note 43 ch6 | Recall snapshot 4 | Note 43 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 5 | Note 104 ch6 | Recall snapshot 5 | Note 104 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 6 | Note 105 ch6 | Recall snapshot 6 | Note 105 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 7 | Note 106 ch6 | Recall snapshot 7 | Note 106 ch6, velocity 127 |
| Pad FX pads + SHIFT: Left PAD 8 | Note 107 ch6 | Recall snapshot 8 | Note 107 ch6, velocity 127 |

### Right Pad FX with SHIFT

| Control | MIDI | What it does | Echo |
| --- | --- | --- | --- |
| Pad FX pads + SHIFT: Right PAD 1 | Note 40 ch7 | Auto-cut mode: cut | Note 40 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 2 | Note 41 ch7 | Auto-cut mode: fade | Note 41 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 3 | Note 42 ch7 | Auto-cut mode: alternate | Note 42 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 4 | Note 43 ch7 | Audio triggers the transition on / off | Note 43 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 5 | Note 104 ch7 | Autopilot on / off | Note 104 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 6 | Note 105 ch7 | TRIGGER: presets wait for TAKE on / off | Note 105 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 7 | Note 106 ch7 | Tempo back to automatic | Note 106 ch7, velocity 127 |
| Pad FX pads + SHIFT: Right PAD 8 | Note 107 ch7 | Go to the other deck (hold) | Note 107 ch7, velocity 127 |

## Changes

- 1.0 (1 January 2027): first version.

Numbers and positions: openDJ's device file, written from rekordbox's own mapping; github.com/openwave-studio/opendj (GPL-2.0-or-later).
