// Loads one set: baked geometry, its patterned materials, painted papers, movable parts and collision field.
import * as THREE from 'three';
import { OUT, PAINT, GLASS } from './ink.js';
import { unpack } from './unpack.js';
import { loadNav } from './nav.js';
import { paperTexture } from './papers.js';
import { REFLECT, findMirrors } from './reflect.js';
import { createYard } from './yard.js';
import { readGround } from './ground.js';
const ROOMS = import.meta.glob('../gen/room_*.js');

// how much each floor shines (engine/reflect.js draws what it shows)
const GLOSS = { hall: 1, salao: .85, jardim: 1, biblioteca: .6, cozinha: .55, quarto: .5, jantar: .8, lavabo: .9, corredor: .45, banheiro: .95, adega: .2 };

export async function loadRoom(name, shared) {
  const [{ META, DATA }, nav] = await Promise.all([ROOMS[`../gen/room_${name}.js`](), loadNav(name)]); const buf = await unpack(DATA); const group = new THREE.Group(), nodes = {}, lo = META.lo, hi = META.hi, mirrors = [];
  const uniforms = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...PAINT, time: shared.time, flash: shared.flash, camPosW: shared.camPos, cut: shared.cut, torch: shared.torch, power: shared.power || { value: 1 }, beamP: shared.beamP || { value: new THREE.Vector4() }, beamD: shared.beamD || { value: new THREE.Vector3(0, 0, 1) }, hs: { value: new THREE.Vector2(META.size[0] / 2, META.size[1] / 2) }, gain: { value: name === 'fachada' ? 1.25 : 1.5 }, tPaper: { value: null }, outside: { value: name === 'fachada' ? 1 : 0 }, studio: { value: name === 'itens' ? 1 : 0 }, ...(shared.reflect || REFLECT()), brush: shared.brush || { value: new THREE.Vector4(0, 0, 0, 0) }, powder: shared.powder || { value: 0 } }; if (name === 'itens') uniforms.hs.value.set(1e4, 1e4);
  const mat = envMaterial(META, uniforms), mats = [mat];
  for (const [key, g] of Object.entries(META.groups)) {
    const geo = new THREE.BufferGeometry(), p = new Uint16Array(buf, g.pos, g.n * 3), pos = new Float32Array(g.n * 3); for (let i = 0; i < pos.length; i++) pos[i] = lo[i % 3] + p[i] / 65535 * (hi[i % 3] - lo[i % 3]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buf, g.nor, g.n * 4), 4, true)); geo.setAttribute('att', new THREE.BufferAttribute(new Uint8Array(buf, g.att, g.n * 4), 4)); geo.setAttribute('lit', new THREE.BufferAttribute(new Uint8Array(buf, g.lit, g.n * 4), 4, true)); geo.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(buf, g.uv, g.n * 2), 2, true)); geo.setIndex(new THREE.BufferAttribute(new (g.big ? Uint32Array : Uint16Array)(buf, g.idx, g.t * 3), 1));
    mirrors.push(...findMirrors(pos, new Uint8Array(buf, g.att, g.n * 4), geo.index.array, META.mats.indexOf('mirror')));
    let m = mat; const [base, parent] = key.split('@'); if (base.startsWith('tex_')) { m = envMaterial(META, { ...uniforms, tPaper: { value: paperTexture(base.slice(4)) } }); mats.push(m); }
    const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; const clear = splitGlass(geo, META, new Uint8Array(buf, g.att, g.n * 4)); let pane = null;
    if (clear) { pane = new THREE.Mesh(clear, m); pane.renderOrder = 5; pane.receiveShadow = true; mesh.add(pane); }
    if (key && key !== 'fx') { const pv = g.pivot, h = new THREE.Group(); geo.translate(-pv[0], -pv[1], -pv[2]); h.position.set(...pv); h.add(mesh); mesh.userData.off = pv; m = mesh.material = m === mat ? envMaterial(META, { ...uniforms, tPaper: { value: null } }) : m; m.uniforms.off = { value: new THREE.Vector3(...pv) }; if (key === 'guarda_chuva') m.uniforms.fold = { value: 1 }; mats.push(m); nodes[key] = { obj: h, parent }; } else group.add(mesh);
    if (pane) { pane.material = envMaterial(META, m.uniforms, true); mats.push(pane.material); }
  }
  for (const [k, n] of Object.entries(nodes)) { const up = n.parent && Object.keys(nodes).find(q => q.split('@')[0] === n.parent); if (up) { const a = META.groups[k].pivot, b = META.groups[up].pivot; n.obj.position.set(a[0] - b[0], a[1] - b[1], a[2] - b[2]); nodes[up].obj.add(n.obj); } else group.add(n.obj); }
  const yard = META.yard ? createYard({ META, group }, shared) : null;
  return { yard, name, ground: nav && readGround(group, META.mats, nav.box), group, nodes: Object.fromEntries(Object.entries(nodes).map(([k, n]) => [k, n.obj])), META, nav, mirrors, gloss: GLOSS[name] || 0, mats, uniforms, dispose() { group.removeFromParent(); group.traverse(o => o.geometry?.dispose()); mats.forEach(m => m.dispose()); } };
}

// glass and lace are drawn after everything else, blended
function splitGlass(geo, META, att) {
  const see = new Set(['glass', 'lace', 'beam'].map(n => META.mats.indexOf(n)).filter(i => i >= 0)), I = geo.index.array, a = [], b = []; for (let i = 0; i < I.length; i += 3) (see.has(att[I[i] * 4 + 1]) ? b : a).push(I[i], I[i + 1], I[i + 2]);
  if (!b.length) return null; const T = I.constructor, g2 = new THREE.BufferGeometry(); for (const k in geo.attributes) g2.setAttribute(k, geo.attributes[k]); g2.setIndex(new THREE.BufferAttribute(new T(b), 1)); geo.setIndex(new THREE.BufferAttribute(new T(a), 1)); return g2;
}

