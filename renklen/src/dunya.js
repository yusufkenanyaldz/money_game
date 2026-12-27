// Dünya: küp arazi, ağaçlar, engeller, gök. Her şey aynı "griden renge" malzemesini kullanır.
import * as T from 'three'; import { yigin, dunyaMalz, renkU, egri } from './kup.js'; import { SERIT } from './kosu.js';
const G = .75, EN = 88, BOYZ = 32, UZ = G * BOYZ;
const hs = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const gr = (x, z) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hs(i, j) * (1 - u) + hs(i + 1, j) * u) * (1 - v) + (hs(i, j + 1) * (1 - u) + hs(i + 1, j + 1) * u) * v; };
// iklimler: ot, ot2, toprak, yol, yaprak tonları
export const IKLIM = [
  { ad: 'Güz ormanı', ot: '#a07a34', ot2: '#8a5a2a', top: '#5b3b26', yol: '#d8bf9a', yap: ['#d9702a', '#c2411f', '#e0a032', '#8c8f3a'], cam: '#4d6b3a', cic: '#f0c94a' },
  { ad: 'Fundalık', ot: '#7d5c8c', ot2: '#5f4a7c', top: '#4a3440', yol: '#d6c2b2', yap: ['#b0588e', '#8a4c9c', '#d2788a', '#6b7fa8'], cam: '#3f5f6e', cic: '#f3a6c8' },
  { ad: 'Yeşil vadi', ot: '#6f9a3e', ot2: '#4f7f36', top: '#5a4028', yol: '#dccb9f', yap: ['#7fae3f', '#4f8f45', '#a9bd4a', '#d8d05a'], cam: '#2f6248', cic: '#f4f0e0' },
  { ad: 'Karlı yamaç', ot: '#dfe6ee', ot2: '#c3d0de', top: '#6b625e', yol: '#a89a92', yap: ['#e9eef4', '#b5483a', '#d8dfe8', '#8fb0c4'], cam: '#456b66', cic: '#c23b34' }];
