// How each material of the sets is painted. Every family below becomes a small drawing program of its own and a room only builds those it uses.
// They were one single program once: Windows took minutes to translate it, with the graphics card (and with it the whole computer) held up meanwhile.
import { OUT } from './ink.js';

/** Material numbers, as the baked sets write them. */
export const MATS = ['plaster', 'paper', 'wood', 'darkwood', 'parquet', 'checker', 'stone', 'tile', 'rug', 'leather', 'velvet', 'cloth', 'metal', 'gold', 'iron', 'glass', 'book', 'tex', 'leaf', 'petal', 'soil', 'china', 'night', 'lamp', 'flame', 'water', 'lace', 'rubber', 'cat', 'eye', 'brick', 'roof', 'grass', 'cake', 'bottle', 'mirror', 'copper', 'ivory', 'ink', 'cobble', 'gem', 'runner', 'floral', 'balloon', 'damask', 'gilt', 'boiserie', 'planks', 'terracotta', 'azulejo', 'dye', 'straw', 'beam', 'ivy', 'bush', 'bloom', 'frost'];
const IDS = MATS.map((m, i) => `#define E_${m.toUpperCase()} ${i}`).join('\n');

const LAMP = /* glsl */`glow = .80 * vTone + .22 * max(dot(n, V), 0.); ramp = 1.; if (outside > .5) { vec2 c = q; if (vP.z < -20.) glow = .80 + .16 * fbm(vP.xy * 1.4); else glow *= .82 + .22 * vn(c * 2.); } glow *= mix(.07, 1., power); if (outside > 1.5) glow *= 1. - .45 * day;`; // in the square, the paper lanterns hang above the ordinary ones