function envMaterial(META, uniforms, clear = false) {
  const D = [...META.mats.map((m, i) => `#define E_${m.toUpperCase()} ${i}`), ...['bush', 'bloom'].filter(m => !META.mats.includes(m)).map((m, i) => `#define E_${m.toUpperCase()} ${900 + i}`)].join('\n');
  return new THREE.ShaderMaterial({
    lights: true, side: THREE.DoubleSide, uniforms: { off: { value: new THREE.Vector3() }, fold: { value: 1 }, ...uniforms }, ...(clear ? GLASS : {}),
    vertexShader: /* glsl */`
      ${D}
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
      }`,
    fragmentShader: /* glsl */`
      ${D}
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${OUT}
      uniform float power; uniform vec4 beamP; uniform vec3 beamD; uniform float time, flash, gain, outside, studio, powder; uniform vec3 camPosW; uniform vec4 cut, torch; uniform vec2 hs; uniform sampler2D tPaper, tMir[2], tFloor; uniform vec4 mirO[2], mirU[2], mirV[2]; uniform mat4 floorM; uniform float floorK;
      varying vec3 vP, vN, vW, vNo; varying vec2 vUv, vL; varying float vTone, vAO, vZ; flat varying float vMat, vId;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      float fbm(vec2 p){ return vn(p) * .55 + vn(p * 2.1) * .3 + vn(p * 4.3) * .15; }
      float ln(float x, float w){ float a = fwidth(x); float f = abs(fract(x) - .5); return a > .5 ? 0. : smoothstep(.5 - w - a, .5 - w + a * .2 + 1e-4, f) * smoothstep(.5, .2, a); }
      float disc(vec2 p, float r){ float d = length(p) - r, a = fwidth(d); return smoothstep(a, -a, d); }
      float rainOn(vec2 p){ float v = 0.; for (int i = 0; i < 3; i++) { float k = 3. + float(i) * 2.3; vec2 q = p * vec2(k * 4., k * .55); q.y += time * (1.5 + float(i) * .4) + hash(vec2(floor(q.x), float(i))) * 9.; float h = hash(floor(q)); v += step(.62, h) * smoothstep(.12, .0, abs(fract(q.x) - .5)) * smoothstep(.0, .3, fract(q.y)) * smoothstep(.75, .3, fract(q.y)) * .5; } return v; }
      float sm(float d, float w){ float a = max(w, fwidth(d)); return smoothstep(a, -a, d); }
      /* a damask bloom inside one staggered repeat, with curling leaves around it */
      float damask(vec2 p){ vec2 c = p; c.x += .5 * mod(floor(c.y), 2.); vec2 f = fract(c) - .5; f.y *= 1.25; vec2 g = vec2(abs(f.x), f.y); float a = atan(g.x, g.y + .02), r = length(g * vec2(1.15, 1.)); float v = sm(r - .20 - .085 * cos(a * 5.), .008) - sm(r - .125 - .05 * cos(a * 5.), .008) + sm(r - .055, .008); float lf = sm(length((g - vec2(.29, -.22)) * mat2(.8, .6, -.6, .8) * vec2(1., 2.5)) - .13, .008), l2 = sm(length((g - vec2(.13, .42)) * mat2(.6, -.8, .8, .6) * vec2(1., 2.7)) - .12, .008); float st = sm(abs(g.x - .40 - .07 * sin(f.y * 6.283)) - .012, .006); return clamp(v + lf + l2 + st, 0., 1.); }
      /* what the storm looks like through a pane: sky, moon, hills and garden follow the view direction; water runs down the glass */
      vec3 through(vec2 p, vec3 d){
        float el = d.y / max(.05, length(d.xz)), az = atan(d.x, d.z); vec2 q = vec2(az * 2.2, el * 3.); float cl = fbm(q * vec2(1.3, 2.6) + vec2(time * .02, 0.)); float sky = .13 + .16 * smoothstep(-.1, .9, el) + .20 * smoothstep(.45, .75, cl);
        vec2 mo = vec2(sin(az * 1.0 - 2.75), el - .62); float md = length(mo * vec2(1., 1.)); sky += .30 * smoothstep(.55, .0, md) + .55 * sm(md - .075, .01) * smoothstep(.72, .45, cl);
        float hill = .10 + .07 * sin(az * 5.) + .04 * sin(az * 13. + 1.); sky = mix(sky, .10, sm(el - hill, .01)); float tree = .02 + .10 * vn(vec2(az * 9., 3.)) + .07 * vn(vec2(az * 31., 5.)) + .03 * vn(vec2(az * 90., 9.)); sky = mix(sky, .035, sm(el - tree, .008)); sky += flash * (.55 * smoothstep(-.05, .5, el) + .12);
        float rn = 0.; for (int i = 0; i < 2; i++) { float k = 34. + float(i) * 30.; vec2 g = vec2(az * k + el * 2.5, el * k * .16 + time * (3.4 - float(i))); float h = hash(vec2(floor(g.x), floor(g.y + hash(vec2(floor(g.x), 2.)) * 7.))); rn += step(.74, h) * smoothstep(.10, .02, abs(fract(g.x) - .5)) * .12; }
        float dr = 0., li = 0.; for (int i = 0; i < 2; i++) { float k = 15. + float(i) * 13.; vec2 g = p * k, id = floor(g), f = fract(g) - .5; vec2 o = vec2(hash(id), hash(id + 7.)) - .5; float on = step(.58, hash(id + 3.)), rr = .10 + .13 * hash(id + 5.); vec2 e = f - o * .45; float l = length(e * vec2(1., .82)); dr = max(dr, on * sm(l - rr, .02)); li = max(li, on * sm(length(e - vec2(-.3, .35) * rr) - rr * .30, .02)); }
        float col = floor(p.x * 9.), wx = fract(p.x * 9. + .16 * sin(p.y * 9. + col * 3.)) - .5, ph = fract(p.y * .42 + time * (.05 + .07 * hash(vec2(col, 1.))) + hash(vec2(col, 4.))); float run = step(.45, hash(vec2(col, 8.))) * smoothstep(.0, .03, ph) * smoothstep(.42, .05, ph); float trail = run * smoothstep(.075, .02, abs(wx));
        float t = sky + rn + trail * .10; t = mix(t, t * .55 + .10, dr * .8) + li * .38; return vec3(t, dr, li);
      }
      void main(){
        int m = int(vMat + .5); vec3 n = normalize(vN), no = normalize(vNo), V = normalize(camPosW - vW); if (dot(n, V) < 0.) { n = -n; }
        if (outside < .5) { vec2 c = camPosW.xz, l = hs - .50; if (c.x > hs.x && vW.x > l.x || c.x < -hs.x && vW.x < -l.x || c.y > hs.y && vW.z > l.y || c.y < -hs.y && vW.z < -l.y) discard; }
        if (cut.w < 0. && vZ < -cut.w && vP.y > .22) discard;
        if (cut.w > 0. && vZ < cut.w - .45 && m != E_NIGHT) { float d = length((gl_FragCoord.xy - cut.xy) * vec2(1., .62)); if (d < cut.z * .8) discard; }
        vec3 an = abs(no); vec2 q = an.y > .7 ? vP.xz : an.x > an.z ? vec2(vP.z, vP.y) : vP.xy; float near = smoothstep(7., 1.2, vZ);
        float lampK = 0., see = 1., alb = .55, spec = 0., ink = 0., ramp = 0., glow = 0., w0 = 1., shine = 0.; vec3 H = normalize(V + vec3(.2, .9, .3)); float nh = max(dot(n, H), 0.), fr = pow(1. - max(dot(n, V), 0.), 3.);
        if (m == E_PLASTER) { alb = .74 - .10 * fbm(q * 2.4); if (outside < .5) alb -= .05 * vn(q * 30.) * near; else alb = .86 - .20 * fbm(q * vec2(1.2, .5)) - .06 * vn(q * 14.); }
        else if (m == E_PAPER) { vec2 c = q * vec2(3.2, 2.2); float st = mod(floor(q.x * 6.4), 2.); c.y += .5 * mod(floor(c.x), 2.); vec2 f = fract(c) - .5; float a = atan(f.y, f.x), r = length(f * vec2(1., 1.45)); float mot = max(smoothstep(.02, -.02, r - .20 - .07 * cos(a * 6.)) - smoothstep(.02, -.02, r - .10 - .04 * cos(a * 6. + 3.14)), smoothstep(.02, -.01, length(f - vec2(.0, .36)) - .035)); alb = .37 + .07 * st; ramp = 4.; float sl = sm(abs(fract(q.x * 6.4) - .5) - .47, .01); alb -= .05 * (1. - sl); if (mot > .5) { ramp = 5.; alb = .70; } }
        else if (m == E_FLORAL) { vec2 c = q * 2.6; c.x += .5 * mod(floor(c.y), 2.); vec2 id = floor(c), f = fract(c) - .5; f += .10 * (vec2(hash(id), hash(id + 9.)) - .5); float a = atan(f.y, f.x), r = length(f); float pet = smoothstep(.02, -.02, r - .15 - .045 * abs(cos(a * 2.5))), ctr = disc(f, .045); float leaf = smoothstep(.02, -.02, length(vec2(f.x * 1.0 + f.y * .5, f.y + .24) * vec2(1., 2.6)) - .11); float st = mod(floor(q.x * 5.2), 2.); alb = .74 + .08 * st; ramp = 6.; float l2 = sm(length(vec2(f.x - f.y * .5 - .06, f.y - .20) * vec2(1., 2.6)) - .10, .01), bud = sm(length(f - vec2(.24, -.20)) - .04, .008); if (max(leaf, l2) > .5) { ramp = 4.; alb = .50; } if (bud > .5) { ramp = 3.; alb = .62; } if (pet > .5) { ramp = 3.; alb = .74 - .26 * sm(r - .085 - .02 * abs(cos(a * 2.5 + .8)), .008); } if (ctr > .5) { ramp = 5.; alb = .8; } }
        else if (m == E_WOOD || m == E_DARKWOOD) { vec2 g = an.y > .7 ? (vP.xz) : q; float along = an.y > .7 ? g.x : (hash(vec2(vId, 3.)) > .5 ? g.y : g.x), ac = an.y > .7 ? g.y : (along == g.y ? g.x : g.y); float gr = vn(vec2(ac * 60., along * 2.5 + vId)) * .5 + vn(vec2(ac * 190., along * 5.)) * .3 + .3 * sin(ac * 70. + vn(vec2(along * 3., ac * 5. + vId)) * 8.) ; alb = (m == E_WOOD ? .40 : .235) * (1. + (gr - .4) * .55 * mix(.3, 1., near)); spec = (m == E_WOOD ? .10 : .20) * pow(nh, 22.) + .10 * fr; }
        else if (m == E_PARQUET) { vec2 c = mat2(.7071, -.7071, .7071, .7071) * vP.xz * 5.6; float k = floor(c.x) + floor(c.y); vec2 f; float bid; float md = mod(floor(c.x) - floor(c.y), 4.); // herringbone
          vec2 i = floor(c); float t = mod(i.x + i.y * 1., 4.); bool hz = mod(i.x - i.y, 4.) < 2.; vec2 o = hz ? vec2(mod(i.x - i.y, 4.), 0.) : vec2(0., 3. - mod(i.x - i.y, 4.)); vec2 b0 = i - (hz ? vec2(o.x, 0.) : vec2(0., 1. - (3. - mod(i.x - i.y, 4.)))); vec2 l = c - b0; bid = hash(b0 + (hz ? .3 : .7)); vec2 e = hz ? vec2(l.x / 2., l.y) : vec2(l.y / 2., l.x); float aw = fwidth(c.x) + .01; float gap = 1. - smoothstep(0., .05 + aw, min(min(e.x * 2., (1. - e.x) * 2.), min(e.y, 1. - e.y))); alb = .30 + .22 * bid + .08 * vn(vec2(e.x * 5. + bid * 40., e.y * 26.)); alb *= 1. - gap * .7 * smoothstep(.6, .1, aw); if (outside < .5) { vec2 e2 = hs - abs(vP.xz); float bd = min(e2.x, e2.y); if (bd < .46) { float al = e2.x < e2.y ? vP.z : vP.x, bw = bd < .30 ? floor(bd / .15) : 9.; alb = .34 + .10 * hash(vec2(floor(al * .8 + bw * .37), bw)) + .06 * vn(vec2(al * 5., bd * 90.)); if (bd > .30) alb = bd > .33 && bd < .43 ? (abs(fract(al * 5.) - .5) + abs(bd - .38) * 7. < .34 ? .62 : .15) : .46; alb *= 1. - .5 * sm(abs(fract(bd / .15) - .0) * .15 - .003, .003) * step(bd, .30); } } spec = .34 * pow(nh, 30.) + .30 * fr; ramp = 0.; }
        else if (m == E_CHECKER) { vec2 c = vP.xz / .62; float ck = mod(floor(c.x) + floor(c.y), 2.); vec2 f = fract(c); float vein = smoothstep(.06, .0, abs(fbm(vP.xz * 3.1 + ck * 9.) - .5)) ; alb = ck > .5 ? .86 - .16 * vein : .16 + .16 * vein; float dd = max(abs(f.x - .5), abs(f.y - .5)); alb *= 1. - .6 * smoothstep(.485, .5, dd); if (outside < .5) { vec2 e2 = hs - abs(vP.xz); float bd = min(e2.x, e2.y); if (bd < .40 && bd > 0.) { alb = bd < .30 ? .50 + .12 * vein + .06 * vn(vP.xz * 5.) : .13; alb *= 1. - .5 * sm(abs(bd - .30) - .003, .003); } } spec = .5 * pow(nh, 40.) + .34 * fr; }
        else if (m == E_TILE) { vec2 c = vP.xz / .34; float ck = mod(floor(c.x) + floor(c.y), 2.); vec2 f = fract(c) - .5; float d1 = abs(f.x) + abs(f.y); alb = .74 - .36 * step(d1, .24) + .30 * step(d1, .12) - .26 * step(.62, d1); alb *= 1. - .5 * smoothstep(.47, .5, max(abs(f.x), abs(f.y))); spec = .3 * pow(nh, 30.) + .2 * fr; ramp = 0.; }
        else if (m == E_STONE) { alb = .66 - .22 * fbm(q * 4.) - .10 * vn(q * 40.) * near; if (an.y > .7 && outside < .5 && vP.y < .02) { vec2 c = vP.xz / vec2(.9, .6); c.x += .5 * mod(floor(c.y), 2.); vec2 f = abs(fract(c) - .5); alb *= (.78 + .3 * hash(floor(c))) * (1. - .65 * smoothstep(.47, .495, max(f.x, f.y))); spec = .16 * pow(nh, 16.) + .16 * fr; } }
        else if (m == E_DAMASK) { float d = damask(q * vec2(2.3, 1.75)); alb = .30 + .20 * d + .03 * vn(q * vec2(160., 20.)) * near; ramp = 14.; }
        else if (m == E_GILT) { vec2 c = q * vec2(1.9, 1.45); float d = damask(c), st = mod(floor(q.x * 3.8), 2.); alb = .62 + .05 * st + .16 * d; ramp = d > .5 ? 5. : 15.; if (d > .5) alb = .66; }
        else if (m == E_BOISERIE) { alb = .80 - .05 * vn(q * vec2(9., 60.)) * near; ramp = 6.; spec = .10 * pow(nh, 20.) + .06 * fr; }
        else if (m == E_PLANKS) { float row = floor(vP.x / .165), al = vP.z + hash(vec2(row, 2.)) * 1.7; vec2 id = vec2(row, floor(al / 1.7)); vec2 f = vec2(fract(vP.x / .165), fract(al / 1.7)); float gr = vn(vec2(vP.x * 70., al * 3. + row * 7.)) * .6 + vn(vec2(vP.x * 190., al * 7.)) * .4; alb = .36 + .14 * hash(id) + .13 * (gr - .5); float g = max(sm(min(f.x, 1. - f.x) * .165 - .003, .002), sm(min(f.y, 1. - f.y) * 1.7 - .003, .002)); alb *= 1. - .7 * g; spec = .24 * pow(nh, 26.) + .22 * fr; }
        else if (m == E_TERRACOTTA) { vec2 c = vP.xz / .30; c.x += .5 * mod(floor(c.y), 2.); vec2 id = floor(c), f = abs(fract(c) - .5); float wet = smoothstep(.52, .66, fbm(vP.xz * .9 + 4.)); alb = (.38 + .15 * hash(id) + .08 * vn(vP.xz * 22.)) * (1. - .60 * smoothstep(.462, .488, max(f.x, f.y))); ramp = 2.; if (hash(id + 11.) > .90) { ramp = 14.; alb = .60; } alb *= mix(.95, .62, wet); spec = (.12 + .6 * wet) * pow(nh, 26.) + (.10 + .45 * wet) * fr; }
        else if (m == E_AZULEJO) { vec2 c = q / .17; vec2 id = floor(c), f = fract(c) - .5; float r = length(f), a = atan(f.y, f.x); float mo = sm(r - .27 - .08 * cos(a * 4.), .01) - sm(r - .14 - .05 * cos(a * 4. + 3.14), .01) + sm(r - .05, .01); vec2 k = abs(f) - .5; mo = clamp(mo + sm(abs(length(k) - .20) - .025, .01) + sm(length(k) - .08, .01), 0., 1.); alb = .94 - .55 * mo - .04 * hash(id); ramp = mo > .5 ? 7. : 6.; alb *= 1. - .45 * smoothstep(.478, .496, max(abs(f.x), abs(f.y))); spec = .45 * pow(nh, 30.) + .12 * fr; }
        else if (m == E_DYE) { float k = floor(vTone + .005), l = vTone - k; ramp = k < .5 ? 14. : k < 1.5 ? 2. : k < 2.5 ? 3. : k < 3.5 ? 4. : k < 4.5 ? 5. : k < 5.5 ? 6. : k < 6.5 ? 15. : 16.; alb = .16 + .80 * l; w0 = 1. / max(vTone, .05); spec = .08 * fr; }
        else if (m == E_STRAW) { vec2 c = q * 34.; float w = abs(sin(c.x * 3.1416)) * step(.5, fract((floor(c.x) + floor(c.y)) * .5)) + abs(sin(c.y * 3.1416)) * step(fract((floor(c.x) + floor(c.y)) * .5), .25); alb = .50 + .22 * w * near; ramp = 15.; }
        else if (m == E_BEAM) { see = vTone * .17 * (1. - vUv.x) * smoothstep(0., .12, vUv.x) * smoothstep(0., .3, vUv.y) * smoothstep(1., .7, vUv.y) * smoothstep(.5, 1.6, vZ) * (1. + 2. * flash); alb = 0.; glow = .74; ramp = 7.; }
        else if (m == E_COBBLE) { vec2 c = vP.xz * vec2(4.2, 5.6); c.x += .5 * mod(floor(c.y), 2.) + .08 * sin(vP.z * 9.); vec2 f = abs(fract(c) - .5) * 2.; float d = max(pow(f.x, 3.), pow(f.y, 2.4)); alb = (.34 + .36 * hash(floor(c))) * (1. - .85 * smoothstep(.70, .95, d)); spec = .55 * pow(nh, 14.) * (1. - d) + .3 * fr;
          float lie = fbm(vP.xz * .62 + 3.7), pool = smoothstep(.520, .560, lie + .035 * (.5 - d)); alb *= .40; spec *= .6; // water lies where the stones dip
          { vec2 g = vec2(0.); for (int i = 0; i < 2; i++) { vec2 u = vP.xz * (5.5 + 2.3 * float(i)) + float(i) * 3.3, id = floor(u), f = fract(u) - .5; float h = hash(id + float(i)), T = time * (.9 + .5 * h) + h * 9., c = floor(T); f -= (vec2(hash(id + c), hash(id - c)) - .5) * .5; T = fract(T); float r = length(f); g += f / (r + .02) * sin((r - T * .5) * 46.) * exp(-pow((r - T * .45) * 11., 2.)) * (1. - T); }
            vec3 wn = normalize(mix(vec3((hash(floor(c)) - .5) * .10 + (fract(c.x) - .5) * .12, 1., (hash(floor(c) + 5.) - .5) * .10 + (fract(c.y) - .5) * .12), vec3(g.x * .13, 1., g.y * .13), pool)), R = reflect(-V, wn); float w = .035 + .10 * smoothstep(.0, .8, R.y) + flash * .5, lamp = 0.; // it gives back the sky and the lit house
            if (R.z < -.02) { vec3 h = vW + R * ((-4.3 - vW.z) / R.z); for (int i = 0; i < 6; i++) { vec2 c = i == 0 ? vec2(2.6, 2.1) : i == 1 ? vec2(0., 5.75) : i == 2 ? vec2(-2.6, 2.1) : i == 3 ? vec2(4.9, 2.1) : i == 4 ? vec2(2.6, 5.75) : vec2(0., 1.3), s = i == 5 ? vec2(.6, 1.2) : vec2(.48, .74); vec2 e = smoothstep(s + .10, s - .05, abs(h.xy - c)); float bars = 1. - .5 * step(abs(h.x - c.x), .04); lamp += e.x * e.y * bars; } float wall = step(h.y, 9.) * step(0., h.y) * step(abs(h.x), 11.); w = mix(w, .045, wall * .6); }
            float F = .30 + .70 * pow(1. - max(dot(V, vec3(0., 1., 0.)), 0.), 2.); glow = mix(.30 * (1. - d), 1., pool) * (w * F * 1.7 + lamp * F * .74); alb *= 1. - .84 * pool; spec *= 1. - pool; lampK = lamp * F * mix(.35, 1., pool); } }
        else if (m == E_GRASS) { alb = .10 + .10 * vn(vP.xz * 26.) + .08 * vn(vP.xz * vec2(60., 14.)); ramp = 4.; }
        else if (m == E_BRICK) { vec2 c = q * vec2(5., 11.); c.x += .5 * mod(floor(c.y), 2.); vec2 f = abs(fract(c) - .5); alb = (.40 + .16 * hash(floor(c))) * (1. - .5 * step(.44, max(f.x * .96, f.y))); ramp = 2.; if (vId > 0. && an.y > .9) alb *= .8; alb *= .8; }
        else if (m == E_ROOF) { vec2 c = vec2(vP.x * 4., vP.y * 5.2); float f = abs(fract(c.x) - .5) * 2.; float r = fract(c.y); alb = (.52 - .26 * f) * (.62 + .38 * smoothstep(0., .25, r)) * (.85 + .3 * hash(floor(c))); ramp = 2.; alb *= .75; spec = .25 * pow(nh, 12.) * (1. - f); }
        else if (m == E_RUG) { vec2 u = vUv; vec2 e = min(u, 1. - u) * vec2(4.3, 3.); float d = min(e.x, e.y); vec2 p = (u - .5) * vec2(4.3, 3.); float a = atan(p.y, p.x), r = length(p * vec2(.78, 1.1)); vec2 sp = vec2(d == e.y ? p.x : p.y, d); float med = smoothstep(.03, -.03, r - .62 - .10 * cos(a * 8.)) ; float med2 = smoothstep(.03, -.03, r - .40 - .08 * cos(a * 8. + 3.14)), med3 = smoothstep(.03, -.03, r - .20 - .05 * cos(a * 8.)); vec2 cc = p * 5.; cc.x += .5 * mod(floor(cc.y), 2.); vec2 cf = fract(cc) - .5; float fl = smoothstep(.02, -.02, length(cf) - .20 - .07 * cos(atan(cf.y, cf.x) * 5.)) - disc(cf, .07); alb = .34 + .16 * fl * (1. - med); ramp = 3.; if (fl > .5) { ramp = 5.; alb = .46; } alb = mix(alb, .66, med); if (med > .5) ramp = 5.; if (med2 > .5) { alb = .34; ramp = 14.; } if (med3 > .5) { alb = .82; ramp = 6.; } if (d < .46) { vec2 bc = vec2(sp.x * 4., d / .46 * 2.); vec2 bf = vec2(fract(bc.x) - .5, (d - .24) * 4.); float b = smoothstep(.02, -.02, length(bf) - .28 - .08 * cos(atan(bf.y, bf.x) * 6.)) - disc(bf, .09); alb = .30; ramp = 14.; if (b > .5) { ramp = mod(floor(bc.x), 2.) < .5 ? 5. : 3.; alb = .62; } if (d < .07 || d > .40) { alb = .70; ramp = 5.; } if (d < .03 || d > .43) { alb = .30; ramp = 3.; } } alb *= 1. - .20 * vn(vP.xz * vec2(190., 60.)) * near; if (vTone > 3.) { float land = smoothstep(.50, .53, fbm(vUv * vec2(9., 6.) + 3.)); alb = .50 + .30 * land - .3 * max(ln(vUv.x * 18., .03), ln(vUv.y * 10., .03)); ramp = 5.; w0 = 1. / vTone; } }
        else if (m == E_RUNNER) { float ex = an.x > .7 ? 1. : 0.; float d = min(min(vUv.x, 1. - vUv.x), 1.) * 1.9; bool st = vUv.x == 0. && vUv.y == 0.; if (st) d = .60 - abs(vP.x); float bd = smoothstep(.02, .01, abs(d - .14)) + smoothstep(.02, .01, abs(d - .08)); vec2 c = vP.xz * vec2(4., 3.2); if (st && an.z > .5) c = vP.xy * vec2(4., 3.2); vec2 f = abs(fract(c) - .5); float di = f.x + f.y; alb = .42 + .15 * step(di, .30) - .18 * step(di, .14) + .4 * clamp(bd, 0., 1.); ramp = 3.; alb *= 1. - .15 * vn(vP.xz * 160.) * near; }
        else if (m == E_LEATHER) { alb = .34 - .10 * vn(q * 90.) * near - .08 * fbm(q * 9.); ramp = 3.; spec = .34 * pow(nh, 14.) + .14 * fr; }
        else if (m == E_VELVET) { alb = .42 - .08 * vn(q * 120.) * near; ramp = 3.; spec = .26 * pow(1. - max(dot(n, V), 0.), 2.); }
        else if (m == E_CLOTH) { alb = .92 - .05 * vn(q * 150.) * near; ramp = 6.; }
        else if (m == E_LACE) { vec2 c = q * vec2(13., 11.); c.x += .5 * mod(floor(c.y), 2.); vec2 f = fract(c) - .5; float a = atan(f.y, f.x), r = length(f); float fl = sm(r - .24 - .07 * cos(a * 6.), .03) - sm(r - .09, .03); vec2 g = abs(fract(q * 92.) - .5); float net = smoothstep(.22, .44, max(g.x, g.y)) * smoothstep(.55, .15, fwidth(q.x * 92.)) + .5 * smoothstep(.15, .55, fwidth(q.x * 92.)); float dens = smoothstep(.7, .15, fwidth(c.x)); see = .50 + .16 * net + .28 * fl * dens; alb = .95 + .05 * fl; ramp = 6.; glow = .20 + .10 * vAO + .12 * fl * dens; }
        else if (m == E_METAL) { alb = .50; spec = .8 * pow(nh, 24.) + .35 * fr + .16 * smoothstep(.3, .7, fract(n.y * 1.5 + n.x)); }
        else if (m == E_GOLD) { alb = .60; ramp = 5.; spec = .75 * pow(nh, 20.) + .30 * fr; }
        else if (m == E_COPPER) { alb = .58; ramp = 2.; spec = .75 * pow(nh, 18.) + .30 * fr; }
        else if (m == E_IRON) { alb = .17; spec = .42 * pow(nh, 14.) + .16 * fr; if (outside < .5 && vTone > 1.05 && vTone < 1.45) alb = .22; }
        else if (m == E_GLASS) { see = clamp(.10 + .75 * fr + pow(nh, 30.), 0., .92); alb = .75; ramp = 7.; spec = .7 * pow(nh, 30.) + .3; glow = .22 + .30 * fr; }
        else if (m == E_GEM) { alb = .60; ramp = 7.; vec3 fn = normalize(cross(dFdx(vW), dFdy(vW))); if (studio > .5) { vec3 r = reflect(-V, n); alb = .10 + .16 * (.5 + .5 * sin(dot(r, vec3(7.1, 4.3, 5.9)))) + .10 * step(.6, fract(dot(r, vec3(2.3, 3.1, 1.7)))); } float s = fract(dot(fn, vec3(3.1, 5.7, 2.3)) + dot(V, vec3(1.7, .9, 2.1)) * 1.6); spec = .55 * smoothstep(.55, .95, s) + .4 * step(.93, s); if (vId > 0. && vP.y > 1.0 && outside < .5 && vUv.y > 0.) { vec2 c = vUv * vec2(3., 6.); vec2 f = fract(c) - .5; float r2 = abs(f.x) + abs(f.y); ramp = mod(floor(c.x) + floor(c.y), 3.) + 2.; alb = .7 + .2 * step(r2, .3); ink = smoothstep(.05, .0, abs(r2 - .42)) * .9; glow = .35; } }
        else if (m == E_BOOK) { float h = hash(vec2(vId, floor(vP.x * 61.) + floor(vP.z * 61.) * 7.)); alb = .46 - .1 * vn(q * 60.); ramp = floor(mod(vTone * 37. + floor(vId * .5), 5.)); ramp = ramp == 1. ? 3. : ramp; if (outside > .5) { ramp = 7.; alb = .36; } }
        else if (m == E_TEX) { vec4 t = texture2D(tPaper, vUv); alb = t.r * 1.04; ramp = floor(t.g * 8. + .1); if (t.a < .5) discard; w0 = 1.; }
        else if (m == E_LEAF) { alb = .46 + .10 * vn(vP.xz * 40.); ramp = 4.; spec = .20 * pow(nh, 10.); }
        else if (m == E_BUSH) { alb = .20 + .16 * vn(q * 24.) * vn(q * 61.); ramp = 4.; }
        else if (m == E_BLOOM) { float k = floor(vTone + .01); w0 = 1. / max(vTone, .05); alb = .30 + .3 * (vTone - k); ramp = k < 1.5 ? 7. : k < 2.5 ? 3. : 0.; }
        else if (m == E_PETAL) { alb = .82; ramp = 3.; }
        else if (m == E_SOIL) { alb = .26 + .22 * vn(vP.xz * 130.) * vn(vP.xz * 60.); ramp = 6.; }
        else if (m == E_CHINA) { alb = .92; spec = .55 * pow(nh, 34.) + .10 * fr; if (outside < .5 && vTone < 1.02 && vTone > .97 && an.y < .5 && vP.y < 1.13 && vNo.x + vNo.y + vNo.z != 0. && false) { vec2 c = q / .16; vec2 f = fract(c) - .5; float r = length(f), a = atan(f.y, f.x); float mo = smoothstep(.02, -.02, r - .27 - .08 * cos(a * 4.)) - smoothstep(.02, -.02, r - .13 - .05 * cos(a * 4. + 3.14)); mo = max(mo, smoothstep(.02, -.02, length(abs(f) - .5) - .16)); alb = .92 - .52 * mo; ramp = 7.; alb *= 1. - .5 * smoothstep(.475, .495, max(abs(f.x), abs(f.y))); } }
        else if (m == E_NIGHT) { vec2 p = an.y > .6 ? vP.xz : q; if (outside > .5) { vec3 R = reflect(-V, n); glow = .09 + .13 * smoothstep(.2, .8, fbm(R.xy * 3. + 1.)) + .05 * vn(p * vec2(3., 1.)) + flash * .4; } else { vec3 d = normalize(vW - camPosW); if (an.y > .6 || n.y < -.15) { float cl = fbm(d.xz / max(.25, d.y) * 1.6 + time * .02); vec3 w = through(p, vec3(d.x, .9, d.z)); glow = .12 + .24 * smoothstep(.40, .72, cl) + w.z * .35 + w.y * .04 + flash * .6; } else glow = through(p, d).x; } emit(clamp(glow, 0., 1.), 0., 7., 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; }
        else if (m == E_LAMP) { glow = .80 * vTone + .22 * max(dot(n, V), 0.); ramp = 1.; if (outside > .5) { vec2 c = q; if (vP.z < -20.) glow = .80 + .16 * fbm(vP.xy * 1.4); else glow *= .82 + .22 * vn(c * 2.); } glow *= mix(.07, 1., power); }
        else if (m == E_FLAME) { glow = .74 + .26 * sin(time * 11. + vId) * .4 + .1; ramp = 2.; }
        else if (m == E_WATER) { float s = sin(length(vP.xz - vec2(.2, -1.35)) * 34. - time * 4.) * .5 + .5; alb = .40 + .22 * s; ramp = 7.; spec = .8 * pow(nh, 26.) + .5 * fr; if (vTone < .9) { alb = .62; ramp = 5.; spec = .35 * pow(nh, 40.); } /* spilled tea */ }
        else if (m == E_CAKE) { alb = 1.; ramp = 6.; glow = .10; }
        else if (m == E_BOTTLE) { alb = .30; ramp = 4.; spec = .9 * pow(nh, 26.) + .4 * fr; }
        else if (m == E_MIRROR) {
          for (int i = 0; i < 2; i++) { vec3 d = vW - mirO[i].xyz; vec2 a = vec2(dot(d, mirU[i].xyz) / max(mirU[i].w, .01), dot(d, mirV[i].xyz) / max(mirV[i].w, .01)); if (mirO[i].w < .5 || max(abs(a.x), abs(a.y)) > 1.02 || abs(dot(d, cross(mirU[i].xyz, mirV[i].xyz))) > .02) continue;
            vec2 u = vec2(.5 - .5 * a.x, .5 + .5 * a.y); vec3 c = i == 0 ? texture2D(tMir[0], u).rgb : texture2D(tMir[1], u).rgb; // old silvering: a touch cooler, a little worn at the rim, light sliding across the glass
            float g = d.x * mirU[i].x + d.y * .8 + d.z * mirU[i].z + dot(V, mirU[i].xyz) * .9, rim = smoothstep(.90, 1., max(abs(a.x), abs(a.y))), worn = rim * smoothstep(.45, .8, fbm(a * 7. + 3.)); c = c * vec3(.93, .97, 1.) + vec3(.012, .016, .022); c += .045 * smoothstep(.03, .0, abs(fract(g * .55) - .5) - .10) + .03 * smoothstep(.02, .0, abs(fract(g * .55) - .30) - .015); c = mix(c, c * .62 + vec3(.05, .045, .04), worn * .7); c *= 1. - powder;
            emitC(c, 0., .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; }
          vec3 R = reflect(-V, n); float s = smoothstep(.02, .0, abs(fract((R.x + R.y * .8) * 1.7) - .5) - .16); alb = .30; glow = .16 + .22 * s + .20 * smoothstep(-.2, .8, R.y); ramp = 7.; }
        else if (m == E_IVORY) { alb = .94; ramp = 6.; spec = .3 * pow(nh, 26.); }
        else if (m == E_INK) { alb = .07; spec = .5 * pow(nh, 30.); }
        else if (m == E_BALLOON) { alb = .62; ramp = vTone < .8 ? 3. : vTone > 1.2 ? 5. : 2.; w0 = 1. / max(vTone, .1); spec = .5 * pow(nh, 30.); }
        else if (m == E_CAT) { alb = .10 + .05 * vn(q * vec2(200., 60.)); spec = .25 * fr + .16 * pow(nh, 8.); }
        else if (m == E_EYE) { alb = .9; ramp = 5.; glow = .5; }
        else if (m == E_RUBBER) alb = .15;
        float sh = getShadowMask(); float warm = vL.x * mix(.42, 1., sh) * mix(.045, 1., power), cool = vL.y; if (studio > .5) { float k = max(dot(n, vec3(-.46, .62, .63)), 0.); warm = (.60 * k + .22) * mix(.5, 1., vAO); cool = (.20 * max(dot(n, vec3(.80, .10, .59)), 0.) + .16 * max(-n.y, 0.) + .22) * vAO; if (m == E_TEX) warm += .75; } float up = .5 + .5 * n.y; float amb = (.050 + .035 * up) * vAO; float I = amb + warm + cool * .85 + flash * .35 * (.4 + .6 * up) * vAO;
        I += torch.w * smoothstep(.62, .0, distance(vW, torch.xyz)) * (.35 + .65 * max(dot(n, V), 0.)); warm += torch.w * .06; if (beamP.w > .01) { vec3 q = vW - beamP.xyz; float d = length(q); q /= d; float c = dot(q, beamD), b = beamP.w * (smoothstep(.80, .93, c) * .55 + smoothstep(.93, .975, c)) * 1.6 / (1. + d * d * .22) * (.25 + .75 * max(-dot(n, q), 0.)); I += b; warm += b * .8; }
        float A = alb * vTone * w0; float t = 1. - exp(-I * A * gain * 2.6); float E = 1. - exp(-I * 2.2); if (m == E_TEX) t = A * min(1., E * 1.05); if (m == E_RUG || m == E_RUNNER || m == E_VELVET || m == E_LEATHER || m == E_PAPER || m == E_DAMASK || m == E_FLORAL || m == E_BRICK || m == E_TERRACOTTA || m == E_DYE || m == E_LEAF || m == E_BUSH || m == E_BLOOM || m == E_PETAL) { float cap = m == E_DYE ? .30 + .52 * alb : .47 + .38 * alb; t = cap * (1. - exp(-t / cap * 1.2)); } /* strong light never washes the colour out */ t += spec * E * .9 + glow; float wf = warm / (warm + cool + amb * 1.4 + flash * .2);
        wf = mix(wf, 1., clamp(lampK * 1.6, 0., 1.));
        if (powder > .01) { float d = dot(vec2(t, .0), vec2(1., 0.)); t = mix(t, d * .34, powder); ramp = powder > .5 ? 7. : ramp; wf *= 1. - powder; } /* lights down for the fingerprint powder */
        if (m == E_BEAM) t = glow;
        ${clear ? 'emitGlass(paint(clamp(t, 0., 1.), ramp, wf * .92), see); return;' : ''}
        if (floorK > 0. && outside < .5 && an.y > .7 && vW.y < .02) { // a waxed floor gives back the room, more so at a low angle
          shine = m == E_CHECKER ? 1. : m == E_PARQUET ? .85 : m == E_TILE ? .8 : m == E_PLANKS ? .8 : m == E_TERRACOTTA ? smoothstep(.50, .64, fbm(vP.xz * .9 + 4.)) : 0.;
          if (shine > 0.) { vec4 f = floorM * vec4(vW, 1.); vec2 u = f.xy / f.w + (vec2(vn(vP.xz * 7.), vn(vP.xz * 7. + 9.)) - .5) * .006; vec4 s = vec4(0.); float r = .0022 + .0022 * near; for (int i = 0; i < 6; i++) { float a = float(i) * 1.047 + .4; vec4 c = texture2D(tFloor, u + vec2(cos(a), sin(a) * 1.8) * r * (mod(float(i), 2.) + .5)); s += vec4(min(c.rgb, 1.), 1.) * step(.25, c.a); }
            if (s.a > 0.) { vec3 c = paint(clamp(t, 0., 1.), ramp, wf * .92), g = s.rgb / s.a; float k = floorK * shine * s.a / 6. * (.20 + 1.1 * fr) * (1. - .5 * ink) * (1. - powder); emitC(mix(c, g, clamp(k, 0., .62)), ink, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.); return; } } }
        emit(clamp(t, 0., 1.), ink, ramp, wf * .92, .5, (viewMatrix * vec4(n, 0.)).xyz, vZ, vId / 255.);
      }`,
  });
}