export const iklim = d => Math.floor(Math.max(0, d) / 420) % 4;
const IK = 420, karis = d => { const q = Math.max(0, d) % IK, e = q > IK - 50 ? (q - IK + 50) / 50 : 0; return e; };
const kay = (x0, x1, y0, y1, z0, z1, f) => { const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) { const c = f(x, y, z); if (c) L.push([x, y, z, c]); } return L; };
export function dunyaKur(sahne) {
  const mal = dunyaMalz(), malT = dunyaMalz(), pre = {}, C = new T.Color(), C2 = new T.Color();
  // --- hazır parçalar. Yaprak beyaza yakın, asıl rengi örnek renginden gelir; gövde ayrı parça
  const tn = (ad, L, s, ofs, kap, golge = true, ma = mal) => { const m = new T.InstancedMesh(yigin(L, s, ofs, ma !== mal), ma, kap); m.frustumCulled = false; m.castShadow = golge; m.receiveShadow = true; m.userData.i = 0; for (let i = 0; i < kap; i++) { m.setMatrixAt(i, SIF); m.setColorAt(i, BEY); } sahne.add(m); pre[ad] = m; return m; };
  const SIF = new T.Matrix4().makeScale(0, 0, 0), BEY = new T.Color('#fff'), B = '#ffffff', B2 = '#d9d9d9', r3 = (x, y, z) => hs(x * 3.1 + y * 7.7, z * 5.3 + y);
  const top = (R, ry, yk) => kay(-R, R, -ry, ry, -R, R, (x, y, z) => (x / (R + .3)) ** 2 + (y / (ry + .3)) ** 2 + (z / (R + .3)) ** 2 < 1 - r3(x, y, z) * .22 ? (r3(z, y, x) < .3 ? B2 : B) : 0).map(([x, y, z, c]) => [x, y + yk, z, c]);
  tn('yap1', [...top(4, 3, 10), ...top(2, 2, 14).map(q => [q[0] + 1, q[1], q[2], q[3]])].filter((q, i, a) => a.findIndex(w => w[0] === q[0] && w[1] === q[1] && w[2] === q[2]) === i), .4, [0, 0, 0], 90);
  tn('gov1', [...kay(-1, 0, 0, 8, -1, 0, (x, y, z) => r3(x, y, z) < .3 ? '#5d4433' : '#7a5c44'), ...kay(1, 2, 6, 6, 0, 0, () => '#7a5c44')], .4, [0, 0, 0], 90);
  { const L = []; for (let k = 0; k < 4; k++) { const R = 5 - k, y0 = 4 + k * 4; for (let y = 0; y < 4; y++) { const q = R - y * .9; L.push(...kay(-5, 5, y0 + y, y0 + y, -5, 5, (x, yy, z) => Math.hypot(x, z) < q + .3 - r3(x, yy, z) * .7 ? (y === 0 ? B2 : B) : 0)); } } L.push([0, 20, 0, B]); tn('cam', L, .36, [0, 0, 0], 90); }
  tn('camG', kay(-1, 0, 0, 4, -1, 0, () => '#5a4232'), .36, [.18, 0, .18], 90);
  tn('cali', top(3, 2, 1).filter(q => q[1] >= 0), .28, [0, 0, 0], 90); tn('ot', [[0, 0, 0, B], [0, 1, 0, B], [0, 2, 0, B], [2, 0, 1, B2], [2, 1, 1, B2], [-1, 0, 2, B], [-1, 1, 2, B], [1, 0, -2, B2]], .13, [0, 0, 0], 380, false);
  tn('cic', [[0, 0, 0, '#5f7a3c'], [0, 1, 0, '#5f7a3c'], [0, 2, 0, '#5f7a3c'], [0, 3, 0, B], [1, 3, 0, B], [-1, 3, 0, B], [0, 3, 1, B], [0, 3, -1, B], [0, 4, 0, '#7a4a20']], .1, [0, 0, 0], 180, false);
  tn('tas', kay(-3, 3, 0, 3, -2, 2, (x, y, z) => (x / 3.4) ** 2 + (y / 3.6) ** 2 + (z / 2.6) ** 2 < 1 - r3(x, y, z) * .25 ? (y > 1 && r3(z, x, y) < .4 ? '#8f8a80' : '#77726b') : 0), .3, [0, 0, 0], 44);
  // --- engeller
  tn('e1', [...kay(-5, 5, 0, 3, -2, 1, (x, y, z) => { const r = Math.hypot(y - 1.5, z + .5); return r > 2.05 ? 0 : Math.abs(x) === 5 ? (r < 1 ? '#d8a868' : '#b98550') : r3(x, y, z) < .25 ? '#3a271d' : '#57392a'; }), ...[[-2, 4, 0], [-1, 4, 0], [3, 4, -1]].map(q => [...q, '#6f8a3a'])], .215, [0, 0, .1], 40);
  tn('e2', kay(-3, 3, 0, 6, -3, 3, (x, y, z) => { const w = 3.6 - y * .28 - (y > 5 ? .8 : 0); return Math.hypot(x * .95, z * 1.05) < w - r3(x, y, z) * .5 ? (y === 6 && r3(z, x, y) < .6 ? '#6f8a3a' : r3(x, z, y) < .35 ? '#4b474b' : '#5e5a5e') : 0; }), .3, [0, 0, 0], 40);
  tn('e3', [...kay(-5, 5, 6, 8, 0, 1, (x, y, z) => Math.abs(x) === 5 && y === 6 ? 0 : r3(x, y, z) < .3 ? '#3a271d' : '#57392a'), ...kay(-5, 5, 9, 11, -1, 2, (x, y, z) => r3(x, y, z) < .72 - (y - 9) * .15 ? (r3(z, x, y) < .4 ? '#7a2f22' : '#a8402a') : 0), ...kay(-4, 4, 5, 5, 0, 0, (x) => x % 3 === 0 ? '#a8402a' : 0), ...[-5, 5].flatMap(x => kay(x, x, 0, 6, 0, 0, () => '#3f2b20'))], .215, [0, 0, -.1], 40);
  tn('bulut', top(6, 2, 0).concat(top(3, 2, 2).map(q => [q[0] + 2, q[1] + .0, q[2], q[3]])).filter((q, i, a) => a.findIndex(w => w[0] === q[0] && w[1] === q[1] && w[2] === q[2]) === i), 2.2, [0, 0, 0], 14, false, new T.MeshBasicMaterial({ vertexColors: true, fog: false }));
  const koy = (ad, x, y, z, ry = 0, s = 1, renk, sy) => { const m = pre[ad], i = m.userData.i++ % m.instanceMatrix.count; M.makeRotationY(ry); M.scale(V.set(s, sy || s, s)).setPosition(x, y, z); m.setMatrixAt(i, M); if (renk) m.setColorAt(i, C.set(renk).multiplyScalar(.9 + hs(x, z) * .2)); m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; return i; }, M = new T.Matrix4(), V = new T.Vector3();
  // --- gök
  const gok = new T.Mesh(new T.SphereGeometry(320, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { uB: { value: 0 } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform float uB;void main(){vec3 n=normalize(d);float h=n.y+.06;vec3 s=normalize(vec3(-.12,.085,-1.));float k=max(dot(n,s),0.);vec3 a=vec3(.93,.50,.26),b=vec3(.62,.36,.40),c=vec3(.13,.17,.30);vec3 v=mix(a,b,smoothstep(0.,.22,h));v=mix(v,c,smoothstep(.12,.7,h));v+=vec3(1.,.62,.28)*(pow(k,9.)*.42+pow(k,60.)*.5);v=mix(v,vec3(1.6,1.25,.85),smoothstep(.9975,.9981,k));float g=dot(v,vec3(.3,.5,.2));v=mix(vec3(g)*vec3(1.02,.99,.97),v,uB);gl_FragColor=vec4(v,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); gok.renderOrder = -1; sahne.add(gok);
  // uzak dağlar: kamerayla gider
  const dag = new T.Group(); { const L = []; for (let i = -70; i <= 70; i++) for (let q = 0; q < 2; q++) { const h = Math.floor(gr(i * .11 + q * 9, q * 5 + 2) * (q ? 9 : 5) + gr(i * .4, q + 8) * 2 + (q ? 1 : 0) - (i > -17 && i < 1 ? 4 : 0)); for (let y = -16; y <= h; y++) L.push([i, y, -q * 4, y > h - 2 && h > 7 ? '#e6cbbd' : q ? '#8a6a72' : '#66505c']); } const m = new T.Mesh(yigin(L, 3.1, [0, 0, 0], false), new T.MeshBasicMaterial({ vertexColors: true, fog: false })); m.position.z = -215; dag.add(m); const m2 = m.clone(); m2.position.z = 215; m2.rotation.y = Math.PI; dag.add(m2); dag.userData.m = m.material; sahne.add(dag); }
  for (let i = 0; i < 14; i++) koy('bulut', (hs(i, 1) - .5) * 260, 62 + hs(i, 2) * 34, 20 - i * 17, hs(i, 3) * 6, .5 + hs(i, 4) * .8, '#ffd9c2', .35);
  // --- arazi
  const yuk = (x, d) => { const a = Math.abs(x); if (a < 4.6) return 0; const e = a - 4.6; return Math.max(0, Math.round((Math.min(e, 5) * .12 + Math.max(0, e - 3) * .34 * gr(x * .07 + 40, d * .05) + gr(x * .22, d * .22) * Math.min(1, e / 3) * 1.6) / G * 1) ); };
  const par = [], deV = new Set(); let ilk = -3, son = -3, planD = null;
  const renk1 = (a, b, t) => { C.set(a); C2.set(b); return C.lerp(C2, t); };
  function arazi(n) { // n. parça: d = n*UZ .. (n+1)*UZ, dünya z = -d
    const d0 = n * UZ, W = EN + 2, H = new Int8Array(W * (BOYZ + 2)), id = (i, j) => (i + 1) + (j + 1) * W, dere = (planD ? planD(d0 - 2, d0 + UZ + 2) : []);
    for (let j = -1; j <= BOYZ; j++) for (let i = -1; i <= EN; i++) { const x = (i - EN / 2 + .5) * G, d = d0 + (j + .5) * G; let h = yuk(x, d); for (const q of dere) if (Math.abs(d - q - Math.sin(x * .25) * .0) < 1.13) h = -2; H[id(i, j)] = h; }
    const P = [], N = [], R = [], I = [], A = IKLIM[iklim(d0 + 12)], S = IKLIM[(iklim(d0 + 12) + 1) % 4], q4 = (v, nn, c, ao) => { const t = P.length / 3; for (let k = 0; k < 4; k++) { P.push(...v[k]); N.push(...nn); R.push(c.r * ao[k], c.g * ao[k], c.b * ao[k]); } I.push(t, t + 1, t + 2, t, t + 2, t + 3); };
    for (let j = 0; j < BOYZ; j++) for (let i = 0; i < EN; i++) { const h = H[id(i, j)], x0 = (i - EN / 2) * G, x1 = x0 + G, z0 = -(j + 1) * G, z1 = -j * G, y = h * G, x = x0 + G / 2, d = d0 + (j + .5) * G, r = hs(i * 1.3 + 5, d * 2.1), kr = karis(d), kk = r < kr ? S : A;
      const yolda = Math.abs(x) < 3.9 + (hs(Math.round(d / G), 3) - .5) * 1.1, c = renk1(h < 0 ? kk.top : yolda ? kk.yol : r < .4 ? kk.ot2 : kk.ot, h < 0 || !yolda ? kk.top : kk.top, yolda ? (hs(i, d) < .1 ? .22 : 0) : gr(x * .3, d * .3) * .25).multiplyScalar(.92 + r * .16), hh = (a, b) => H[id(i + a, j + b)] > h ? 1 : 0;
      const ao = (a, b) => { const p = hh(a, 0), q = hh(0, b), s = hh(a, b); return p && q ? .55 : 1 - .15 * (p + q + s); }; q4([[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], [0, 1, 0], c, [ao(-1, -1), ao(1, -1), ao(1, 1), ao(-1, 1)]);
      const t = new T.Color(kk.top).multiplyScalar(.85 + r * .2); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = H[id(i + a, j + b)]; for (let e = k; e < h; e++) { const ya = e * G, yb = ya + G, u = e === h - 1 && h > 0 ? c : t, g = e === k ? .62 : .9, gg = [g, g, 1, 1]; if (a) { const X = a > 0 ? x1 : x0; q4(a > 0 ? [[X, ya, z1], [X, ya, z0], [X, yb, z0], [X, yb, z1]] : [[X, ya, z0], [X, ya, z1], [X, yb, z1], [X, yb, z0]], [a, 0, 0], u, gg); } else { const Z = b > 0 ? z0 : z1; q4(b > 0 ? [[x1, ya, Z], [x0, ya, Z], [x0, yb, Z], [x1, yb, Z]] : [[x0, ya, Z], [x1, ya, Z], [x1, yb, Z], [x0, yb, Z]], [0, 0, -b], u, gg); } } } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(R, 3)); g.setIndex(I); const m = new T.Mesh(g, malT); m.position.z = -d0; m.receiveShadow = true; m.castShadow = false; m.frustumCulled = false; sahne.add(m); par.push({ n, m });
    for (const q of dere) if (q >= d0 && q < d0 + UZ) { const s = new T.Mesh(SUG, SUM); s.position.set(0, -.62, -q); sahne.add(s); par[par.length - 1].su = (par[par.length - 1].su || []).concat(s); }
    // bitkiler
    const yer = (k, a, b, f) => { for (let i = 0; i < k; i++) { const u = hs(n * 31 + i, a), w = hs(n * 17 + i * 3, b), t = hs(i * 5 + n, a + b), y = u < .5 ? -1 : 1, d = d0 + w * UZ; if (dere.some(q => Math.abs(d - q) < 2)) continue; f(y, (u * 2) % 1, d, t, IKLIM[hs(i, n + a) < karis(d) ? (iklim(d) + 1) % 4 : iklim(d)]); } }, yk = (x, d) => yuk(x, d) * G - .05;
    yer(9, 1, 2, (y, u, d, t, a) => { const x = y * (7.2 + u * 20), s = .8 + t * .55; koy('yap1', x, yk(x, d), -d, t * 6, s, a.yap[Math.floor(t * 3.99)]); koy('gov1', x, yk(x, d), -d, t * 6, s); });
    yer(9, 3, 4, (y, u, d, t, a) => { const x = y * (8 + u * 22), s = .85 + t * .75; koy('cam', x, yk(x, d), -d, t * 6, s, a.cam); koy('camG', x, yk(x, d), -d, t * 6, s); });
    yer(9, 5, 6, (y, u, d, t, a) => { const x = y * (5.4 + u * 9); koy('cali', x, yk(x, d), -d, t * 6, .7 + t * .7, a.yap[Math.floor(t * 3.99)]); });
    yer(38, 7, 8, (y, u, d, t, a) => { const x = y * (4 + u * u * 8); koy('ot', x, yk(x, d), -d, t * 6, .9 + t * .8, a.ot2); }); yer(18, 9, 10, (y, u, d, t, a) => { const x = y * (4.3 + u * 5); koy('cic', x, yk(x, d), -d, t * 6, 1 + t * .7, a.cic); });
    yer(4, 11, 12, (y, u, d, t) => { const x = y * (5.2 + u * 10); koy('tas', x, yk(x, d), -d, t * 6, .6 + t * 1.1); });
  }
  const SUG = new T.BoxGeometry(EN * G, .1, 2.3), SUM = dunyaMalz({ vertexColors: false, color: '#3f8fa6', roughness: .12, metalness: .2 });
  const enG = {}; // engel görüntüleri: anahtar -> [parça, sıra]
  const D = { gok, dag, pre,
    kur(f) { planD = f; for (const p of par) { sahne.remove(p.m); p.m.geometry.dispose(); p.su?.forEach(s => sahne.remove(s)); } par.length = 0; ilk = son = -3; for (const k in pre) if (k !== 'bulut') { const m = pre[k]; for (let i = 0; i < m.instanceMatrix.count; i++) m.setMatrixAt(i, SIF); m.instanceMatrix.needsUpdate = true; m.userData.i = 0; } for (const k in enG) delete enG[k]; D.ileri(0, 99); },
    ileri(d, en = 1) { while (son * UZ < d + 122 && en-- > 0) { arazi(son); son++; } while (par.length && (par[0].n + 1) * UZ < d - 52) { const p = par.shift(); sahne.remove(p.m); p.m.geometry.dispose(); p.su?.forEach(s => sahne.remove(s)); } },
    engel(q) { if (q.kur) return; q.kur = 1; q.L.forEach((t, i) => { if (t) enG[q.d + '/' + i] = ['e' + t, koy('e' + t, (i - 1) * SERIT, 0, -q.d, t === 2 ? hs(q.d, i) * 6 : 0, t === 2 ? .98 : 1)]; }); },
    kir(d, i) { const e = enG[d + '/' + i]; if (!e) return; pre[e[0]].setMatrixAt(e[1], SIF); pre[e[0]].instanceMatrix.needsUpdate = true; delete enG[d + '/' + i]; },
    kare(kam, renk) { gok.position.copy(kam.position); dag.position.set(kam.position.x * .9, 0, kam.position.z); pre.bulut.position.z = kam.position.z; pre.bulut.material.color.copy(dag.userData.m.color).multiplyScalar(.75 + .25 * renk); gok.material.uniforms.uB.value = renk; dag.userData.m.color.setRGB(1, .82 + .18 * renk, .8 + .2 * renk); }, sayi: () => par.length };
  return D;
}
