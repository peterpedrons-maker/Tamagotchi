// Wrist targets [out, up, forward] in Íris-sized metres; the engine scales them to each body.
export const POSES = {
  stand: null,
  notes: { L: { at: [.075, 1.02, .27], hand: [-.75, .25, .55], palm: [.05, .9, -.45], curl: .30, thumb: .5, lift: 1 }, R: { at: [.085, 1.07, .27], hand: [-.70, -.15, .6], palm: [-.35, -.9, .1], curl: .95, thumb: 1.1, lift: 1.4 } },
  glass: { R: { at: [.20, 1.10, .28], hand: [-.35, .25, .85], palm: [-.9, .1, -.2], curl: .72, thumb: .6, lift: 1.5 }, L: { at: [.215, .885, .085], hand: [-.2, -.8, .45], palm: [-.9, .1, -.3], curl: .55 } },
  hands: { L: { at: [.055, .955, .245], hand: [-.85, -.45, .25], palm: [.0, -.3, -.95], curl: .45, lift: 1 }, R: { at: [.050, .985, .265], hand: [-.85, -.45, .15], palm: [.0, -.3, -.95], curl: .45, lift: 1 } },
  clasp: { L: { at: [.070, 1.00, .235], hand: [-.92, -.20, .25], palm: [0, .55, -.75], curl: .50, lift: 1 }, R: { at: [.062, 1.035, .250], hand: [-.92, -.25, .2], palm: [0, -.45, -.85], curl: .55, lift: 1 } },
  toast: { R: { at: [.24, 1.36, .30], hand: [-.15, .55, .8], palm: [-.95, .1, -.1], curl: .72, thumb: .6 }, L: { at: [.10, 1.00, .22], hand: [-.92, -.1, .3], palm: [0, .2, -.95], curl: .4 } },
  sleep: { seat: { y: .60, z: -.10, lean: -.30, feet: [.13, .50], curl: .10, head: [.62, .10, .30] }, L: { at: [.10, .62, .20], hand: [-.8, -.35, .45], palm: [-.1, -.85, -.35], curl: .35, lift: 3 }, R: { at: [.30, .60, .14], hand: [.05, -.35, .9], palm: [-.1, -.95, -.2], curl: .30 } },
};
POSES.awake = { ...POSES.sleep, seat: { ...POSES.sleep.seat, lean: -.20, head: [.12, .0, 0] } };
// one side of the coat: the left hand takes the front edge and carries it round, the right hand goes to an inside pocket
POSES.hang = { at: [.215, .84, .07], hand: [.05, -1, .15], palm: [-.9, 0, -.2], curl: .4, thumb: .2 };
POSES.edge = { at: [.085, 1.02, .205], hand: [-.72, .62, .25], palm: [-.1, .1, -1], curl: .70, thumb: .7 };
POSES.wide = { at: [.36, 1.02, .10], hand: [.05, .92, .38], palm: [-.85, .15, -.45], curl: .72, thumb: .7 };
POSES.hip = { at: [.235, .985, .045], hand: [-.42, -.48, .77], palm: [-.88, .12, -.42], curl: .42, thumb: .2, pole: [.96, .02, -.28] };
