// Üste gezen astronot: videodan pişmiş kareler (arac/gezinen.py). Hiçbir geçişte kare atlamaz, iki resim üst üste solmaz.
// Durunca adımını tamamlar (ayakların yan yana geldiği iki evreden biri), sonra gec0/gec1 kareleriyle gerçek duruşa iner; kalkışı bunun tersidir.
import { Group, Mesh, PlaneGeometry, MeshBasicMaterial, Texture, SRGBColorSpace, LinearFilter, Vector3, Vector4 } from 'three';
import resim from './doku/gezinen.webp'; import { GZN as A } from './doku/gezinen.js'; import { kis, yak } from './ortak.js';
export const EVR = [12 / A.yuru[1], 43 / A.yuru[1]]; // ayakların yan yana geldiği evreler: gec0 ve gec1 bunlara bağlanır
const ADY = 1.62, ADK = 2.62, KA = 1.85, KB = 2.3; // bir çift adımın yolu: yürüyüş, koşu; bu hızın altında koşu biter, üstünde başlar
// dönüş levhası: [kare, bakış yönü]. 0 sırtı dönük, + sağa bakıyor (derece)
const YON = [[0, 90], [8, 70], [16, 50], [24, 24], [34, 0], [44, -20], [56, -45], [66, -62], [68, -66], [76, -86], [84, -104], [87, -112], [95, -133], [99, -151], [103, -168], [106, -180]], DR = Math.PI / 180, sar = a => Math.atan2(Math.sin(a), Math.cos(a)), yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const don2 = d => { for (let i = 1; i < YON.length; i++) if (d >= YON[i][1]) { const [a, b] = YON[i - 1], [e, f] = YON[i]; return a + (e - a) * (b - d) / (b - f); } return A.don[1] - 1; };
// levha yalnız bir yarıyı taşır, öbür yarı aynasıdır; iki dikişi (sağ arka çapraz 50–62 ve tam ön) gec3 ve gec4 kareleri kapatır
export const kareYon = r => { const d = sar(r) / DR, n = A.gec3[1] - 1, e = d > 0 ? 360 - d : -d; if (d >= 50 && d <= 62) return ['gec3', (d - 50) / 12 * n, 0]; if (e >= 168 && e <= 192) return ['gec4', (e - 168) / 24 * n, 0]; return d > 62 ? ['don', don2(-d), 1] : ['don', don2(d), 0]; };
export function gezinenKur(boy) {
  const N = 2, s = boy / A.boy, g = new Group(), k = Array.from({ length: N }, () => new Vector4()), w = Array.from({ length: N }, () => new Vector3()), u = { gK: { value: k }, gW: { value: w }, gNe: { value: 0 }, gSl: { value: 0 }, gBr: { value: 1 } }, tx = new Texture(); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 2; tx.generateMipmaps = false; tx.minFilter = LinearFilter;
  const mt = new MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }), pg = new PlaneGeometry(A.w * s, A.h * s).translate(0, (A.ay - A.h / 2) * s, 0);
  // k: iki komşu karenin gözü; w: ara, ayna, ağırlık. Nefes: belden yukarısı hafifçe yükselir.
  mt.onBeforeCompile = p => { Object.assign(p.uniforms, u); p.fragmentShader = p.fragmentShader.replace('void main() {', `uniform vec4 gK[${N}];uniform vec3 gW[${N}];uniform float gNe,gSl,gBr;vec4 goz(vec2 o,vec2 k){return texture2D(map,(k+o)/vec2(${A.sut}.,${A.sat}.));}\nvoid main() {`).replace('#include <map_fragment>', `vec2 q0=vMapUv;float us=smoothstep(.42,.95,q0.y);q0.y-=us*gNe;q0.x-=us*gSl;q0=clamp(q0,.005,.995);vec4 tp=vec4(0.);for(int i=0;i<${N};i++){if(gW[i].z<.004)continue;vec2 q=vec2(mix(q0.x,1.-q0.x,gW[i].y),q0.y);vec4 a=goz(q,gK[i].xy),b=goz(q,gK[i].zw);a.rgb*=a.a;b.rgb*=b.a;tp+=mix(a,b,gW[i].x)*gW[i].z;}if(tp.a<.01)discard;diffuseColor.rgb*=tp.rgb/tp.a;diffuseColor.a*=min(1.,tp.a*gBr);`); };
  const m = new Mesh(pg, mt); m.renderOrder = 2; m.frustumCulled = false; m.visible = false; g.add(m); let yuklu = 0;
  const koy = (i, ad, f, don, ay = 0) => { const [b, n] = A[ad]; f = don ? (f % n + n) % n : kis(f, 0, n - 1); const j = Math.floor(f), a = b + j, c = b + (don ? (j + 1) % n : Math.min(n - 1, j + 1)); k[i].set(a % A.sut, A.sat - 1 - (a / A.sut | 0), c % A.sut, A.sat - 1 - (c / A.sut | 0)); w[i].x = f - j; w[i].y = ay; };
  // katmanlar: 0 gövde (duruş, dönüş, geçiş, el siperi ya da yürüyüş), 1 koşu (yalnız yürüyüşle, aynı evrede karışır)
  let hal = 0, p = 0, gi = 0, ev = EVR[0], kos = 0, k1 = 0, k2 = 0, rg = 0, selT = 0, t = 0, L = [];
  const GS = .28, SS = 1.25, o = { g, m, mt, A, hazir: 0, get ev() { return ev; }, get hal() { return hal; }, get p() { return p; }, get sel() { return selT / (GS + SS); }, get kosu() { return k2; }, get poz() { return L; },
    yukle() { if (yuklu) return; yuklu = 1; const im = new Image(), tm = () => { tx.image = im; tx.needsUpdate = true; o.hazir = 1; }; im.src = resim; im.decode().then(tm, () => { if (im.complete && im.naturalWidth) tm(); else im.onload = tm; }); /* çözülmeden gösterilmez */ },
    // hz: hız, r: gövdenin kameraya göre yönü, gok: elini siper edip göğe bakar, ist: oyuncu yürümek istiyor
    adim(dt, hz, r, gok, ist) { t += dt; m.visible = !!o.hazir; r = sar(r);
      if (hal) { // yürüyor
        kos = ist && (kos ? hz > KA : hz > KB) ? 1 : 0; k1 = yak(k1, kos, 17, dt); k2 = yak(k2, k1, 17, dt); if (!kos && k2 < .03) k1 = k2 = 0;
        const e0 = ev, d = hz / (ADY + (ADK - ADY) * k2) * dt; ev = (ev + d) % 1; rg = 0; if (!ist && !k2) EVR.forEach((f, i) => { if (hal && ((f - e0) % 1 + 1) % 1 <= d) { hal = 0; p = 1; gi = i; ev = f; } }); }
      else { if (selT > 0 && (!gok || ist)) selT = Math.max(0, selT - dt * (ist ? 3.2 : 1.6)); const hd = gok || p > 0 || (ist && Math.abs(r) < .5) ? 0 : r, f = sar(hd - rg); { const hv = kareYon(rg)[0] === 'don' ? kis(Math.abs(Math.abs(rg / DR) - 86) / 26, 0, 1) * 1.8 + 2.8 : 1.9; /* dikişte kareler atlamasın */ rg = sar(rg + kis(f * Math.min(1, dt * 14), -hv * dt, hv * dt)); } const on = Math.abs(rg) < .03;
        if (on && gok && !ist && !p) selT = Math.min(GS + SS, selT + dt); p = kis(p + (ist && on && !selT ? dt / .2 : -dt / .3), 0, 1); if (p === 1) { hal = 1; ev = EVR[gi]; k1 = k2 = kos = 0; } }
      L = []; if (hal) { L.push(['yuru', ev * A.yuru[1], 1, 0, 1 - k2]); if (k2) L.push(['kos', ev * A.kos[1], 1, 0, k2]); }
      else if (p > 0) L.push(['gec' + gi, yum(0, 1, p) * (A.gec0[1] - 1), 0, 0, 1]);
      else if (selT > 0) L.push(selT < GS ? ['gec2', selT / GS * (A.gec2[1] - 1), 0, 0, 1] : ['selam', (selT - GS) / SS * (A.selam[1] - 1), 0, 0, 1]);
      else { const [ad, kr, ay] = kareYon(rg); L.push([ad, kr, 0, ay, 1]); }
      for (let i = 0; i < N; i++) { const q = L[i]; w[i].z = q ? q[4] : 0; if (q) koy(i, q[0], q[1], q[2], q[3]); } u.gBr.value = 1 + (1 - Math.max(...L.map(q => q[4]))) * 2; // iki kare erirken beden saydamlaşmaz
      const sk = hal ? 0 : 1 - p; u.gNe.value = Math.sin(t * 1.7) * .0042 * sk; u.gSl.value = Math.sin(t * .8) * .0035 * sk; } };
  return o; }
