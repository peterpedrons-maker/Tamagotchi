// Wrist targets [out, up, forward] in Íris-sized metres; the engine scales them to each body.
export const POSES = {
  stand: null,
  notes: { L: { at: [.120, 1.00, .268], hand: [-.80, .12, .52], palm: [-.05, .93, -.36], curl: .30, thumb: .5, lift: 1 }, R: { at: [.085, 1.07, .27], hand: [-.62, -.20, .76], palm: [-.32, -.94, -.10], curl: .95, thumb: 1.1, lift: 1 } },
  glass: { R: { at: [.20, 1.10, .28], hand: [-.35, .02, .92], palm: [-.92, .06, -.35], curl: .72, thumb: .6, lift: 1.5 }, L: { at: [.215, .885, .085], hand: [-.2, -.8, .45], palm: [-.9, .1, -.3], curl: .55 } },
  hands: { L: { at: [.055, .955, .245], hand: [-.85, -.45, .25], palm: [.0, -.3, -.95], curl: .45, lift: 1 }, R: { at: [.050, .985, .265], hand: [-.85, -.45, .15], palm: [.0, -.3, -.95], curl: .45, lift: 1 } },
  clasp: { L: { at: [.070, 1.00, .235], hand: [-.92, -.20, .25], palm: [0, .55, -.75], curl: .50, lift: 1 }, R: { at: [.062, 1.035, .250], hand: [-.92, -.25, .2], palm: [0, -.45, -.85], curl: .55, lift: 1 } },
  toast: { R: { at: [.24, 1.36, .30], hand: [-.20, .14, .96], palm: [-.96, .05, -.20], curl: .72, thumb: .6 }, L: { at: [.10, 1.00, .22], hand: [-.92, -.1, .3], palm: [0, .2, -.95], curl: .4 } },
  sleep: { seat: { y: .60, z: -.10, lean: -.30, feet: [.13, .50], curl: .10, head: [.62, .10, .30] }, L: { at: [.10, .62, .20], hand: [-.8, -.35, .45], palm: [-.1, -.85, -.35], curl: .35, lift: 3 }, R: { at: [.30, .60, .14], hand: [.05, -.35, .9], palm: [-.1, -.95, -.2], curl: .30 } },
};
// sitting up in bed, legs out in front under the covers, hands on the blanket
POSES.leito = { seat: { y: .665, z: -.36, lean: -.24, feet: [.10, .50, .56, -.9], curl: .10, head: [.16, 0, 0] }, L: { at: [.10, .82, .02], hand: [-.8, -.25, .55], palm: [-.1, -.95, -.2], curl: .35, lift: 2 }, R: { at: [.16, .82, .06], hand: [-.45, -.2, .85], palm: [-.1, -.97, -.1], curl: .32, lift: 2 } };
POSES.awake = { ...POSES.sleep, seat: { ...POSES.sleep.seat, lean: -.20, head: [.12, .0, 0] } };
// on the train: at a table, behind a newspaper, over a piece of knitting, with something small in the arms
const TABLE = { lap: true, y: .60, z: -.06, lean: .02, feet: [.10, .33], curl: .06 };
POSES.mesa = { seat: TABLE, L: { at: [.12, .815, .30], hand: [-.72, -.06, .69], palm: [-.05, -.99, -.05], curl: .30, lift: 2 }, R: { at: [.15, .815, .32], hand: [-.50, -.06, .86], palm: [-.05, -.99, -.05], curl: .34, lift: 2 } };
POSES.xicara = { seat: { ...TABLE, lean: .05 }, L: POSES.mesa.L, R: { ...POSES.glass.R, at: [.115, .965, .300], lift: 1.5 } };
POSES.jornal = { seat: { ...TABLE, lean: -.05, head: [.16, 0, 0] }, L: { at: [.300, .975, .270], hand: [-.30, .55, .78], palm: [-.90, .10, -.42], curl: .95, thumb: .9, lift: 1.5 }, R: { at: [.300, .975, .270], hand: [-.30, .55, .78], palm: [-.90, .10, -.42], curl: .95, thumb: .9, lift: 1.5 } };
POSES.trico = { seat: { ...TABLE, lean: -.04, head: [.30, 0, 0] }, L: { at: [.075, .905, .255], hand: [-.70, .02, .71], palm: [-.35, -.80, -.45], curl: .85, thumb: .8, lift: 1.5 }, R: { at: [.085, .915, .250], hand: [-.70, .02, .71], palm: [-.35, -.80, -.45], curl: .85, thumb: .8, lift: 1.5 } };
POSES.cochilo = { seat: { ...TABLE, lean: -.12, curl: .10, head: [.55, .06, .30] }, L: { at: [.055, .800, .20], hand: [-.90, -.25, .35], palm: [-.05, -.80, -.55], curl: .45, lift: 2 }, R: { at: [.050, .835, .215], hand: [-.90, -.25, .30], palm: [-.05, -.80, -.55], curl: .45, lift: 2 } };
POSES.colo = { busy: 'LR', L: { at: [-.030, 1.005, .275], hand: [-.95, .10, .22], palm: [.05, .93, -.36], curl: .45, thumb: .3, pole: [.72, -.62, .05] }, R: { at: [.115, 1.075, .345], hand: [-.90, .30, -.10], palm: [-.10, .10, -.98], curl: .35, thumb: .3, pole: [.80, -.58, .05] } };
// one side of the coat: the left hand takes the front edge and carries it round, the right hand goes to an inside pocket
POSES.hang = { at: [.215, .84, .07], hand: [.05, -1, .15], palm: [-.9, 0, -.2], curl: .4, thumb: .2 };
POSES.edge = { at: [.085, 1.02, .205], hand: [-.92, .22, .10], palm: [-.10, .05, -1], curl: .92, thumb: .8 }; // `at` is the edge itself; the wrist rides outside the cloth
POSES.hip = { at: [.235, .985, .045], hand: [-.42, -.48, .77], palm: [-.88, .12, -.42], curl: .42, thumb: .2, pole: [.96, .02, -.28] };
POSES.lamp = { R: { at: [.17, 1.10, .29], hand: [-.64, -.54, .53], palm: [-.69, .72, 0], curl: 1.0, thumb: .95, lift: 1.6 }, L: { at: [.225, .90, .065], hand: [-.15, -.85, .4], palm: [-.9, .1, -.3], curl: .45 } };
// putting a find away: held up to look at, slipped inside the coat, and a pat on the cloth outside
POSES.show = { at: [.055, 1.165, .275], hand: [-.55, .52, .55], palm: [-.45, .45, -.78], curl: .52, thumb: .7, pole: [.70, -.62, -.36] };
POSES.tuck = { at: [-.070, 1.105, .268], hand: [-.88, -.02, -.40], palm: [-.30, .20, -.93], curl: .30, thumb: .4, pole: [.66, -.60, -.10] };
POSES.pat = { at: [-.045, 1.120, .292], hand: [-.90, .18, -.34], palm: [-.30, .05, -.95], curl: .16, thumb: .2, pole: [.70, -.58, -.10] };
// the receiver at her ear
POSES.phone = { busy: 'R', R: { at: [.150, 1.335, .115], hand: [-.32, .93, -.16], palm: [-.86, -.10, -.45], curl: .95, thumb: .75, pole: [.62, -.74, .22] } };
// holding the umbrella over the right shoulder
POSES.umbrella = { R: { at: [.165, 1.165, .235], hand: [-.42, .22, .85], palm: [-.9, .12, -.35], curl: .98, thumb: .9, lift: 1.5 }, L: { at: [.225, .90, .065], hand: [-.15, -.85, .4], palm: [-.9, .1, -.3], curl: .45 } };
// hands that speak. `beat`: how far they jump on a stressed word, `shoulders`: how much the shoulders join in
POSES.say = {
  tell: { at: [.175, 1.075, .285], hand: [-.28, .30, .90], palm: [-.42, .82, -.30], curl: .32, thumb: .15, pole: [.62, -.62, -.42], beat: .035 },
  low: { at: [.215, .985, .245], hand: [.10, -.05, .98], palm: [-.35, .90, .10], curl: .36, thumb: .2, pole: [.50, -.50, -.70], beat: .025 },
  point: { at: [.150, 1.120, .290], hand: [-.22, .62, .74], palm: [-.92, .05, -.32], curl: [.10, 1.05, 1.1, 1.1], thumb: .9, pole: [.62, -.70, -.30], beat: .045 },
  heart: { at: [.075, 1.125, .275], hand: [-.90, .34, -.26], palm: [-.28, 0, -.96], curl: .22, thumb: .2, pole: [.74, -.60, -.10], beat: .012 },
  shrug: { both: true, at: [.265, 1.030, .235], hand: [.52, .22, .80], palm: [.05, .97, -.20], curl: .22, thumb: .1, pole: [.40, -.62, -.62], beat: .03, shoulders: 1 },
  wring: { both: true, over: .030, rub: .010, at: [.056, .975, .262], hand: [-.88, -.32, .22], palm: [0, -.20, -.97], curl: .52, thumb: .4, pole: [.80, -.50, -.30], beat: .008 },
  fist: { at: [.165, 1.090, .300], hand: [-.18, .42, .88], palm: [-.90, .20, -.30], curl: 1.05, thumb: 1., pole: [.62, -.66, -.36], beat: .060 },
};
