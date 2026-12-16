// Checkerboard colour stimuli for the oddity core (https://github.com/ahwillia/oddity).
//
// Each image is a checkerboard. Half of its checks are grey, the same grey as the screen background, in every
// image. The other half all have one colour, taken from a plane of constant lightness in CIELAB:
//     a* = RADIUS * x,   b* = RADIUS * y,   with x, y in [-1, 1].
// The condition sets the lightness of that plane: darker than the background, equal to it, or lighter. The
// background and the a*, b* range are the same in every condition, so a point (x, y) is the same chromaticity
// in all three and only its luminance contrast with the background differs.
//
// NOT calibrated: colours are converted to sRGB and shown on whatever display the browser has, so L*, a*, b* are
// nominal, and "equal luminance" means equal L*, not equal luminance for the individual observer.
window.STIMULUS = (() => {
  const SIZE = 128, CHECKS = 8;                           // 8 x 8 checks of 16 image pixels
  const BACKGROUND_L = 60;
  const PLANE_L = { lower: 45, equal: 60, higher: 75 };   // lightness of the coloured checks
  const RADIUS = 18;                                      // a*, b* range (+-): inside the sRGB gamut at all three
  const M = [[3.2404542, -1.5371385, -0.4985314], [-0.9692660, 1.8760108, 0.0415560], [0.0556434, -0.2040259, 1.0572252]];
  const WHITE = [0.95047, 1.0, 1.08883];                  // D65
  const finv = t => (t > 6 / 29 ? t ** 3 : 3 * (6 / 29) ** 2 * (t - 4 / 29));
  // CIELAB -> linear sRGB (fraction of display white per channel)
  function labToLinear(L, a, b) {
    const fy = (L + 16) / 116, xyz = [WHITE[0] * finv(fy + a / 500), WHITE[1] * finv(fy), WHITE[2] * finv(fy - b / 200)];
    return M.map(row => row[0] * xyz[0] + row[1] * xyz[1] + row[2] * xyz[2]);
  }
  const GREY = labToLinear(BACKGROUND_L, 0, 0);
  const lab = (xy, opt) => ({ L: PLANE_L[opt.luminance], a: RADIUS * xy[0], b: RADIUS * xy[1] });
  const round = v => Math.round(v * 1e6) / 1e6;

  return {
    name: "checker-colors",
    version: "checker-colors-1",
    title: "Checkerboard colour odd-one-out",
    size: SIZE,
    axes: ["a*", "b*"],
    config: { gamma: "srgb", aperture: "square", interleaved: { alpha: 0.25 } },
    background: () => GREY,                               // the screen, and the grey checks
    options: [
      { id: "luminance", label: "Coloured checks", value: "equal",
        choices: [["lower", `darker than the background (L* ${PLANE_L.lower})`],
                  ["equal", `same lightness as the background (L* ${PLANE_L.equal})`],
                  ["higher", `lighter than the background (L* ${PLANE_L.higher})`]] },
    ],
    condition: opt => `checks L*=${PLANE_L[opt.luminance]} | background L*=${BACKGROUND_L} | radius=${RADIUS}`,
    instructions: () => "On each trial you will see three checkerboards. Their grey checks are all the same. "
      + "The other checks have the same colour in two of the boards and a different colour in the third.",
    // The top-left check is coloured; checks alternate from there.
    image(xy, k, context, opt) {
      const c = lab(xy, opt), col = labToLinear(c.L, c.a, c.b), rgb = new Float64Array(3 * SIZE * SIZE), w = SIZE / CHECKS;
      for (let i = 0; i < SIZE; i++) for (let j = 0; j < SIZE; j++) {
        const src = (Math.floor(i / w) + Math.floor(j / w)) % 2 === 0 ? col : GREY, p = 3 * (i * SIZE + j);
        rgb[p] = src[0]; rgb[p + 1] = src[1]; rgb[p + 2] = src[2];
      }
      return { rgb, log: { rgb: col.map(round) } };
    },
    describe: (xy, opt) => lab(xy, opt),
    info: opt => ({ space: "CIELAB (D65) -> sRGB, uncalibrated", checks: CHECKS, check_px: SIZE / CHECKS,
                    plane_L: PLANE_L[opt.luminance], background_L: BACKGROUND_L, radius: RADIUS,
                    background_rgb: GREY.map(round) }),
    // What the images of each condition should be (index.html?check=1 lists them). The session will not start
    // if this browser makes different images. Update these, and `version`, when the stimuli change.
    fingerprints: {
      "checks L*=45 | background L*=60 | radius=18": "ffe59281ce5c0e31",
      "checks L*=60 | background L*=60 | radius=18": "44ba928191050e31",
      "checks L*=75 | background L*=60 | radius=18": "05985281304d0e31",
    },
  };
})();
