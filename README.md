# checker-colors

A three-image odd-one-out colour discrimination task with checkerboard stimuli. It asks how colour
discrimination ellipses (MacAdam ellipses) depend on the luminance contrast between the colours and their
background.

The task itself is the [oddity](https://github.com/ahwillia/oddity) core, loaded at a fixed version (`v0.1.1`).
This repository holds only the stimuli (`stimulus.js`) and the page that starts the task (`index.html`).

## The stimuli

Each image is an 8 × 8 checkerboard.

- **Grey checks:** half the checks are grey, the same grey as the screen background (CIELAB L\* 60), in every
  image.
- **Coloured checks:** the other half all have one colour, from a plane of constant lightness in CIELAB:
  a\* = 18·x, b\* = 18·y, with x and y between −1 and 1.
- **Condition:** the lightness of that plane, chosen on the start screen.

| condition | coloured checks | background |
|---|---|---|
| `lower` | L\* 45 (darker) | L\* 60 |
| `equal` | L\* 60 (same lightness) | L\* 60 |
| `higher` | L\* 75 (lighter) | L\* 60 |

The background and the a\*, b\* range are the same in all three conditions, so a point (x, y) is the same
chromaticity in each, and only its luminance contrast with the background differs. The range of ±18 is the
largest that stays inside the sRGB gamut at all three lightnesses.

In the `equal` condition the board disappears at the centre of the plane (a\* = b\* = 0), where the coloured
checks are the background grey.

**Not calibrated.** Colours are converted to sRGB and shown on whatever display the browser has. L\*, a\* and b\*
are nominal, and "equal luminance" means equal L\*, not equal luminance for the individual observer. A real
measurement needs the display's measured primaries and gamma in `stimulus.js`.

## Running a session

Open `index.html` in Chrome (an internet connection is needed to fetch the core). Choose the condition, enter a
subject ID and press Start. Answer with the up, left or right arrow key, or by clicking. Download the data at
the end.

The condition can also be set in the address, for example `index.html?luminance=higher&lock=1`.

## Changing the stimuli

After any change to the images, update `version` in `stimulus.js`, open `index.html?check=1`, and paste the
fingerprints it lists into `fingerprints`. The task refuses to start if the images don't match them.

## Data

One JSONL file per session, in the format described in the
[oddity README](https://github.com/ahwillia/oddity#data-format). `ref_xy` and `probe_xy` are the box coordinates
(x, y); `stimulus_ref` and `stimulus_probe` give L\*, a\* and b\*. Pool sessions only when the stimulus version,
`condition` and fingerprint agree.
