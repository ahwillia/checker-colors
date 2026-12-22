# checker-colors

A three-image odd-one-out colour discrimination task with checkerboard stimuli. It asks how colour
discrimination ellipses (MacAdam ellipses) depend on the luminance contrast between the colours and their
background.

The task itself is the [oddity](https://github.com/ahwillia/oddity) core, loaded at a fixed version (`v0.6.3`).
This repository holds only the stimuli (`stimulus.js`) and the page that starts the task (`index.html`).

## The stimuli

Each image is an 8 × 8 checkerboard.

- **Coloured checks:** half the checks all have one colour, from a plane of constant lightness in CIELAB
  (L\* 60): a\* = 18·x, b\* = 18·y, with x and y between −1 and 1.
- **Grey checks:** the other half are grey, the same grey as the screen background, in every image.
- **Condition:** the lightness of the background (and so of the grey checks), chosen on the start screen.

| condition | background and grey checks | coloured checks |
|---|---|---|
| `darker` | L\* 45 | L\* 60 |
| `equal` | L\* 60 | L\* 60 |
| `lighter` | L\* 75 | L\* 60 |

The coloured checks are the same in all three conditions: a point (x, y) is the same colour in each, and only
its luminance contrast with the surround differs. (In version 1 of the stimuli it was the other way round: the
background stayed at L\* 60 and the coloured checks were at L\* 45, 60 or 75. Version 1 data should not be
pooled with version 2, except that the `equal` condition is the same images in both.)

In the `equal` condition the board disappears at the centre of the plane (a\* = b\* = 0), where the coloured
checks are the background grey.

**Not calibrated.** Colours are converted to sRGB and shown on whatever display the browser has. L\*, a\* and b\*
are nominal, and "equal luminance" means equal L\*, not equal luminance for the individual observer. A real
measurement needs the display's measured primaries and gamma in `stimulus.js`.

## Running a session

Open `index.html` in Chrome (an internet connection is needed to fetch the core). Choose the condition, enter a
subject ID and press Start. Answer with the up, left or right arrow key, or by clicking. Download the data at
the end.

The condition can also be set in the address, for example `index.html?background=lighter&lock=1`.

**If an image looks wrong:** add `debug=1` to the address. The images then stay up until you answer, with no pause
between trials, and pressing **C** before answering saves a PNG of what the three canvases hold and says whether
it is what the code computed. Debug sessions are not data.

## Changing the stimuli

After any change to the images, update `version` in `stimulus.js`, open `index.html?check=1`, and paste the
fingerprints it lists into `fingerprints`. The task refuses to start if the images don't match them.

## Data

One JSONL file per session, in the format described in the
[oddity README](https://github.com/ahwillia/oddity#data-format). `ref_xy` and `probe_xy` are the box coordinates
(x, y); `stimulus_ref` and `stimulus_probe` give L\*, a\* and b\*. Pool sessions only when the stimulus version,
`condition` and fingerprint agree.