/** alb: how light it is; ramp: its palette; spec: shine; glow: its own light; w0: undoes a tone used for something else. */
const HOW = {
  plaster: /* glsl */`alb = .74 - .10 * fbm(q * 2.4); if (outside < .5) alb -= .05 * vn(q * 30.) * near; else alb = .86 - .20 * fbm(q * vec2(1.2, .5)) - .06 * vn(q * 14.);`,
  paper: /* glsl */`vec2 c = q * vec2(3.2, 2.2); float st = mod(floor(q.x * 6.4), 2.); c.y += .5 * mod(floor(c.x), 2.); vec2 f = fract(c) - .5; float a = atan(f.y, f.x), r = length(f * vec2(1., 1.45)); float mot = max(smoothstep(.02, -.02, r - .20 - .07 * cos(a * 6.)) - smoothstep(.02, -.02, r - .10 - .04 * cos(a * 6. + 3.14)), smoothstep(.02, -.01, length(f - vec2(.0, .36)) - .035)); alb = .37 + .07 * st; ramp = 4.; float sl = sm(abs(fract(q.x * 6.4) - .5) - .47, .01); alb -= .05 * (1. - sl); if (mot > .5) { ramp = 5.; alb = .70; }`,
  floral: /* glsl */`vec2 c = q * 2.6; c.x += .5 * mod(floor(c.y), 2.); vec2 id = floor(c), f = fract(c) - .5; f += .10 * (vec2(hash(id), hash(id + 9.)) - .5); float a = atan(f.y, f.x), r = length(f); float pet = smoothstep(.02, -.02, r - .15 - .045 * abs(cos(a * 2.5))), ctr = disc(f, .045); float leaf = smoothstep(.02, -.02, length(vec2(f.x * 1.0 + f.y * .5, f.y + .24) * vec2(1., 2.6)) - .11); float st = mod(floor(q.x * 5.2), 2.); alb = .74 + .08 * st; ramp = 6.; float l2 = sm(length(vec2(f.x - f.y * .5 - .06, f.y - .20) * vec2(1., 2.6)) - .10, .01), bud = sm(length(f - vec2(.24, -.20)) - .04, .008); if (max(leaf, l2) > .5) { ramp = 4.; alb = .50; } if (bud > .5) { ramp = 3.; alb = .62; } if (pet > .5) { ramp = 3.; alb = .74 - .26 * sm(r - .085 - .02 * abs(cos(a * 2.5 + .8)), .008); } if (ctr > .5) { ramp = 5.; alb = .8; }`,
  wood: /* glsl */`vec2 g = an.y > .7 ? (vP.xz) : q; float along = an.y > .7 ? g.x : (hash(vec2(vId, 3.)) > .5 ? g.y : g.x), ac = an.y > .7 ? g.y : (along == g.y ? g.x : g.y); float gr = vn(vec2(ac * 60., along * 2.5 + vId)) * .5 + vn(vec2(ac * 190., along * 5.)) * .3 + .3 * sin(ac * 70. + vn(vec2(along * 3., ac * 5. + vId)) * 8.) ; alb = (m == E_WOOD ? .40 : .235) * (1. + (gr - .4) * .55 * mix(.3, 1., near)); spec = (m == E_WOOD ? .10 : .20) * pow(nh, 22.) + .10 * fr;`,
  parquet: /* glsl */`vec2 c = mat2(.7071, -.7071, .7071, .7071) * vP.xz * 5.6; float k = floor(c.x) + floor(c.y); vec2 f; float bid; float md = mod(floor(c.x) - floor(c.y), 4.); // herringbone
vec2 i = floor(c); float t = mod(i.x + i.y * 1., 4.); bool hz = mod(i.x - i.y, 4.) < 2.; vec2 o = hz ? vec2(mod(i.x - i.y, 4.), 0.) : vec2(0., 3. - mod(i.x - i.y, 4.)); vec2 b0 = i - (hz ? vec2(o.x, 0.) : vec2(0., 1. - (3. - mod(i.x - i.y, 4.)))); vec2 l = c - b0; bid = hash(b0 + (hz ? .3 : .7)); vec2 e = hz ? vec2(l.x / 2., l.y) : vec2(l.y / 2., l.x); float aw = fwidth(c.x) + .01; float gap = 1. - smoothstep(0., .05 + aw, min(min(e.x * 2., (1. - e.x) * 2.), min(e.y, 1. - e.y))); alb = .30 + .22 * bid + .08 * vn(vec2(e.x * 5. + bid * 40., e.y * 26.)); alb *= 1. - gap * .7 * smoothstep(.6, .1, aw); if (outside < .5) { vec2 e2 = hs - abs(vP.xz); float bd = min(e2.x, e2.y); if (bd < .46) { float al = e2.x < e2.y ? vP.z : vP.x, bw = bd < .30 ? floor(bd / .15) : 9.; alb = .34 + .10 * hash(vec2(floor(al * .8 + bw * .37), bw)) + .06 * vn(vec2(al * 5., bd * 90.)); if (bd > .30) alb = bd > .33 && bd < .43 ? (abs(fract(al * 5.) - .5) + abs(bd - .38) * 7. < .34 ? .62 : .15) : .46; alb *= 1. - .5 * sm(abs(fract(bd / .15) - .0) * .15 - .003, .003) * step(bd, .30); } } spec = .34 * pow(nh, 30.) + .30 * fr; ramp = 0.;`,
  checker: /* glsl */`bool sm_ = vTone > 1.3; vec2 c = vP.xz / (sm_ ? .44 : .62); if (sm_) w0 = 1. / vTone; float ck = mod(floor(c.x) + floor(c.y), 2.); vec2 f = fract(c); float vein = smoothstep(.06, .0, abs(fbm(vP.xz * 3.1 + ck * 9.) - .5)) * (sm_ ? .22 : 1.); if (sm_) vein += .35 * vn(vP.xz * 9.); alb = ck > .5 ? .86 - .16 * vein : .16 + .16 * vein; float dd = max(abs(f.x - .5), abs(f.y - .5)); alb *= 1. - .6 * smoothstep(.485, .5, dd); if (outside < .5) { vec2 e2 = hs - abs(vP.xz); float bd = min(e2.x, e2.y); if (bd < .40 && bd > 0.) { alb = bd < .30 ? .50 + .12 * vein + .06 * vn(vP.xz * 5.) : .13; alb *= 1. - .5 * sm(abs(bd - .30) - .003, .003); } } spec = .5 * pow(nh, 40.) + .34 * fr;`,
  tile: /* glsl */`vec2 c = vP.xz / .34; float ck = mod(floor(c.x) + floor(c.y), 2.); vec2 f = fract(c) - .5; float d1 = abs(f.x) + abs(f.y); alb = .74 - .36 * step(d1, .24) + .30 * step(d1, .12) - .26 * step(.62, d1); alb *= 1. - .5 * smoothstep(.47, .5, max(abs(f.x), abs(f.y))); spec = .3 * pow(nh, 30.) + .2 * fr; ramp = 0.;`,
  stone: /* glsl */`alb = .66 - .22 * fbm(q * 4.) - .10 * vn(q * 40.) * near; if (an.y > .7 && outside < .5 && vP.y < .02) { vec2 c = vP.xz / vec2(.9, .6); c.x += .5 * mod(floor(c.y), 2.); vec2 f = abs(fract(c) - .5); alb *= (.78 + .3 * hash(floor(c))) * (1. - .65 * smoothstep(.47, .495, max(f.x, f.y))); spec = .16 * pow(nh, 16.) + .16 * fr; }`,
  damask: /* glsl */`float d = damask(q * vec2(2.3, 1.75)); alb = .30 + .20 * d + .03 * vn(q * vec2(160., 20.)) * near; ramp = 14.;`,
  gilt: /* glsl */`vec2 c = q * vec2(1.9, 1.45); float d = damask(c), st = mod(floor(q.x * 3.8), 2.); alb = .62 + .05 * st + .16 * d; ramp = d > .5 ? 5. : 15.; if (d > .5) alb = .66;`,
  boiserie: /* glsl */`alb = .80 - .05 * vn(q * vec2(9., 60.)) * near; ramp = 6.; spec = .10 * pow(nh, 20.) + .06 * fr;`,
  planks: /* glsl */`float row = floor(vP.x / .165), al = vP.z + hash(vec2(row, 2.)) * 1.7; vec2 id = vec2(row, floor(al / 1.7)); vec2 f = vec2(fract(vP.x / .165), fract(al / 1.7)); float gr = vn(vec2(vP.x * 70., al * 3. + row * 7.)) * .6 + vn(vec2(vP.x * 190., al * 7.)) * .4; alb = .36 + .14 * hash(id) + .13 * (gr - .5); float g = max(sm(min(f.x, 1. - f.x) * .165 - .003, .002), sm(min(f.y, 1. - f.y) * 1.7 - .003, .002)); alb *= 1. - .7 * g; spec = .24 * pow(nh, 26.) + .22 * fr;`,
  terracotta: /* glsl */`vec2 c = vP.xz / .30; c.x += .5 * mod(floor(c.y), 2.); vec2 id = floor(c), f = abs(fract(c) - .5); float wet = smoothstep(.52, .66, fbm(vP.xz * .9 + 4.)); alb = (.38 + .15 * hash(id) + .08 * vn(vP.xz * 22.)) * (1. - .60 * smoothstep(.462, .488, max(f.x, f.y))); ramp = 2.; if (hash(id + 11.) > .90) { ramp = 14.; alb = .60; } alb *= mix(.95, .62, wet); spec = (.12 + .6 * wet) * pow(nh, 26.) + (.10 + .45 * wet) * fr;`,
  azulejo: /* glsl */`vec2 c = q / .17; vec2 id = floor(c), f = fract(c) - .5; float r = length(f), a = atan(f.y, f.x); float mo = sm(r - .27 - .08 * cos(a * 4.), .01) - sm(r - .14 - .05 * cos(a * 4. + 3.14), .01) + sm(r - .05, .01); vec2 k = abs(f) - .5; mo = clamp(mo + sm(abs(length(k) - .20) - .025, .01) + sm(length(k) - .08, .01), 0., 1.); alb = .94 - .55 * mo - .04 * hash(id); ramp = mo > .5 ? 7. : 6.; alb *= 1. - .45 * smoothstep(.478, .496, max(abs(f.x), abs(f.y))); spec = .45 * pow(nh, 30.) + .12 * fr;`,
  dye: /* glsl */`float k = floor(vTone + .005), l = vTone - k; ramp = k < .5 ? 14. : k < 1.5 ? 2. : k < 2.5 ? 3. : k < 3.5 ? 4. : k < 4.5 ? 5. : k < 5.5 ? 6. : k < 6.5 ? 15. : 16.; alb = .16 + .80 * l; w0 = 1. / max(vTone, .05); spec = .08 * fr;`,
  straw: /* glsl */`vec2 c = q * 34.; float w = abs(sin(c.x * 3.1416)) * step(.5, fract((floor(c.x) + floor(c.y)) * .5)) + abs(sin(c.y * 3.1416)) * step(fract((floor(c.x) + floor(c.y)) * .5), .25); alb = .50 + .22 * w * near; ramp = 15.;`,
  beam: /* glsl */`see = vTone * .17 * (1. - vUv.x) * smoothstep(0., .12, vUv.x) * smoothstep(0., .3, vUv.y) * smoothstep(1., .7, vUv.y) * smoothstep(.5, 1.6, vZ) * (1. + 2. * flash); alb = 0.; glow = day > .5 ? .93 : .74; ramp = day > .5 ? 5. : 7.; see *= 1. - .35 * day;`,
  cobble_dry: /* glsl */`/* dry stones, worn by feet, polished in the middle */ vec2 c = vP.xz * vec2(3.6, 4.6); c.x += .5 * mod(floor(c.y), 2.) + .10 * sin(vP.z * 7. + floor(c.y)); vec2 id = floor(c), f = abs(fract(c) - .5) * 2.; float d = max(pow(f.x, 3.), pow(f.y, 2.6)), h = hash(id); alb = (.24 + .10 * h + .05 * vn(vP.xz * 21.) * near) * (.82 + .30 * fbm(vP.xz * .5)) * (1. - .72 * smoothstep(.66, .96, d)); ramp = 0.; if (h > .90) { ramp = 15.; alb *= .80; } spec = .16 * pow(nh, 16.) * (1. - d) + .08 * fr;`,
  cobble: /* glsl */`vec2 c = vP.xz * vec2(4.2, 5.6); c.x += .5 * mod(floor(c.y), 2.) + .08 * sin(vP.z * 9.); vec2 f = abs(fract(c) - .5) * 2.; float d = max(pow(f.x, 3.), pow(f.y, 2.4)); alb = (.34 + .36 * hash(floor(c))) * (1. - .85 * smoothstep(.70, .95, d)); spec = .55 * pow(nh, 14.) * (1. - d) + .3 * fr;
float lie = fbm(vP.xz * .62 + 3.7), pool = smoothstep(.520, .560, lie + .035 * (.5 - d)); alb *= .40; spec *= .6; // water lies where the stones dip
{ vec2 g = vec2(0.); for (int i = 0; i < 2; i++) { vec2 u = vP.xz * (5.5 + 2.3 * float(i)) + float(i) * 3.3, id = floor(u), f = fract(u) - .5; float h = hash(id + float(i)), T = time * (.9 + .5 * h) + h * 9., c = floor(T); f -= (vec2(hash(id + c), hash(id - c)) - .5) * .5; T = fract(T); float r = length(f); g += f / (r + .02) * sin((r - T * .5) * 46.) * exp(-pow((r - T * .45) * 11., 2.)) * (1. - T); }
vec3 wn = normalize(mix(vec3((hash(floor(c)) - .5) * .10 + (fract(c.x) - .5) * .12, 1., (hash(floor(c) + 5.) - .5) * .10 + (fract(c.y) - .5) * .12), vec3(g.x * .13, 1., g.y * .13), pool)), R = reflect(-V, wn); float w = .035 + .10 * smoothstep(.0, .8, R.y) + flash * .5, lamp = 0.; // it gives back the sky and the lit house
if (R.z < -.02) { vec3 h = vW + R * ((-4.3 - vW.z) / R.z); for (int i = 0; i < 6; i++) { vec2 c = i == 0 ? vec2(2.6, 2.1) : i == 1 ? vec2(0., 5.75) : i == 2 ? vec2(-2.6, 2.1) : i == 3 ? vec2(4.9, 2.1) : i == 4 ? vec2(2.6, 5.75) : vec2(0., 1.3), s = i == 5 ? vec2(.6, 1.2) : vec2(.48, .74); vec2 e = smoothstep(s + .10, s - .05, abs(h.xy - c)); float bars = 1. - .5 * step(abs(h.x - c.x), .04); lamp += e.x * e.y * bars; } float wall = step(h.y, 9.) * step(0., h.y) * step(abs(h.x), 11.); w = mix(w, .045, wall * .6); }
float F = .30 + .70 * pow(1. - max(dot(V, vec3(0., 1., 0.)), 0.), 2.); glow = mix(.30 * (1. - d), 1., pool) * (w * F * 1.7 + lamp * F * .74); alb *= 1. - .84 * pool; spec *= 1. - pool; lampK = lamp * F * mix(.35, 1., pool); }`,
  frost: /* glsl */`/* rime: pale, cold, a grain that catches the moon */ float gr = vn(vP.xz * 5.) * .6 + vn(vP.xz * 17.) * .4, bl = vn(vP.xz * vec2(70., 16.) + vP.y * 9.); alb = .60 + .22 * gr - .20 * smoothstep(.62, .9, bl) * near; ramp = 7.; vec2 sc = floor((an.y > .5 ? vP.xz : q) * 58.); float sp = hash(sc); spec = .55 * step(.982, sp) * smoothstep(.35, 1., sin(dot(V, vec3(31., 17., 23.)) * (1. + sp) + sp * 40.)) * near;`,
  grass: /* glsl */`alb = .10 + .10 * vn(vP.xz * 26.) + .08 * vn(vP.xz * vec2(60., 14.)); ramp = 4.;`,
  brick: /* glsl */`vec2 c = q * vec2(5., 11.); c.x += .5 * mod(floor(c.y), 2.); vec2 f = abs(fract(c) - .5); alb = (.40 + .16 * hash(floor(c))) * (1. - .5 * step(.44, max(f.x * .96, f.y))); ramp = 2.; if (vId > 0. && an.y > .9) alb *= .8; alb *= .8;`,
  roof: /* glsl */`vec2 c = vec2((outside > 1.5 && abs(vNo.x) > abs(vNo.z) ? vP.z : vP.x) * 4., vP.y * 5.2); float f = abs(fract(c.x) - .5) * 2.; float r = fract(c.y); alb = (.52 - .26 * f) * (.62 + .38 * smoothstep(0., .25, r)) * (.85 + .3 * hash(floor(c))); ramp = 2.; alb *= .75; spec = .25 * pow(nh, 12.) * (1. - f);`,
  rug: /* glsl */`vec2 u = vUv; vec2 e = min(u, 1. - u) * vec2(4.3, 3.); float d = min(e.x, e.y); vec2 p = (u - .5) * vec2(4.3, 3.); float a = atan(p.y, p.x), r = length(p * vec2(.78, 1.1)); vec2 sp = vec2(d == e.y ? p.x : p.y, d); float med = smoothstep(.03, -.03, r - .62 - .10 * cos(a * 8.)) ; float med2 = smoothstep(.03, -.03, r - .40 - .08 * cos(a * 8. + 3.14)), med3 = smoothstep(.03, -.03, r - .20 - .05 * cos(a * 8.)); vec2 cc = p * 5.; cc.x += .5 * mod(floor(cc.y), 2.); vec2 cf = fract(cc) - .5; float fl = smoothstep(.02, -.02, length(cf) - .20 - .07 * cos(atan(cf.y, cf.x) * 5.)) - disc(cf, .07); alb = .34 + .16 * fl * (1. - med); ramp = 3.; if (fl > .5) { ramp = 5.; alb = .46; } alb = mix(alb, .66, med); if (med > .5) ramp = 5.; if (med2 > .5) { alb = .34; ramp = 14.; } if (med3 > .5) { alb = .82; ramp = 6.; } if (d < .46) { vec2 bc = vec2(sp.x * 4., d / .46 * 2.); vec2 bf = vec2(fract(bc.x) - .5, (d - .24) * 4.); float b = smoothstep(.02, -.02, length(bf) - .28 - .08 * cos(atan(bf.y, bf.x) * 6.)) - disc(bf, .09); alb = .30; ramp = 14.; if (b > .5) { ramp = mod(floor(bc.x), 2.) < .5 ? 5. : 3.; alb = .62; } if (d < .07 || d > .40) { alb = .70; ramp = 5.; } if (d < .03 || d > .43) { alb = .30; ramp = 3.; } } alb *= 1. - .20 * vn(vP.xz * vec2(190., 60.)) * near; if (vTone > 3.) { float land = smoothstep(.50, .53, fbm(vUv * vec2(9., 6.) + 3.)); alb = .50 + .30 * land - .3 * max(ln(vUv.x * 18., .03), ln(vUv.y * 10., .03)); ramp = 5.; w0 = 1. / vTone; }`,
  runner: /* glsl */`float ex = an.x > .7 ? 1. : 0.; float d = min(min(vUv.x, 1. - vUv.x), 1.) * 1.9; bool st = vUv.x == 0. && vUv.y == 0.; if (st) d = .60 - abs(vP.x); float bd = smoothstep(.02, .01, abs(d - .14)) + smoothstep(.02, .01, abs(d - .08)); vec2 c = vP.xz * vec2(4., 3.2); if (st && an.z > .5) c = vP.xy * vec2(4., 3.2); vec2 f = abs(fract(c) - .5); float di = f.x + f.y; alb = .42 + .15 * step(di, .30) - .18 * step(di, .14) + .4 * clamp(bd, 0., 1.); ramp = 3.; alb *= 1. - .15 * vn(vP.xz * 160.) * near;`,
  leather: /* glsl */`alb = .34 - .10 * vn(q * 90.) * near - .08 * fbm(q * 9.); ramp = 3.; spec = .34 * pow(nh, 14.) + .14 * fr;`,
  velvet: /* glsl */`alb = .42 - .08 * vn(q * 120.) * near; ramp = 3.; spec = .26 * pow(1. - max(dot(n, V), 0.), 2.);`,
  cloth: /* glsl */`alb = .92 - .05 * vn(q * 150.) * near; ramp = 6.;`,
  lace: /* glsl */`vec2 c = q * vec2(13., 11.); c.x += .5 * mod(floor(c.y), 2.); vec2 f = fract(c) - .5; float a = atan(f.y, f.x), r = length(f); float fl = sm(r - .24 - .07 * cos(a * 6.), .03) - sm(r - .09, .03); vec2 g = abs(fract(q * 92.) - .5); float net = smoothstep(.22, .44, max(g.x, g.y)) * smoothstep(.55, .15, fwidth(q.x * 92.)) + .5 * smoothstep(.15, .55, fwidth(q.x * 92.)); float dens = smoothstep(.7, .15, fwidth(c.x)); see = .50 + .16 * net + .28 * fl * dens; alb = .95 + .05 * fl; ramp = 6.; glow = .20 + .10 * vAO + .12 * fl * dens;`,
  metal: /* glsl */`alb = .50; spec = .8 * pow(nh, 24.) + .35 * fr + .16 * smoothstep(.3, .7, fract(n.y * 1.5 + n.x));`,
  gold: /* glsl */`alb = .60; ramp = 5.; spec = .75 * pow(nh, 20.) + .30 * fr;`,
  copper: /* glsl */`alb = .58; ramp = 2.; spec = .75 * pow(nh, 18.) + .30 * fr;`,
  iron: /* glsl */`alb = .17; spec = .42 * pow(nh, 14.) + .16 * fr; if (outside < .5 && vTone > 1.05 && vTone < 1.45) alb = .22;`,
  glass: /* glsl */`see = clamp(.10 + .75 * fr + pow(nh, 30.), 0., .92); alb = .75; ramp = 7.; spec = .7 * pow(nh, 30.) + .3; glow = .22 + .30 * fr;`,
  gem: /* glsl */`alb = .60; ramp = 7.; vec3 fn = normalize(cross(dFdx(vW), dFdy(vW))); if (studio > .5) { vec3 r = reflect(-V, n); alb = .10 + .16 * (.5 + .5 * sin(dot(r, vec3(7.1, 4.3, 5.9)))) + .10 * step(.6, fract(dot(r, vec3(2.3, 3.1, 1.7)))); } float s = fract(dot(fn, vec3(3.1, 5.7, 2.3)) + dot(V, vec3(1.7, .9, 2.1)) * 1.6); spec = .55 * smoothstep(.55, .95, s) + .4 * step(.93, s); if (vId > 0. && vP.y > 1.0 && outside < .5 && vUv.y > 0.) { vec2 c = vUv * vec2(3., 6.); vec2 f = fract(c) - .5; float r2 = abs(f.x) + abs(f.y); ramp = mod(floor(c.x) + floor(c.y), 3.) + 2.; alb = .7 + .2 * step(r2, .3); ink = smoothstep(.05, .0, abs(r2 - .42)) * .9; glow = .35; }`,
  book: /* glsl */`float h = hash(vec2(vId, floor(vP.x * 61.) + floor(vP.z * 61.) * 7.)); alb = .46 - .1 * vn(q * 60.); ramp = floor(mod(vTone * 37. + floor(vId * .5), 5.)); ramp = ramp == 1. ? 3. : ramp; if (outside > .5) { ramp = 7.; alb = .36; }`,
  tex: /* glsl */`vec4 t = texture2D(tPaper, vUv); alb = t.r * 1.04; ramp = floor(t.g * 8. + .1); if (t.a < .5) discard; w0 = 1.;`,
  leaf: /* glsl */`alb = .46 + .10 * vn(vP.xz * 40.); ramp = 4.; spec = .20 * pow(nh, 10.);`,
  bush: /* glsl */`alb = .20 + .16 * vn(q * 24.) * vn(q * 61.); ramp = 4.;`,
  bloom: /* glsl */`float k = floor(vTone + .01); w0 = 1. / max(vTone, .05); alb = .30 + .3 * (vTone - k); ramp = k < 1.5 ? 7. : k < 2.5 ? 3. : 0.;`,
  petal: /* glsl */`alb = .82; ramp = 3.;`,
  soil: /* glsl */`alb = .26 + .22 * vn(vP.xz * 130.) * vn(vP.xz * 60.); ramp = 6.;`,
  china: /* glsl */`alb = .92; spec = .55 * pow(nh, 34.) + .10 * fr;`,
  night: /* glsl */`vec2 p = an.y > .6 ? vP.xz : q; if (outside > .5) { vec3 R = reflect(-V, n); glow = .09 + .13 * smoothstep(.2, .8, fbm(R.xy * 3. + 1.)) + .05 * vn(p * vec2(3., 1.)) + flash * .4; } else { vec3 d = normalize(vW - camPosW); if (an.y > .6 || n.y < -.15) { float cl = fbm(d.xz / max(.25, d.y) * 1.6 + time * .02); vec3 w = through(p, vec3(d.x, .9, d.z)); glow = .12 + .24 * smoothstep(.40, .72, cl) + w.z * .35 + w.y * .04 + flash * .6; } else { vec3 w = through(p, d); glow = w.x;  } } emit(clamp(glow, 0., 1.), 0., 7., 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  lantern: /* glsl */`if (vP.y > 12.) { emit(.60 + .16 * sin(atan(vNo.x, vNo.z) * 4.) + .05 * sin(time * 2. + vId), 0., 2., 1., .5, vec3(0., 0., 1.), vZ, vId / 255.); return; }\n${LAMP}`,
  lamp: LAMP,
  bonfire: /* glsl */`if (day > .5) discard; /* the bonfire: pale at the heart, orange, red at the tips */ float h = clamp((vP.y - .35) / 2.1, 0., 1.), lk = fbm(vec2(vP.x * 5. + vP.z * 4., vP.y * 2.4 - time * 2.6)); float k = h * 1.15 + .42 * (lk - .5); glow = k > .62 ? .74 : k > .34 ? .72 : .80; glow += .05 * dot(n, V); ramp = k > .62 ? 2. : k > .34 ? 5. : 1.; alb = 0.;`,
  flame: /* glsl */`glow = .74 + .26 * sin(time * 11. + vId) * .4 + .1; ramp = 2.; glow -= .12 * day; alb *= 1. - day; /* by daylight a flame is orange, not white */`,
  water: /* glsl */`float s = sin(length(vP.xz - vec2(.2, -1.35)) * 34. - time * 4.) * .5 + .5; alb = .40 + .22 * s; ramp = 7.; spec = .8 * pow(nh, 26.) + .5 * fr; if (vTone < .9) { alb = .62; ramp = 5.; spec = .35 * pow(nh, 40.); } /* spilled tea */`,
  cake: /* glsl */`alb = 1.; ramp = 6.; glow = .10;`,
  bottle: /* glsl */`alb = .30; ramp = 4.; spec = .9 * pow(nh, 26.) + .4 * fr;`,
  mirror: /* glsl */`for (int i = 0; i < 2; i++) { vec3 d = vW - mirO[i].xyz; vec2 a = vec2(dot(d, mirU[i].xyz) / max(mirU[i].w, .01), dot(d, mirV[i].xyz) / max(mirV[i].w, .01)); if (mirO[i].w < .5 || max(abs(a.x), abs(a.y)) > 1.02 || abs(dot(d, cross(mirU[i].xyz, mirV[i].xyz))) > .02) continue;
vec2 u = vec2(.5 - .5 * a.x, .5 + .5 * a.y); vec3 c = i == 0 ? texture2D(tMir[0], u).rgb : texture2D(tMir[1], u).rgb; // old silvering: a touch cooler, a little worn at the rim, light sliding across the glass
float g = d.x * mirU[i].x + d.y * .8 + d.z * mirU[i].z + dot(V, mirU[i].xyz) * .9, rim = smoothstep(.90, 1., max(abs(a.x), abs(a.y))), worn = rim * smoothstep(.45, .8, fbm(a * 7. + 3.)); c = c * vec3(.93, .97, 1.) + vec3(.012, .016, .022); c += .045 * smoothstep(.03, .0, abs(fract(g * .55) - .5) - .10) + .03 * smoothstep(.02, .0, abs(fract(g * .55) - .30) - .015); c = mix(c, c * .62 + vec3(.05, .045, .04), worn * .7); c *= 1. - powder;
emitC(c, 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; }
vec3 R = reflect(-V, n); float s = smoothstep(.02, .0, abs(fract((R.x + R.y * .8) * 1.7) - .5) - .16); alb = .30; glow = .16 + .22 * s + .20 * smoothstep(-.2, .8, R.y); ramp = 7.;`,
  ivory: /* glsl */`alb = .94; ramp = 6.; spec = .3 * pow(nh, 26.);`,
  ink: /* glsl */`alb = .07; spec = .5 * pow(nh, 30.);`,
  balloon: /* glsl */`alb = .62; ramp = vTone < .8 ? 3. : vTone > 1.2 ? 5. : 2.; w0 = 1. / max(vTone, .1); spec = .5 * pow(nh, 30.);`,
  cat: /* glsl */`alb = .10 + .05 * vn(q * vec2(200., 60.)); spec = .25 * fr + .16 * pow(nh, 8.);`,
  eye: /* glsl */`alb = .9; ramp = 5.; glow = .5;`,
  rubber: /* glsl */`alb = .15;`,
  darkwood: /* glsl */`vec2 g = an.y > .7 ? (vP.xz) : q; float along = an.y > .7 ? g.x : (hash(vec2(vId, 3.)) > .5 ? g.y : g.x), ac = an.y > .7 ? g.y : (along == g.y ? g.x : g.y); float gr = vn(vec2(ac * 60., along * 2.5 + vId)) * .5 + vn(vec2(ac * 190., along * 5.)) * .3 + .3 * sin(ac * 70. + vn(vec2(along * 3., ac * 5. + vId)) * 8.) ; alb = (m == E_WOOD ? .40 : .235) * (1. + (gr - .4) * .55 * mix(.3, 1., near)); spec = (m == E_WOOD ? .10 : .20) * pow(nh, 22.) + .10 * fr;`,
  ivy: /* glsl */``,
  night_office: /* glsl */`vec2 p = an.y > .6 ? vP.xz : q; if (outside > .5) { vec3 R = reflect(-V, n); glow = .09 + .13 * smoothstep(.2, .8, fbm(R.xy * 3. + 1.)) + .05 * vn(p * vec2(3., 1.)) + flash * .4; } else { vec3 d = normalize(vW - camPosW); if (an.y > .6 || n.y < -.15) { float cl = fbm(d.xz / max(.25, d.y) * 1.6 + time * .02); vec3 w = through(p, vec3(d.x, .9, d.z)); glow = .12 + .24 * smoothstep(.40, .72, cl) + w.z * .35 + w.y * .04 + flash * .6; } else { vec3 w = through(p, d); glow = w.x; 
// the office window: roofs across the street, lit panes, and the baker's sign below
float az = atan(d.x, -d.z), el = d.y / max(.05, length(d.xz)); float r2 = floor(az * 9.), hh = -.16 + .30 * hash(vec2(r2, 5.)) * step(.2, hash(vec2(r2, 9.))), k = sm(el - hh, .006), far = sm(el - (-.02 + .20 * hash(vec2(floor(az * 15. + 3.), 2.))), .006); glow = mix(glow, .11, far * .8); glow = mix(glow, .045, k); vec2 g = vec2(az * 9., el * 17.), id = floor(g * vec2(4., 1.)), f = fract(g * vec2(4., 1.)) - .5; float on = step(.70, hash(id + 3.)) * step(max(abs(f.x) * 1.5, abs(f.y)), .32) * max(k * step(el, hh - .03), 0.);
vec2 b = vec2((az - .20) * 13., (el + .13) * 17.); float A1 = abs(length((b - vec2(1.15, 0.)) * vec2(1., .82)) - .34), A2 = max(abs(abs(b.x) - (.40 - b.y) * .42) , step(.45, abs(b.y))), A3 = max(abs(b.y + .12), step(.24, abs(b.x))), A4 = max(abs(b.y - .74 - .11 * sin(b.x * 10.)) * .8, step(.31, abs(b.x))), P1 = max(abs(b.x + 1.40), step(.45, abs(b.y))), P2 = max(abs(length((b - vec2(-1.36, .18)) * vec2(.85, 1.)) - .26), step(b.x, -1.40));
float dl = min(min(min(A1, A2), min(A3, A4)), min(P1, P2)), dim_ = (.80 + .20 * step(.08, fract(time * .37))) * (1. - .6 * day), sg = (smoothstep(.13, .05, dl) + .0) * dim_; if (day > .001) { vec3 sky = mix(paint(.86, 6., 1.), paint(.64, 7., .7), smoothstep(.0, .5, el)); sky = mix(sky, paint(.93, 6., .9), smoothstep(.45, .7, fbm(vec2(az * 3. + time * .012, el * 6.)))); sky = mix(sky, paint(.62, 7., .8), far * .7); float rr = hash(vec2(r2, 5.)); vec3 wl = paint(.66 + .10 * rr, rr < .4 ? 6. : rr < .7 ? 5. : 2., 1.); wl = mix(wl, paint(.28, 7., .6), step(max(abs(f.x) * 1.5, abs(f.y)), .32) * step(el, hh - .03)); sky = mix(sky, wl, k); sky = mix(sky, paint(.55, 3., 1.), sg * .8); emitC(mix(paint(clamp(max(glow, on * .74 + sg * .9), 0., 1.), on > .5 ? 5. : sg > .1 ? 2. : 7., .5), sky, day), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; } float L = clamp(max(on * .74, sg * .95), 0., 1.) * (1. - .35 * w.y) + w.z * .3 * sg; if (L > .16) { emit(clamp(max(glow, L), 0., 1.), 0., on > .5 ? 5. : 2., 1., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; }
 } } emit(clamp(glow, 0., 1.), 0., 7., 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_track: /* glsl */`emitC(cauda(camPosW, normalize(vW - camPosW)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_hills: /* glsl */`emitC(serra(normalize(vW - camPosW)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_train: /* glsl */`emitC(linha(camPosW, normalize(vW - camPosW)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_yard: /* glsl */`emitC(recreio(normalize(vW - camPosW)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_above: /* glsl */`vec3 D0 = normalize(vW - camPosW); D0.y += .20 * length(D0.xz); emitC(recreio(normalize(D0)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
  night_square: /* glsl */`emitC(square(normalize(vW - camPosW)), 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return;`,
};

// what a few of them share
const HELP = {
  damask: /* glsl */`float damask(vec2 p){ vec2 c = p; c.x += .5 * mod(floor(c.y), 2.); vec2 f = fract(c) - .5; f.y *= 1.25; vec2 g = vec2(abs(f.x), f.y); float a = atan(g.x, g.y + .02), r = length(g * vec2(1.15, 1.)); float v = sm(r - .20 - .085 * cos(a * 5.), .008) - sm(r - .125 - .05 * cos(a * 5.), .008) + sm(r - .055, .008); float lf = sm(length((g - vec2(.29, -.22)) * mat2(.8, .6, -.6, .8) * vec2(1., 2.5)) - .13, .008), l2 = sm(length((g - vec2(.13, .42)) * mat2(.6, -.8, .8, .6) * vec2(1., 2.7)) - .12, .008); float st = sm(abs(g.x - .40 - .07 * sin(f.y * 6.283)) - .012, .006); return clamp(v + lf + l2 + st, 0., 1.); }`,
  // the land seen from the train: flat cut-outs at true distances, so the poles whip past while the mountains hardly move. rail: metres travelled
  linha: /* glsl */`vec3 linha(vec3 o, vec3 d){
float k = 1. / max(.05, abs(d.z)), sx = d.x * k, sy = d.y * k, sd = d.z > 0. ? 41. : 0., el = d.y / max(.05, length(d.xz)), az = atan(d.x, abs(d.z)), nt = 1. - smoothstep(.15, .85, day); vec3 col = paint(.20 + .30 * smoothstep(.60, -.05, el), 14., 0.);
vec2 sg = vec2(az * 46. + sd, el * 46.); col = mix(col, paint(.96, 6., 1.), step(.93, hash(floor(sg))) * smoothstep(.26, .06, length(fract(sg) - .5)) * smoothstep(.06, .30, el));
vec2 mo = vec2(az - (sd > 1. ? .30 : -.34), el - .27); float md = length(mo); col = mix(col, paint(.70, 14., 0.), .70 * smoothstep(.50, .06, md)); col = mix(col, paint(.97, 5., 1.), sm(md - .062, .005)); col = mix(col, paint(.86, 5., 1.), sm(length(mo - vec2(.014, .010)) - .018, .005) * .8);
float cl = fbm(vec2(az * 2.2 + rail * .0004 + sd, el * 9.)); col = mix(col, paint(.62, 14., 0.), smoothstep(.50, .72, cl) * .65); vec3 dawn = mix(paint(.95, 5., 1.), paint(.78, 7., .4), smoothstep(.0, .5, el)); col = mix(col, dawn, 1. - nt);
for (int i = 0; i < 4; i++) { float s = float(i), D = i == 0 ? 900. : i == 1 ? 340. : i == 2 ? 105. : 36., X = (o.x + sx * D + rail) / D + sd + s * 9., Y = (o.y + sy * D) / D, H = i == 0 ? .150 : i == 1 ? .085 : i == 2 ? .030 : -.020;
float y = H + (.050 - .008 * s) * sin(X * (2.1 + s * .7) + s * 2.) + .024 * sin(X * (5.3 + s) + s) + (i > 1 ? .034 * vn(vec2(X * (i == 2 ? 26. : 15.), s * 7.)) + .012 * vn(vec2(X * 90., s)) : .010 * vn(vec2(X * 30., s))), e = Y - y, in_ = sm(e, .003);
vec3 hl = paint((i == 0 ? .50 : i == 1 ? .38 : i == 2 ? .27 : .17) + (i > 1 ? .07 * vn(vec2(X * 60., Y * 60.)) : 0.), i < 3 ? 14. : 4., 0.); hl = mix(hl, paint(.72 - .10 * s, s < 1.5 ? 7. : 4., .5), 1. - nt); hl += .10 * nt * smoothstep(-.012, .0, e) * vec3(.55, .75, 1.); // the moon on every ridge
float fog = smoothstep(-.012, -.10, e) * (.55 + .35 * fbm(vec2(X * 2. + time * .02, Y * 14. + s * 5.))); hl = mix(hl, mix(paint(.66, 14., .1), paint(.97, 6., 1.), 1. - nt), fog * (i < 3 ? .85 : .10)); col = mix(col, hl, in_);
if (i == 2) { float g = X * 1.7, c = floor(g), f = (fract(g) - .5) / 1.7, u = hash(vec2(c, 11. + sd)); if (u > .45) { vec2 q = vec2(f + (u - .7) * .3, Y - (H - .020 - .02 * u)); float rf = q.y - .011 - .010 * (1. - abs(q.x) / .024), wall = sm(max(abs(q.x) - .018, max(-q.y - .012, q.y - .010)), .0015), roof = sm(max(abs(q.x) - .024, max(rf, .009 - q.y)), .0015); // farmhouses, and somebody still awake in them
col = mix(col, paint(.60, 2., 1.), .55 * nt * smoothstep(.075, .0, length(q * vec2(1., 1.3)))); col = mix(col, mix(paint(.42, 6., .3), paint(.90, 6., 1.), 1. - nt), wall); col = mix(col, paint(.24 + .3 * (1. - nt), 3., .5), roof); vec2 w = vec2(abs(q.x) - .009, q.y + .001); col = mix(col, paint(mix(.30, .88, nt), 5., 1.), sm(max(abs(w.x) - .0040, abs(w.y) - .0050), .0012)); } } }
{ float D = 10., X = o.x + sx * D + rail, Y = o.y + sy * D, y = -1.05 + 1.15 * vn(vec2(X * .42, 3. + sd)) * vn(vec2(X * .13, 8.)) + .30 * vn(vec2(X * 2.3, 5.)) + .10 * vn(vec2(X * 11., 9.)), e = Y - y; vec3 b = mix(paint(.13 + .10 * vn(vec2(X * 5., Y * 5.)), 4., 0.), paint(.36 + .16 * vn(vec2(X * 5., Y * 5.)), 4., .8), 1. - nt); b += .07 * nt * smoothstep(-.16, .0, e) * vec3(.5, .8, .9); col = mix(col, b, sm(e, .04)); }
{ float D = 6.2, X = o.x + sx * D + rail, Y = o.y + sy * D, u = mod(X, 30.) - 15., cat = 2.55 + .42 * (u * u) / 225.; vec3 ik = mix(paint(.05, 14., 0.), paint(.24, 6., .5), 1. - nt); float a = 0.; for (int i = 0; i < 3; i++) a = max(a, sm(abs(Y - cat - .22 * float(i)) - .010, .012) * .8); float v = abs(u) > 14. ? 15. - abs(u) : 9.; // the wires dip between the poles
a = max(a, sm(v - .11, .02) * step(Y, 3.65)); a = max(a, sm(max(v - .62, min(abs(Y - 3.42), abs(Y - 3.12)) - .05), .02)); a = max(a, sm(max(abs(v - .48) - .05, abs(Y - 3.54) - .08), .02)); col = mix(col, ik, a); }
return col; }`,
  // the same land from the balcony at the tail, in every direction: the track closes up behind, poles and trees shrink into the haze
  cauda: /* glsl */`vec3 cauda(vec3 o, vec3 d){
float go = 38000. - rail, h = max(.03, length(d.xz)); vec2 u = d.xz / h; float el = d.y / h, az = atan(u.y, u.x), nt = 1. - smoothstep(.15, .85, day); vec3 haze = mix(paint(.44, 14., .1), paint(.95, 6., 1.), 1. - nt), col = paint(.18 + .34 * smoothstep(.60, -.02, el), 14., 0.);
vec2 sg = vec2(az * 46., el * 46.); col = mix(col, paint(.96, 6., 1.), step(.93, hash(floor(sg))) * smoothstep(.26, .06, length(fract(sg) - .5)) * smoothstep(.08, .32, el));
vec2 mo = vec2(az + .30, el - .36); float md = length(mo); col = mix(col, paint(.70, 14., 0.), .70 * smoothstep(.55, .06, md)); col = mix(col, paint(.97, 5., 1.), sm(md - .060, .005)); col = mix(col, paint(.86, 5., 1.), sm(length(mo - vec2(.014, .010)) - .018, .005) * .8);
col = mix(col, paint(.62, 14., 0.), smoothstep(.50, .74, fbm(vec2(az * 2.2 + time * .006, el * 9.))) * .6); col = mix(col, mix(paint(.95, 5., 1.), paint(.78, 7., .4), smoothstep(.0, .5, el)), 1. - nt);
for (int i = 0; i < 3; i++) { float s = float(i), y = .155 - .052 * s + (.052 - .012 * s) * sin(az * (2.1 + s) + s * 2.4 + .6) + .022 * sin(az * (5.7 + s * 2.) + s) + .010 * vn(vec2(az * (30. + 30. * s), s * 7.)); vec3 hl = mix(paint(.48 - .10 * s, 14., 0.), paint(.74 - .08 * s, s < 1.5 ? 7. : 4., .5), 1. - nt); hl += .09 * nt * smoothstep(-.012, .0, el - y) * vec3(.55, .75, 1.); hl = mix(hl, haze, .80 * smoothstep(y - .01, y - .10, el)); col = mix(col, hl, sm(el - y, .003)); }
vec3 dk = mix(paint(.10, 14., 0.), paint(.34, 4., .6), 1. - nt); float r2 = mod(go, 21.), k0 = floor(go / 21.);
for (int i = 5; i > -2; i--) { float k = float(i), id = k - k0, a = hash(vec2(id, 3.)), b = hash(vec2(id, 8.)); vec2 P = vec2(k * 21. + r2 + a * 9., (b > .5 ? 1. : -1.) * (12. + 11. * a)) - o.xz; float al = dot(P, u), cr = u.x * P.y - u.y * P.x, Y = o.y + el * al + 1.15; if (al > 1.) { float t = 3.4 + 3.2 * b, w = .02 + al * .002, m = sm(abs(cr) - .14, w) * step(Y, t); m = max(m, sm(length(vec2(cr, (Y - t) * 1.25)) - 1.5 - .5 * a + .35 * vn(vec2(cr, Y) * 3. + id), w * 2.)); m = max(m, sm(length(vec2(cr - .9, (Y - t + .8) * 1.3)) - 1.0 + .3 * vn(vec2(cr, Y) * 4.), w * 2.)); col = mix(col, mix(dk, haze, 1. - exp(-al / 95.)), m); } }
{ float s = ((u.y > 0. ? 8. : -8.) - o.z) / (abs(u.y) < .004 ? .004 : u.y), X = o.x + u.x * s - go, Y = o.y + el * s, nr = smoothstep(75., 12., s), y = -.75 + .75 * vn(vec2(X * .22, 5.)) + nr * (.32 * vn(vec2(X * 1.9, 2.)) + .10 * vn(vec2(X * 9., 9.))), e = Y - y; vec3 b = mix(paint(.12 + .10 * nr * vn(vec2(X * 5., Y * 5.)), 4., 0.), paint(.36 + .14 * nr * vn(vec2(X * 5., Y * 5.)), 4., .8), 1. - nt); b += .06 * nt * nr * smoothstep(-.16, .0, e) * vec3(.5, .8, .9); if (s > 0.) col = mix(col, mix(b, haze, 1. - exp(-s / 70.)), sm(e, .04 + s * .002)); }
if (el < -.002) { float s = (-1.15 - o.y) / el, z = o.z + u.y * s, x = o.x + u.x * s, X = x - go, w = s * .0016, nr = smoothstep(46., 6., s), az_ = abs(z); if (az_ < 8.) {
vec3 g = mix(paint(.13 + .11 * nr * vn(vec2(X * 4., z * 4.)), 4., 0.), paint(.40 + .16 * nr * vn(vec2(X * 4., z * 4.)), 4., .8), 1. - nt); float st = .5 + nr * (vn(vec2(X * 9., z * 9.)) - .5); g = mix(g, mix(paint(.20 + .24 * st, 14., .3), paint(.50 + .24 * st, 6., .6), 1. - nt), sm(az_ - 1.55 - .25 * vn(vec2(X * 1.7, z)), .10 + w)); // ballast
float sl = abs(fract(X / .62) - .5) * .62; g = mix(g, mix(paint(.13, 2., .3), paint(.34, 2., .6), 1. - nt), mix(.36, sm(sl - .105, .02 + w), nr) * sm(az_ - .95, .02 + w)); float rl = abs(az_ - .50); g = mix(g, paint(.07, 14., 0.), sm(rl - .060, .012 + w)); g = mix(g, paint(.86, 14., .3), sm(rl - .024, .008 + w) * (.55 + .45 * nt)); // the moon runs along the rails
g = mix(g, paint(.40, 3., 1.), .55 * nt * smoothstep(6.5, .5, length(vec2(x - 1.8, z * .8)))); col = mix(g, haze, 1. - exp(-s / 60.)); } }
{ float r3 = mod(go, 30.); vec3 ik = mix(paint(.05, 14., 0.), paint(.24, 6., .5), 1. - nt); for (int i = 5; i > -2; i--) { vec2 P = vec2(float(i) * 30. + r3, 5.6) - o.xz; float al = dot(P, u), cr = u.x * P.y - u.y * P.x, Y = o.y + el * al, w = .008 + al * .0009; if (al > .8) { float m = sm(abs(cr) - .10, w) * step(Y, 3.65) * step(-1.2, Y); m = max(m, sm(max(abs(cr) - .10 - .55 * abs(u.x), min(abs(Y - 3.42), abs(Y - 3.12)) - .05), w)); col = mix(col, mix(ik, haze, 1. - exp(-al / 120.)), m); } }
float s = (5.6 - o.z) / (abs(u.y) < .004 ? .004 : u.y); if (s > 0.) { float X = o.x + u.x * s - go, q = mod(X, 30.) - 15., c = 2.62 + .60 * (q * q) / 225., Y = o.y + el * s, m = 0.; for (int i = 0; i < 2; i++) m = max(m, sm(abs(Y - c - .28 * float(i)) - .010, .010 + s * .0012)); col = mix(col, ik, m * .8 * smoothstep(90., 20., s)); } }
return col; }`,
  serra: /* glsl */`vec3 serra(vec3 d){
float el = d.y / max(.05, length(d.xz)), az = atan(d.x, d.z); float t = .12 + .20 * smoothstep(.75, .0, el); vec3 col = paint(t, 14., 0.); vec2 sg = vec2(az * 46., el * 46.); float st = step(.955, hash(floor(sg))) * smoothstep(.22, .05, length(fract(sg) - .5)) * smoothstep(.12, .4, el); col = mix(col, paint(.92, 6., 1.), st * .8);
vec2 mo = vec2(sin(az - .55), el - .60); float md = length(mo); col = mix(col, paint(.56, 14., 0.), .60 * smoothstep(.55, .06, md)); col = mix(col, paint(.96, 5., 1.), sm(md - .085, .006)); col = mix(col, paint(.84, 5., 1.), sm(length(mo - vec2(.02, .015)) - .026, .006) * .7);
vec3 dawn = mix(paint(.95, 5., 1.), paint(.80, 7., .4), smoothstep(.0, .55, el)); float sd = length(vec2(sin(az * .5 - .9), el - .13)); dawn = mix(dawn, paint(.98, 5., 1.), smoothstep(.42, .1, sd)); col = mix(col, dawn, smoothstep(.15, .85, day));
for (int i = 0; i < 5; i++) { float s = float(i), y = .30 - .085 * s + .055 * sin(az * (2.1 + s * .9) + s * 2.1) + .030 * sin(az * (5.3 + s * 1.7) + s) + (.010 + .006 * s) * vn(vec2(az * (22. + s * 14.), s * 7.)); float in_ = sm(el - y, .005);
vec3 hl = mix(paint(.46 - .085 * s, 14., 0.), paint(.74 - .10 * s, s < 2.5 ? 7. : 4., .5), smoothstep(.15, .85, day)); float fog = smoothstep(y - .015, y - .11, el) * (.62 + .25 * fbm(vec2(az * 3. + time * .012 * (1. + s), el * 9. + s * 5.))); hl = mix(hl, mix(paint(.60, 14., .1), paint(.97, 6., 1.), smoothstep(.15, .85, day)), fog * (s < 3.5 ? 1. : .35)); col = mix(col, hl, in_); }
return col;
}`,
  // what a pupil sees instead of the blackboard: the sky, the hills, the wall of the yard and one mango tree
  recreio: /* glsl */`vec3 recreio(vec3 d){
float el = d.y / max(.05, length(d.xz)), az = atan(d.z, d.x); vec3 col = mix(paint(.93, 6., 1.), paint(.70, 7., .9), smoothstep(.02, .75, el)); float cl = fbm(vec2(az * 2.4 + time * .008, el * 4.6)); col = mix(col, paint(.985, 6., 1.), smoothstep(.46, .66, cl) * .9);
float h1 = .17 + .05 * sin(az * 3.3 + .8) + .02 * sin(az * 8.), h2 = .10 + .04 * sin(az * 4.7 + 3.); col = mix(col, mix(paint(.66, 7., .8), col, .40), sm(el - h1, .006)); col = mix(col, paint(.62 + .05 * vn(vec2(az * 50., el * 50.)), 4., .8), sm(el - h2, .006));
float k = az * 9., c = floor(k), f = fract(k), id = hash(vec2(c, 7.)); if (id > .55) { float ev = .055 + .05 * id, rf = ev + .040 * (1. - abs(f - .5) * 1.7); col = mix(col, paint(.56, 2., 1.), sm(el - rf, .004)); col = mix(col, paint(.90, 6., 1.), sm(el - ev, .003)); vec2 g = vec2(fract(k * 2.) - .5, el * 15. - .55); col = mix(col, paint(.46, 7., 1.), step(abs(g.x), .16) * step(abs(g.y), .30) * step(el, ev - .012)); }
float top = -.005; col = mix(col, paint(.88 - .06 * vn(vec2(az * 30., el * 30.)), 6., 1.), sm(el - top, .004)); col = mix(col, paint(.60, 2., .8), sm(abs(el - top - .006) - .007, .003)); col = mix(col, paint(.70, 5., 1.), sm(el + .10, .003));
float a0 = az + .52, tr = sm(abs(a0 + .012 * sin(el * 11.)) - .020 - .02 * smoothstep(.0, -.22, el), .006) * step(el, .40) * step(-.24, el); col = mix(col, paint(.30 + .08 * vn(vec2(a0 * 80., el * 18.)), 2., .8), tr);
float cr = length(vec2(a0 * .86, (el - .52) * 1.25)) + .10 * (fbm(vec2(az * 9., el * 9.)) - .5) + .035 * (vn(vec2(az * 34., el * 34.)) - .5); float lf = vn(vec2(az * 42. + sin(time * .8) * .25, el * 42.)); vec3 gr = paint(.36 + .20 * lf + .16 * smoothstep(-.10, .20, (el - .45) + a0 * .5), 4., 1.); col = mix(col, gr, sm(cr - .21, .010)); float fr = hash(floor(vec2(az * 24., el * 24.))); col = mix(col, paint(.72, 5., 1.), step(.93, fr) * sm(length(fract(vec2(az * 24., el * 24.)) - .5) - .26, .06) * sm(cr - .17, .01));
if (el < -.17) { float s = 1.9 / max(.05, -el); vec2 p = vec2(az * s, s); vec3 sand = paint(.86 - .08 * vn(p * 2.) - .05 * vn(p * 9.), 5., 1.); sand = mix(sand, paint(.56, 7., .7), .42 * smoothstep(.40, .62, fbm(p * 1.6 + 2.) + .35 * smoothstep(.5, .1, abs(a0))) ); col = mix(col, sand, smoothstep(-.17, -.185, el)); } return col; }`,
  square: /* glsl */`vec3 morning(float el, float az){
vec3 col = mix(paint(.90, 6., 1.), paint(.70, 7., .8), smoothstep(.02, .60, el)); col = mix(col, paint(.97, 6., 1.), smoothstep(.50, .72, fbm(vec2(az * 2.2 + time * .010, el * 5.))) * .8);
float h1 = .23 + .07 * sin(az * 3.1 + 1.) + .03 * sin(az * 7.), h2 = .15 + .05 * sin(az * 4.3 + 4.); col = mix(col, mix(paint(.62, 4., .8), col, .45), sm(el - h1, .006)); col = mix(col, paint(.50 + .06 * vn(vec2(az * 60., el * 60.)), 4., .9), sm(el - h2, .006));
float k = az * 7.6, c = floor(k), f = fract(k), id = hash(vec2(c, 3.)), eave = .085 + .09 * id, roof = eave + .062 * (1. - abs(f - .5) * 1.6); float r = floor(hash(vec2(c, 5.)) * 4.); vec3 wall = paint(.86, r < 1. ? 6. : r < 2. ? 5. : r < 3. ? 7. : 6., 1.); vec2 g = vec2(fract(k * 3.) - .5, el * 11. - .42);
float in_ = step(abs(g.x), .24) * step(abs(g.y), .34) * step(el, eave - .02); wall = mix(wall, paint(.40, r < 1. ? 7. : r < 2. ? 3. : r < 3. ? 6. : 4., 1.), in_); col = mix(col, paint(.52 + .08 * step(.5, fract(k * 18.)), 2., 1.), sm(el - roof, .004)); col = mix(col, wall, sm(el - eave, .003)); col = mix(col, vec3(.05, .04, .08), .7 * smoothstep(.0035, .0, abs(el - eave)));
float a0 = az - .10, s = (el + .06) * 1.; float puff = smoothstep(.045 + .10 * max(s, 0.), .0, abs(a0 + .05 * sin(el * 9. - time * .5) * s * 3.)) * step(0., s) * smoothstep(.62, .1, el) * (.4 + .6 * fbm(vec2(a0 * 12., el * 7. - time * .35))); col = mix(col, paint(.72, 6., .6), puff * .6);
for (int i = 0; i < 2; i++) { float s2 = float(i), y = .40 + .13 * s2 + .06 * cos(az * (3. + s2) + s2), q = az * (22. - 5. * s2), u = fract(q) - .5, h = y - el; if (abs(u) < .36 && h > 0. && h < .050 - .016 * step(abs(u), .13)) { float n = mod(floor(q), 4.); col = paint(.66, n < 1. ? 3. : n < 2. ? 5. : n < 3. ? 4. : 2., 1.); } else if (abs(h) < .002) col = paint(.3, 6., .5); }
if (el < -.02) { vec2 st = vec2(az / max(.05, -el) * 1.2, 1. / max(.05, -el)) * 1.4; col = mix(col, paint(.70 + .10 * vn(st * 3.) - .10 * step(.86, fract(st.y)), 6., 1.), smoothstep(-.02, -.05, el)); } return col;
}
vec3 square(vec3 d){
float el = d.y / max(.05, length(d.xz)), az = atan(d.x, d.z); float t = .17 + .20 * smoothstep(.60, -.05, el) + .12 * fbm(vec2(az * 2. + time * .015, el * 3.)); vec3 col = paint(t, 14., 0.);
float a0 = az - .10, halo = exp(-(a0 * a0 * 5. + (el + .04) * (el + .04) * 9.)) * (.92 + .08 * sin(time * 7.)); vec3 fire = paint(.62, 2., 1.); col = mix(col, fire, .55 * halo);
float k = az * 7.6, c = floor(k), f = fract(k), hs_ = hash(vec2(c, 3.)), top = .15 + .13 * hs_ - .07 * abs(f - .5) * step(.4, hs_); float house = sm(el - top, .006) * step(.12, hash(vec2(c, 11.))); vec3 wall = mix(paint(.15 + .10 * hash(vec2(c, 5.)), 14., 0.), fire, .30 * halo); wall = mix(wall, col, .30); col = mix(col, wall, house);
vec2 g = vec2(fract(k * 3.) - .5, el * 11. - .62); float on = house * step(.40, hash(vec2(floor(k * 3.), 2.))) * step(el, top - .035), win = on * step(abs(g.x), .26) * step(abs(g.y), .36); float bar = max(step(abs(g.x), .03), step(abs(g.y), .035)); col = mix(col, paint(.80 - .45 * bar, 1., 1.), win);
float lick = fbm(vec2(a0 * 14., el * 6. - time * 1.8)), fl = .03 + .34 * lick - abs(a0) * 1.7; if (el < fl && el > -.16) col = paint(el < fl - .09 ? .84 : .68, el < fl - .09 ? 5. : 2., 1.);
for (int i = 0; i < 2; i++) { float s = float(i), y = .40 + .13 * s + .06 * cos(az * (3. + s) + s), q = az * (22. - 5. * s), u = fract(q) - .5, h = y - el; if (abs(u) < .36 && h > 0. && h < .050 - .016 * step(abs(u), .13)) { float n = mod(floor(q), 4.); col = mix(paint(.50, n < 1. ? 3. : n < 2. ? 5. : n < 3. ? 4. : 6., .6), col, .18); } else if (abs(h) < .002) col = paint(.5, 6., .5); }
if (el < -.10) { vec3 gr = mix(paint(.20, 14., 0.), fire, .75 * exp(-a0 * a0 * 5.) * smoothstep(-.55, -.10, el)); col = mix(col, gr, smoothstep(-.10, -.14, el)); }
if (day > .001) col = mix(col, morning(el, az), smoothstep(.15, .85, day)) + vec3(.34, .13, .02) * day * (1. - day) * 4. * smoothstep(.7, .0, abs(el)); return col;
}`,
  through: /* glsl */`vec3 through(vec2 p, vec3 d){
float el = d.y / max(.05, length(d.xz)), az = atan(d.x, d.z); vec2 q = vec2(az * 2.2, el * 3.); float cl = fbm(q * vec2(1.3, 2.6) + vec2(time * .02, 0.)); float sky = .13 + .16 * smoothstep(-.1, .9, el) + .20 * smoothstep(.45, .75, cl);
vec2 mo = vec2(sin(az * 1.0 - 2.75), el - .62); float md = length(mo * vec2(1., 1.)); sky += .30 * smoothstep(.55, .0, md) + .55 * sm(md - .075, .01) * smoothstep(.72, .45, cl);
float hill = .10 + .07 * sin(az * 5.) + .04 * sin(az * 13. + 1.); sky = mix(sky, .10, sm(el - hill, .01)); float tree = .02 + .10 * vn(vec2(az * 9., 3.)) + .07 * vn(vec2(az * 31., 5.)) + .03 * vn(vec2(az * 90., 9.)); sky = mix(sky, .035, sm(el - tree, .008)); sky += flash * (.55 * smoothstep(-.05, .5, el) + .12);
float rn = 0.; for (int i = 0; i < 2; i++) { float k = 34. + float(i) * 30.; vec2 g = vec2(az * k + el * 2.5, el * k * .16 + time * (3.4 - float(i))); float h = hash(vec2(floor(g.x), floor(g.y + hash(vec2(floor(g.x), 2.)) * 7.))); rn += step(.74, h) * smoothstep(.10, .02, abs(fract(g.x) - .5)) * .12; }
float dr = 0., li = 0.; for (int i = 0; i < 2; i++) { float k = 15. + float(i) * 13.; vec2 g = p * k, id = floor(g), f = fract(g) - .5; vec2 o = vec2(hash(id), hash(id + 7.)) - .5; float on = step(.58, hash(id + 3.)), rr = .10 + .13 * hash(id + 5.); vec2 e = f - o * .45; float l = length(e * vec2(1., .82)); dr = max(dr, on * sm(l - rr, .02)); li = max(li, on * sm(length(e - vec2(-.3, .35) * rr) - rr * .30, .02)); }
float col = floor(p.x * 9.), wx = fract(p.x * 9. + .16 * sin(p.y * 9. + col * 3.)) - .5, ph = fract(p.y * .42 + time * (.05 + .07 * hash(vec2(col, 1.))) + hash(vec2(col, 4.))); float run = step(.45, hash(vec2(col, 8.))) * smoothstep(.0, .03, ph) * smoothstep(.42, .05, ph); float trail = run * smoothstep(.075, .02, abs(wx));
float t = sky + rn + trail * .10; t = mix(t, t * .55 + .10, dr * .8) + li * .38; return vec3(t, dr, li);
}`,
};

const HEAD = /* glsl */`
${IDS}
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${OUT}
uniform float power, day, rail; uniform vec4 beamP; uniform vec3 beamD; uniform float time, flash, gain, outside, studio, powder; uniform vec3 camPosW; uniform vec4 cut, torch; uniform vec2 hs, slitW; uniform vec4 slit; uniform sampler2D tPaper, tMir[2], tFloor; uniform vec4 mirO[2], mirU[2], mirV[2]; uniform mat4 floorM; uniform float floorK;
varying vec3 vP, vN, vW, vNo; varying vec2 vUv, vL; varying float vTone, vAO, vZ; flat varying float vMat, vId;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * .55 + vn(p * 2.1) * .3 + vn(p * 4.3) * .15; }
float ln(float x, float w){ float a = fwidth(x); float f = abs(fract(x) - .5); return a > .5 ? 0. : smoothstep(.5 - w - a, .5 - w + a * .2 + 1e-4, f) * smoothstep(.5, .2, a); }
float disc(vec2 p, float r){ float d = length(p) - r, a = fwidth(d); return smoothstep(a, -a, d); }
float sm(float d, float w){ float a = max(w, fwidth(d)); return smoothstep(a, -a, d); }`;

const START = /* glsl */`
void main(){
int m = int(vMat + .5); vec3 n = normalize(vN), no = normalize(vNo), V = normalize(camPosW - vW); if (dot(n, V) < 0.) { n = -n; }
if (outside < .5) { vec2 c = camPosW.xz, l = hs - .50; if (c.x > hs.x && vW.x > l.x || c.x < -hs.x && vW.x < -l.x || c.y > hs.y && vW.z > l.y || c.y < -hs.y && vW.z < -l.y) discard; }
if (slitW.x > 0.) { vec2 d = vW.xz - slit.xy; if (-dot(d, slit.zw) > .245 && abs(d.x * slit.w - d.y * slit.z) < slitW.x && vW.y < slitW.y) discard; } // behind an open door there is only the next room
if (slitW.x < -1.5) { if (-dot(vW.xz - slit.xy, slit.zw) < slitW.y) discard; } else if (slitW.x < 0. && abs(vW.x) < slit.x && abs(vW.z) < slit.y && vW.y > slit.z) discard; // and none of that room shows on this side of it
if (cut.w < 0. && vZ < -cut.w && vP.y > .22) discard;
if (cut.w > 0. && vZ < cut.w - .45 && m != E_NIGHT) { float d = length((gl_FragCoord.xy - cut.xy) * vec2(1., .62)); if (d < cut.z * .8) discard; }
vec3 an = abs(no); vec2 q = an.y > .7 ? vP.xz : an.x > an.z ? vec2(vP.z, vP.y) : vP.xy; float near = smoothstep(7., 1.2, vZ);
float lampK = 0., see = 1., alb = .55, spec = 0., ink = 0., ramp = 0., glow = 0., w0 = 1., shine = 0.; vec3 H = normalize(V + vec3(.2, .9, .3)); float nh = max(dot(n, H), 0.), fr = pow(1. - max(dot(n, V), 0.), 3.);`;

const LIGHT = /* glsl */`
float sh = getShadowMask(); float warm = vL.x * mix(.42, 1., sh) * mix(.045, 1., power), cool = vL.y; if (studio > .5) { float k = max(dot(n, vec3(-.46, .62, .63)), 0.); warm = (.60 * k + .22) * mix(.5, 1., vAO); cool = (.20 * max(dot(n, vec3(.80, .10, .59)), 0.) + .16 * max(-n.y, 0.) + .22) * vAO; if (m == E_TEX) warm += .75; } float up = .5 + .5 * n.y; float amb = (.050 + .035 * up) * vAO; if (day > .001 && studio < .5) { bool sky_ = outside > 1.5; warm *= mix(1., sky_ ? .03 : .38, day); cool *= 1. + day * (sky_ ? 1.3 : 2.2); amb += day * vAO * (sky_ ? .17 + .20 * up : .30 + .12 * up); } float I = amb + warm + cool * .85 + flash * .35 * (.4 + .6 * up) * vAO;
if (torch.w > 2.) { /* candles: w is how far they reach */ vec3 q = torch.xyz - vW; float d = length(q), b = pow(max(0., 1. - d / torch.w), 1.6) * (.30 + .70 * max(dot(n, q / d), 0.)) * (.96 + .04 * sin(time * 9.)); I += b * 1.15; warm += b * .9; } else { I += torch.w * smoothstep(.62, .0, distance(vW, torch.xyz)) * (.35 + .65 * max(dot(n, V), 0.)); warm += torch.w * .06; } if (abs(beamP.w) > .01) { /* below zero: lightning, cold */ vec3 q = vW - beamP.xyz; float d = length(q); q /= d; float c = dot(q, beamD), b = abs(beamP.w) * (smoothstep(.80, .93, c) * .55 + smoothstep(.93, .975, c)) * 1.6 / (1. + d * d * .22) * (.25 + .75 * max(-dot(n, q), 0.)); I += b; warm += beamP.w > 0. ? b * .8 : 0.; }
float A = alb * vTone * w0; float t = 1. - exp(-I * A * gain * 2.6); float E = 1. - exp(-I * 2.2); if (m == E_TEX) t = A * min(1., E * 1.05); if (m == E_RUG || m == E_RUNNER || m == E_VELVET || m == E_LEATHER || m == E_PAPER || m == E_DAMASK || m == E_FLORAL || m == E_BRICK || m == E_TERRACOTTA || m == E_DYE || m == E_LEAF || m == E_BUSH || m == E_BLOOM || m == E_PETAL) { float cap = m == E_DYE ? .30 + .52 * alb : .47 + .38 * alb; t = cap * (1. - exp(-t / cap * 1.2)); } /* strong light never washes the colour out */ t += spec * E * .9 + glow; float wf = warm / (warm + cool + amb * 1.4 + flash * .2);
wf = mix(wf, 1., clamp(lampK * 1.6, 0., 1.)); if (studio < .5) wf = mix(wf, .74, day * .9);
if (powder > .01) { float d = dot(vec2(t, .0), vec2(1., 0.)); t = mix(t, d * .34, powder); ramp = powder > .5 ? 7. : ramp; wf *= 1. - powder; } /* lights down for the fingerprint powder */
if (m == E_BEAM) t = glow;`;

const FLOOR = /* glsl */`
if (floorK > 0. && outside < .5 && an.y > .7 && vW.y < .02) { // a waxed floor gives back the room, more so at a low angle
shine = m == E_CHECKER ? 1. : m == E_PARQUET ? .85 : m == E_TILE ? .8 : m == E_PLANKS ? .8 : m == E_TERRACOTTA ? smoothstep(.50, .64, fbm(vP.xz * .9 + 4.)) : 0.;
if (shine > 0.) { vec4 f = floorM * vec4(vW, 1.); vec2 u = f.xy / f.w + (vec2(vn(vP.xz * 7.), vn(vP.xz * 7. + 9.)) - .5) * .006; vec4 s = vec4(0.); float r = .0022 + .0022 * near; for (int i = 0; i < 6; i++) { float a = float(i) * 1.047 + .4; vec4 c = texture2D(tFloor, u + vec2(cos(a), sin(a) * 1.8) * r * (mod(float(i), 2.) + .5)); s += vec4(min(c.rgb, 1.), 1.) * step(.25, c.a); }
if (s.a > 0.) { vec3 c = paint(clamp(t, 0., 1.), ramp, wf * .92), g = s.rgb / s.a; float k = floorK * shine * s.a / 6. * (.20 + 1.1 * fr) * (1. - .5 * ink) * (1. - powder); emitC(mix(c, g, clamp(k, 0., .62)), ink, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; } } }`;

const END = /* glsl */`
emit(clamp(t, 0., 1.), ink, ramp, wf * .92, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.);`;

/** Families: what is drawn by the same program. The heavy ones stand alone. */
const FAMILIES = {
  // small things, each a line or two
  things: ['metal', 'gold', 'copper', 'iron', 'ivory', 'ink', 'china', 'cake', 'bottle', 'rubber', 'cat', 'eye'],
  soft: ['cloth', 'velvet', 'leather', 'dye', 'straw', 'balloon', 'book'],
  green: ['leaf', 'petal', 'bush', 'bloom', 'ivy', 'soil', 'grass'],
  fire: ['lamp', 'flame', 'water'],
  wood: ['wood', 'darkwood', 'boiserie'],
  wall: ['plaster', 'brick', 'roof'],
  silk: ['damask', 'gilt'],
  clear: ['glass', 'lace', 'beam'],
  // and the heavy ones, alone
  paper: ['paper'],
  floral: ['floral'],
  stone: ['stone'],
  azulejo: ['azulejo'],
  parquet: ['parquet'],
  checker: ['checker'],
  tile: ['tile'],
  planks: ['planks'],
  terracotta: ['terracotta'],
  rug: ['rug'],
  runner: ['runner'],
  gem: ['gem'],
  tex: ['tex'],
  mirror: ['mirror'],
  cobble: ['cobble'],
  frost: ['frost'],
  cobble_dry: ['cobble_dry'],
  bonfire: ['bonfire'],
  lantern: ['lantern'],
  night: ['night'],
  night_office: ['night_office'],
  night_square: ['night_square'],
  night_yard: ['night_yard'],
  night_above: ['night_above'],
  night_train: ['night_train'],
  night_hills: ['night_hills'],
  night_track: ['night_track'],
};
export const FAMILY = {}; for (const [f, L] of Object.entries(FAMILIES)) for (const m of L) FAMILY[m] = f;
const FLOORS = ['checker', 'parquet', 'tile', 'planks', 'terracotta'];

/** Which family paints a triangle: its material, and for a few of them where it is or its tone. */
export function familyOf(id, tone, place) {
  const m = MATS[id]; if (m === 'night' && tone > 112 && place === 'open') return tone > 200 ? FAMILY.night_track : FAMILY.night_hills; if (m === 'night' && place !== 'open' && place !== 'storm') return FAMILY[tone > 200 ? 'night_train' : tone > 180 ? 'night_above' : tone > 160 ? 'night_yard' : tone > 112 ? 'night_hills' : tone > 80 ? 'night_square' : tone > 48 ? 'night_office' : 'night'];
  if (place === 'open') { if (m === 'cobble') return FAMILY.cobble_dry; if (m === 'flame') return FAMILY.bonfire; if (m === 'lamp') return FAMILY.lantern; } return FAMILY[m];
}

export const VERTEX = /* glsl */`
      ${IDS}
      #include <common>
      #include <shadowmap_pars_vertex>
      uniform float time, fold; uniform vec3 off; uniform vec4 brush; attribute vec4 att, lit; varying vec3 vP, vN, vW, vNo; varying vec2 vUv, vL; varying float vTone, vAO, vZ; flat varying float vMat, vId;
      void main(){
        #include <beginnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        vMat = att.y; vId = att.w; int m = int(att.y + .5); vP = position + off;
        if (m == E_FLAME) { float h = fract(att.w * .137); transformed.x += .010 * sin(time * 9. + att.w + position.y * 30.) ; transformed.z += .008 * sin(time * 7.3 + att.w * 2. + position.y * 26.); }
        if (brush.w > 0. && (m == E_LEAF || m == E_PETAL || m == E_IVY || m == E_LACE)) { // foliage and lace give way to whoever brushes past, and spring back
          vec3 w = (modelMatrix * vec4(transformed, 1.)).xyz; vec2 d = w.xz - brush.xy; float r = length(d) + 1e-4, k = brush.w * exp(-r * r / .075) * smoothstep(.02, .30, w.y) * smoothstep(1.95, 1.60, w.y); if (m == E_LACE) k *= .45;
          transformed.xz += d / r * .24 * k; transformed.y -= .07 * k; }
        vec3 nF = normal; if (fold < .999 && position.y > .55 && length(position.xz) > .013) { // the umbrella: every rib swings down from the crown and the cloth tucks in between them
          vec2 r2 = vec2(length(position.xz), position.y - .925); float L = length(r2), th = atan(r2.x, -r2.y), q = clamp(L / .66, 0., 1.), k = clamp(fold, 0., 1.2), a = atan(position.z, position.x), g = abs(sin(a * 4.)); th = mix(.055 + .02 * q, th, k); a += (1. - k) * q * .55;
          float rr = L * sin(th) * (1. - .55 * (1. - k) * g * q) + .010 * (1. - k); vec3 e = vec3(cos(a), 0., sin(a)); transformed = vec3(e.x * rr, .925 - L * cos(th), e.z * rr); nF = normalize(mix(e + .8 * (1. - k) * cos(a * 4.) * sign(sin(a * 4.)) * vec3(-e.z, 0., e.x), normal, clamp(k, 0., 1.))); }
        #include <project_vertex>
        #include <worldpos_vertex>
        #include <shadowmap_vertex>
        vNo = normal; vN = mat3(modelMatrix) * nF; vW = (modelMatrix * vec4(transformed, 1.)).xyz; vTone = att.x / 32.; vAO = att.z / 255.; vL = lit.xy * lit.xy * 2.; vUv = uv; vZ = -mvPosition.z;
      }`;

export function fragment(family, clear) {
  const L = FAMILIES[family], real = m => ({ cobble_dry: 'cobble', bonfire: 'flame', lantern: 'lamp', night_office: 'night', night_square: 'night', night_yard: 'night', night_above: 'night', night_hills: 'night', night_train: 'night', night_track: 'night' }[m] || m), all = L.map(m => HOW[m]).join(' ');
  const how = L.length === 1 ? `{ ${HOW[L[0]]} }` : L.map(m => `if (m == E_${real(m).toUpperCase()}) { ${HOW[m]} }`).join('\nelse ');
  return `${HEAD}\n${Object.keys(HELP).filter(k => all.includes(k + '(')).map(k => HELP[k]).join('\n')}\n${START}\n${how}\n${L.every(m => m.startsWith('night')) ? '' : `${LIGHT}\n${clear ? 'emitGlass(paint(clamp(t, 0., 1.), ramp, wf * .92), see); return;' : L.some(m => FLOORS.includes(m)) ? FLOOR + END : END}`}\n}`;
}
