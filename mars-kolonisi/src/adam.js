// Phobos'taki astronot: videodan pişmiş kareler (arac/astro.py). İki kare arasında yumuşak geçer; sola dönünce aynalanır.
import { Group, Mesh, PlaneGeometry, MeshBasicMaterial, Texture, SRGBColorSpace, Vector2, DoubleSide, CanvasTexture } from 'three';
import resim from './doku/astro.webp'; import { ASTRO as A } from './doku/astro.js'; import { kis } from './ortak.js';
const KALK = .28, INIS = 1.6, GEC = .2; // doğrulma ve iniş süresi (sn)
export function adamKur(boy = 3) {
  const s = boy / A.boy, g = new Group(), u = { k1: { value: new Vector2() }, k2: { value: new Vector2() }, ka: { value: 0 } }, tx = new Texture(); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 2;
  const mt = new MeshBasicMaterial({ map: tx, color: '#efe0d4', transparent: true, side: DoubleSide, depthWrite: false }), pg = new PlaneGeometry(A.w * s, A.h * s).translate((A.w / 2 - A.ax) * s, (A.ay - A.h / 2) * s, 0);
  mt.onBeforeCompile = p => { Object.assign(p.uniforms, u); p.fragmentShader = p.fragmentShader.replace('void main() {', `uniform vec2 k1,k2;uniform float ka;vec4 goz(vec2 k){return texture2D(map,(k+clamp(vMapUv,.004,.996))/vec2(${A.sut}.,${A.sat}.));}\nvoid main() {`).replace('#include <map_fragment>', 'vec4 a1=goz(k1),a2=goz(k2);float sa=mix(a1.a,a2.a,ka);if(sa<.01)discard;diffuseColor.rgb*=mix(a1.rgb*a1.a,a2.rgb*a2.a,ka)/sa;diffuseColor.a*=sa;'); };
  const m = new Mesh(pg, mt); m.renderOrder = 2; m.frustumCulled = false; m.visible = false; g.add(m);
  const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), d = q.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(0,0,0,.75)'); d.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = d; q.fillRect(0, 0, 64, 64); const gl = new Mesh(new PlaneGeometry(2.1, .62), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); gl.renderOrder = 1; // ayak gölgesi
  const im = new Image(); im.onload = () => { tx.image = im; tx.needsUpdate = true; o.hazir = 1; }; im.src = resim;
  const yaz = (v, i) => v.set(i % A.sut, A.sat - 1 - (i / A.sut | 0));
  // klip içinde kesirli yer: iki komşu kare ve ağırlığı
  const yer = (ad, f, don) => { const [b, n] = A[ad]; f = don ? (f % n + n) % n : kis(f, 0, n - 1); const i = Math.floor(f); return [b + i, b + (don ? (i + 1) % n : Math.min(n - 1, i + 1)), f - i]; };
  let hav = 0, hT = 0, iT = 9, guc = 0, gc = 0, dT = 0, sT = 0, son = 0, gec = 0; const o = { g, gl, m, hazir: 0, klip: '',
    sifir() { hav = hT = guc = gc = dT = sT = gec = 0; iT = 9; o.klip = ''; },
    ciz(dt, U, yh) { m.visible = !!o.hazir; g.position.set(U.x, U.y - .06, .1); g.scale.x = U.yon < 0 ? -1 : 1; const hv = U.hava > 0; if (hv && !hav) { hT = 0; } if (!hv && hav) iT = 0; hav = hv; if (hv) hT += dt; else iT += dt; gc += ((U.basili ? U.guc : 0) - gc) * Math.min(1, dt * 14); if (U.basili) { guc = U.guc; iT = 9; } dT += dt;
      const nc = A.comelme[1] - 1; let k, ad; if (hv) { if (hT < KALK) { ad = 'kalkis'; k = yer('comelme', nc * guc * (1 - hT / KALK)); } else { ad = 'sicrama'; k = yer('sicrama', (hT - KALK) * 24, 1); } } else if (U.basili || gc > .04) { ad = 'comelme'; k = yer('comelme', nc * gc); } else if (iT < (U.bitti && U.alinan === 3 && A.sevinc ? .5 : INIS)) { ad = 'inis'; k = yer('inis', iT / INIS * (A.inis[1] - 1)); dT = 0; } else if (U.bitti && U.alinan === 3 && A.sevinc) { sT = o.klip === 'sevinc' ? sT + dt : 0; ad = 'sevinc'; k = yer('sevinc', sT * 19); } else { ad = 'durus'; k = yer('durus', dT * 12, 1); }
      if (ad !== o.klip) { gec = o.klip ? GEC : 0; o.klip = ad; } if (gec > 0) { gec -= dt; const q = kis(1 - gec / GEC, 0, 1), w = q * q * (3 - 2 * q); yaz(u.k1.value, son); yaz(u.k2.value, k[0]); u.ka.value = w; } else { yaz(u.k1.value, k[0]); yaz(u.k2.value, k[1]); u.ka.value = k[2]; son = k[2] < .5 ? k[0] : k[1]; }
      o.kare = k[0]; o.isik = ad === 'sevinc' ? kis(sT * 19 / (A.sevinc[1] - 1) * 2 - 1, 0, 1) : 0; const yk = Math.max(0, U.y - yh); gl.position.set(U.x, yh + .05, .25); gl.scale.setScalar(1 + yk * .12); gl.material.opacity = kis(1 - yk / 6, 0, 1); gl.visible = yk < 8; } };
  return o; }
