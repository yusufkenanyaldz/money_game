// Üste gezen astronot: videodan pişmiş kareler (arac/gezinen.py). Altı katman ağırlıkla birbirine erir, hiçbir geçişte kare atlamaz.
// Katmanlar: duruş (yürüyüşün ayakların yan yana geldiği karesi), yürüyüş ve koşu (aynı adım evresinde), dönüş levhası, elini siper etme.
import { Group, Mesh, PlaneGeometry, MeshBasicMaterial, Texture, SRGBColorSpace, LinearFilter, Vector3, Vector4 } from 'three';
import resim from './doku/gezinen.webp'; import { GZN as A } from './doku/gezinen.js'; import { kis, yak } from './ortak.js';
export const DUR = 12 / A.yuru[1]; // ayakların yan yana olduğu evre
const ADY = 1.62, ADK = 2.62, KA = 1.85, KB = 2.3; // bir çift adımın yolu: yürüyüş, koşu; bu hızın altında koşu biter, üstünde başlar
// dönüş levhası: [kare, bakış yönü]. 0 sırtı dönük, + sağa bakıyor (derece)
const YON = [[0, 90], [8, 68], [16, 44], [24, 20], [34, 0], [44, -16], [50, -34], [56, -56], [62, -80], [66, -98], [70, -122], [74, -146], [78, -164], [85, -180]], DR = Math.PI / 180, sar = a => Math.atan2(Math.sin(a), Math.cos(a)), yum = (a, b, x) => { const t = kis((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const kareYon = r => { let d = sar(r) / DR, ay = 0; if (d > 90) { d = -d; ay = 1; } for (let i = 1; i < YON.length; i++) if (d >= YON[i][1]) { const [a, b] = YON[i - 1], [e, f] = YON[i]; return [a + (e - a) * (b - d) / (b - f), ay]; } return [A.don[1] - 1, ay]; };
export function gezinenKur(boy) {
  const N = 6, s = boy / A.boy, g = new Group(), k = Array.from({ length: N }, () => new Vector4()), w = Array.from({ length: N }, () => new Vector3()), u = { gK: { value: k }, gW: { value: w }, gNe: { value: 0 }, gSl: { value: 0 }, gBr: { value: 1 } }, tx = new Texture(); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 2; tx.generateMipmaps = false; tx.minFilter = LinearFilter;
  const mt = new MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }), pg = new PlaneGeometry(A.w * s, A.h * s).translate(0, (A.ay - A.h / 2) * s, 0);
  // k: iki komşu karenin gözü; w: ara, ayna, ağırlık. Nefes: belden yukarısı hafifçe yükselir.
  mt.onBeforeCompile = p => { Object.assign(p.uniforms, u); p.fragmentShader = p.fragmentShader.replace('void main() {', `uniform vec4 gK[${N}];uniform vec3 gW[${N}];uniform float gNe,gSl,gBr;vec4 goz(vec2 o,vec2 k){return texture2D(map,(k+o)/vec2(${A.sut}.,${A.sat}.));}\nvoid main() {`).replace('#include <map_fragment>', `vec2 q0=vMapUv;float us=smoothstep(.42,.95,q0.y);q0.y-=us*gNe;q0.x-=us*gSl;q0=clamp(q0,.005,.995);vec4 tp=vec4(0.);for(int i=0;i<${N};i++){if(gW[i].z<.004)continue;vec2 q=vec2(mix(q0.x,1.-q0.x,gW[i].y),q0.y);vec4 a=goz(q,gK[i].xy),b=goz(q,gK[i].zw);a.rgb*=a.a;b.rgb*=b.a;tp+=mix(a,b,gW[i].x)*gW[i].z;}if(tp.a<.01)discard;diffuseColor.rgb*=tp.rgb/tp.a;diffuseColor.a*=min(1.,tp.a*gBr);`); };
  const m = new Mesh(pg, mt); m.renderOrder = 2; m.frustumCulled = false; m.visible = false; g.add(m); let yuklu = 0;
  const koy = (i, ad, f, don, ay = 0) => { const [b, n] = A[ad]; f = don ? (f % n + n) % n : kis(f, 0, n - 1); const j = Math.floor(f), a = b + j, c = b + (don ? (j + 1) % n : Math.min(n - 1, j + 1)); k[i].set(a % A.sut, A.sat - 1 - (a / A.sut | 0), c % A.sut, A.sat - 1 - (c / A.sut | 0)); w[i].x = f - j; w[i].y = ay; };
  // katmanlar: 0 duruş, 1 yürüyüş, 2 koşu, 3 ve 4 dönüş (biri eski yönü eritir), 5 el siperi
  let ev = DUR, W = [1, 0, 0, 0, 0, 0], SW = W.slice(), HW = W.slice(), dA = 3, son = null, sel = 0, selT = 0, kos = 0, t = 0, don = 0; const o = { g, m, mt, hazir: 0, get ev() { return ev; }, get W() { return W; }, get don() { return don; }, get sel() { return sel; },
    yukle() { if (yuklu) return; yuklu = 1; const im = new Image(); im.onload = () => { tx.image = im; tx.needsUpdate = true; o.hazir = 1; }; im.src = resim; },
    // hz: hız, r: gövdenin kameraya göre yönü, gok: elini siper edip göğe bakar
    adim(dt, hz, r, gok) { t += dt; m.visible = !!o.hazir; kos = kos ? hz > KA ? 1 : 0 : hz > KB && W[1] > .7 ? 1 : 0; const ko = kos, yur = yum(.02, .55, hz), ad = ADY + (ADK - ADY) * W[2] / (W[1] + W[2] || 1); // ya yürür ya koşar: ikisi karışık kalmaz
     
      if (hz > .02) ev = (ev + hz / ad * dt) % 1; else if (yur <= 0 && W[1] + W[2] < .01) ev = DUR; // durup kalkarken hep aynı kareden
      const ar = Math.abs(sar(r)), dH = don ? ar > .14 ? 1 : 0 : ar > .24 && hz < .5 ? 1 : 0; /* yürürken kamera savrulsa da yürüyüş bozulmaz */ don = dH; const sH = gok && ar < .5 && hz < .1 ? 1 : 0; if (sH || sel > .02) selT = kis(selT + (sH ? dt : -dt * 1.6), 0, 1.25); sel = yak(sel, sH || selT > .45 ? 1 : 0, 9, dt);
      const [kr, ay] = kareYon(r); if (son && don && (ay !== son[1] || Math.abs(kr - son[0]) > 9) && W[dA] > .05) dA = 7 - dA; son = [kr, ay]; koy(dA, 'don', kr, 0, ay);
      const hed = [0, 0, 0, 0, 0, don ? 0 : sel]; koy(5, 'selam', selT / 1.25 * (A.selam[1] - 1), 0); hed[dA] = don; const kal = Math.max(0, 1 - don - hed[5]); hed[0] = kal * (1 - yur); hed[1] = kal * yur * (1 - ko); hed[2] = kal * yur * ko;
      let T = 0; for (let i = 0; i < N; i++) { HW[i] = yak(HW[i], hed[i], 17, dt); SW[i] = yak(SW[i], HW[i], 17, dt); /* iki kademe: geçiş yumuşak başlar, yumuşak biter */ T += SW[i]; } koy(0, 'yuru', DUR * A.yuru[1], 1); koy(1, 'yuru', ev * A.yuru[1], 1); koy(2, 'kos', ev * A.kos[1], 1);
      for (let i = 0; i < N; i++) { W[i] = SW[i] / T; w[i].z = W[i]; } u.gBr.value = 1 + (1 - Math.max(...W)) * 2; const sk = 1 - yur; // iki kare erirken beden saydamlaşmaz
      u.gNe.value = Math.sin(t * 1.7) * .0042 * sk; u.gSl.value = Math.sin(t * .8) * .0035 * sk; } };
  return o; }
