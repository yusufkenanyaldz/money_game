// Küp geometrileri, köşe gölgesi ve dünyanın "griden renge" gölgelendiricisi
import * as T from 'three';
export const renkU = { uO: { value: new T.Vector3() }, uR: { value: 0 }, uM: { value: 0 }, uEg: { value: new T.Vector2(.0011, 0) }, uT: { value: 0 }, uKr: { value: 0 }, uGc: { value: new T.Vector2() }, uKz: { value: new T.Vector3() }, uKo: { value: Array.from({ length: 6 }, () => new T.Vector3()) }, uDv: { value: 0 }, uDz: { value: new T.Vector2(-1e6, 1e6) }, uYp: { value: Array.from({ length: 7 }, () => new T.Vector3()) } }; // uYp: köyde boyanmış yapıların yaydığı renk (x, z, yarıçap)
// uKz: kızgın zemin (x, z, ısı). uKo: korun düşeceği yerler (x, z, parlaklık)
// uGc: gece (koyuluk, ateşböceklerinin aydınlattığı yarıçap)
// // uKr: mağara karanlığı
const EGRI = 'mvPosition.y-=uEg.x*mvPosition.z*mvPosition.z;mvPosition.x+=uEg.y*mvPosition.z*mvPosition.z;gl_Position=projectionMatrix*mvPosition;';
// pahlı küp: 6 yüz + 12 kenar + 8 köşe. uv yalnız yüzlerde dolu (numara için)
export function pahli(b = .09) {
  const P = [], N = [], U = [], h = .5, i = h - b, ek = (v, n, uv) => { const a = new T.Vector3(...v[0]), c = new T.Vector3(...v[1]).sub(a).cross(new T.Vector3(...v[2]).sub(a)); if (c.dot(new T.Vector3(...n)) < 0) { v = [...v].reverse(); if (uv) uv = [...uv].reverse(); } const L = v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]; const q = new T.Vector3(...n).normalize(); for (const j of L) { P.push(...v[j]); N.push(q.x, q.y, q.z); U.push(...(uv ? uv[j] : [-9, -9])); } };
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) { const u = a === 0 ? 2 : 0, w = a === 1 ? 2 : 1, m = (x, y) => { const v = [0, 0, 0]; v[a] = s * h; v[u] = x * i; v[w] = y * i; return v; }, n = [0, 0, 0]; n[a] = s; const f = a === 0 ? -s : a === 1 ? -1 : s, g = a === 1 ? s : 1; /* alt yüz aşağıdan bakana düz okunsun: aynalıydı */ ek([m(-1, -1), m(1, -1), m(1, 1), m(-1, 1)], n, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [(x * f + 1) / 2, (y * g + 1) / 2])); }
  for (let a = 0; a < 3; a++) { const u = (a + 1) % 3, w = (a + 2) % 3; for (const s of [-1, 1]) for (const t of [-1, 1]) { const m = (e, k) => { const v = [0, 0, 0]; v[a] = e * i; v[u] = s * (k ? h : i); v[w] = t * (k ? i : h); return v; }, n = [0, 0, 0]; n[u] = s; n[w] = t; ek([m(-1, 0), m(1, 0), m(1, 1), m(-1, 1)], n); } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) ek([[x * h, y * i, z * i], [x * i, y * h, z * i], [x * i, y * i, z * h]], [x, y, z]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); return g;
}
// küp listesinden tek parça geometri: iç yüzler atılır, köşelere gölge pişirilir
const YUZ = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], rk = new T.Color(), R2 = new Map();
const cz = h => { let v = R2.get(h); if (!v) { rk.set(h); v = [rk.r, rk.g, rk.b]; R2.set(h, v); } return v; };
export function yigin(L, s, ofs = [0, 0, 0], alt = true) {
  const M = new Map(), an = (x, y, z) => x * 40000 + y * 200 + z; for (const [x, y, z, c] of L) M.set(an(x, y, z), c);
  const P = [], N = [], C = [], I = [];
  for (const [x, y, z, c] of L) { const [r, g, b] = cz(c), t = .93 + .14 * (((x * 73 + y * 179 + z * 283) % 17 + 17) % 17) / 17;
    for (const n of YUZ) { if (M.has(an(x + n[0], y + n[1], z + n[2])) || (!alt && n[1] < 0)) continue; const a = n[0] ? 0 : n[1] ? 1 : 2, u = (a + 1) % 3, w = (a + 2) % 3, taban = P.length / 3, ao = [];
      for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const v = [x, y, z]; v[a] += n[a] * .5; v[u] += p * .5; v[w] += q * .5; P.push(v[0] * s + ofs[0], v[1] * s + ofs[1], v[2] * s + ofs[2]); N.push(...n);
        const e = [x + n[0], y + n[1], z + n[2]], A = [...e], B = [...e], D = [...e]; A[u] += p; B[w] += q; D[u] += p; D[w] += q; const i1 = M.has(an(...A)), i2 = M.has(an(...B)), i3 = M.has(an(...D)), o = i1 && i2 ? 0 : 3 - i1 - i2 - i3, k = (.55 + .15 * o) * t; ao.push(o); C.push(r * k, g * k, b * k); }
      const ters = n[a] < 0, d = ao[0] + ao[2] < ao[1] + ao[3] ? [1, 2, 3, 1, 3, 0] : [0, 1, 2, 0, 2, 3]; if (ters) d.reverse(); I.push(...d.map(q => q + taban)); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
}
// dünya malzemesi: renk dalgası henüz varmamış küpler alçı gibi gri durur, dalga gelince küp küp renklenir
export function dunyaMalz(ek = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0, ...ek });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, renkU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uEg;uniform float uDv;uniform vec2 uDz;varying vec3 vW,vN;').replace('#include <project_vertex>', '#include <project_vertex>\n{vec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;vN=normalize(mat3(instanceMatrix)*normal);\n#else\nvN=normal;\n#endif\nvW=(modelMatrix*w).xyz;vec2 dp=vW.xz;\n#ifdef USE_INSTANCING\ndp=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xz;\n#endif\nfloat ax=abs(dp.x),ov=max(0.,ax-11.5),dv=max(0.,min(ax,11.5)-6.2),on=min(0.,dp.y-uDz.x),ar=max(0.,dp.y-uDz.y),ou=ov+ar-on;mvPosition.xyz-=(viewMatrix*vec4(uDv*sign(dp.x)*ov,uDv*(dv*.45+dv*dv*.15+min(ou*5.,11.)),uDv*(on+ar),0.)).xyz;}' + EGRI /* uDv: devin sırtı, yolun iki yanı aşağı kıvrılır, sırtın dışında kalan her şey gövdenin içine toplanır */);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uO;uniform vec3 uYp[7];uniform float uR,uM,uT,uKr;uniform vec2 uGc;uniform vec3 uKz,uKo[6];varying vec3 vW,vN;float kh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}')
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec3 hc=floor((vW-vN*.05)/.75);vec3 dl=vW-uO;float ds=mix(length(dl),max(0.,-dl.z)+abs(dl.x)*.12,uM);float tk=(uR-ds)/2.2;for(int i=0;i<7;i++)if(uYp[i].z>0.)tk=max(tk,(uYp[i].z-length(vW.xz-uYp[i].xy))/2.2);tk-=kh(hc)*2.6;float bo=clamp(tk,0.,1.);float lu=dot(diffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(vec3(.80,.84,.92)*(.06+pow(lu,.62)*.74),diffuseColor.rgb,bo);diffuseColor.rgb*=1.-.55*uKr*smoothstep(12.,46.,length(vec2(dl.x*1.3,dl.z+7.)));if(uGc.x>0.){float gu=length(vec2(dl.x*1.15,dl.z+4.)),gk=smoothstep(uGc.y+9.,uGc.y*.35,gu);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.17,.22,.40),vec3(1.16,1.02,.70),gk),uGc.x);}if(vN.y>.5&&vW.y<.3){float kz=0.;if(uKz.z>0.)kz=uKz.z*smoothstep(1.35,.5,abs(vW.x-uKz.x))*smoothstep(16.,3.,abs(vW.z-uKz.y+4.))*(.75+.25*kh(hc));for(int i=0;i<6;i++)if(uKo[i].z>0.)kz=max(kz,uKo[i].z*smoothstep(1.55,1.05,length(hc.xz*.75+.37-uKo[i].xy)));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.035,.01),vec3(1.05,.30,.03),kz*kh(hc+floor(uT*5.)*.37)),clamp(kz*1.5,0.,.96));}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*exp(-pow((tk-.6)*1.6,2.))*1.1;'); };
  return m;
}
// eğrilik, sıradan malzemeye
export function egri(m) { const o = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { o.call(m, s, r); s.uniforms.uEg = renkU.uEg; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uEg;').replace('#include <project_vertex>', '#include <project_vertex>\n' + EGRI); }; return m; }
