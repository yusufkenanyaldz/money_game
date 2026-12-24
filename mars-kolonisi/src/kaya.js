// Madenin duvarı için malzeme: hazır kaya dokusu, yükseklik haritasından yürüyen gölge, oyuk karanlığı, ıslaklık
import * as T from 'three'; import kayaU from './doku/kaya.webp'; import { gur, kis } from './ortak.js'; import { EN, BOY } from './maden.js';
export const KN = 4, HX = EN * KN + 1, HY = BOY * KN + 1; // yükseklik haritası (hücre başına 4)
// döşenebilir doku: R yükseklik, G çatlak, B leke, A pütür
// doku arac/kaya.py ile pişer; açılana kadar düz gri durur
let ortakT = null; export const kayaT = () => ortakT ||= kayaDoku();
function kayaDoku() { const t = new T.DataTexture(new Uint8Array([128, 255, 110, 128]), 1, 1); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 1; t.needsUpdate = true; const g = new Image(); g.onload = () => { const n = g.width, c = document.createElement('canvas'); c.width = n; c.height = n * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(g, 0, 0); const d = x.getImageData(0, 0, n, n * 2).data, o = new Uint8Array(d.buffer, 0, n * n * 4), k = n * n * 4; for (let i = 0; i < k; i += 4) o[i + 3] = d[k + i]; t.dispose(); t.image = { data: o, width: n, height: n }; t.needsUpdate = true; }; g.src = kayaU; return t; }
// yüzey kayası (üs, kalkış vadisi, duraklar): aynı doku üç yönden, kabartma örneklenir (dFdx değil)
export const yerU = { value: 1 }; // 1: kabartmalı (Yüksek), 0: yalnız renk (Normal)
export function yerMalz(ek = {}, s = .12, guc = 1) { const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .96, metalness: 0, envMapIntensity: .35, ...ek }); m.onBeforeCompile = o => { o.uniforms.kT = { value: kayaT() }; o.uniforms.yU = yerU;
  o.vertexShader = o.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vNo=normal;\n#ifdef USE_INSTANCING\nvO=(instanceMatrix*vec4(position,1.)).xyz;vNo=normalize(mat3(instanceMatrix)*normal);\n#endif');
  // ağırlığı küçük yön hiç okunmaz; yatay zemin tek yönden geçer
  o.fragmentShader = o.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO,vNo;uniform sampler2D kT;uniform float yU;uniform mat3 normalMatrix;vec3 yG;
vec3 yP(vec2 p,float w,float uk){vec2 a=dFdx(p),b=dFdy(p);vec4 c=textureGrad(kT,p,a,b);yG.x+=((.42+c.r*.55+c.a*.3)*mix(.62,1.,c.g)*(.78+c.b*.5))*w;if(uk<.02)return vec3(0.);float h=c.r*.75+c.g*.35,e=.0025;vec4 q=textureGrad(kT,p+vec2(e,0.),a,b),r=textureGrad(kT,p+vec2(0.,e),a,b);return vec3(q.r*.75+q.g*.35-h,r.r*.75+r.g*.35-h,0.)*w*uk;}`).replace('#include <color_fragment>', `#include <color_fragment>
yG=vec3(0.);vec3 yN=normalize(vNo),yD=vec3(0.);{vec3 q=vO*${s.toFixed(4)},w=max(pow(abs(yN),vec3(4.))-.06,0.);if(yU<.5)w=w.y>.12?vec3(0.,1.,0.):w.x>w.z?vec3(1.,0.,0.):vec3(0.,0.,1.);w/=w.x+w.y+w.z;float uk=yU*smoothstep(110.,20.,length(vViewPosition));vec2 px=q.zy,py=q.xz,pz=q.xy;
if(w.y>0.){vec3 g=yP(py,w.y,uk);yD.xz+=g.xy;}if(w.x>0.){vec3 g=yP(px,w.x,uk);yD.zy+=g.xy;}if(w.z>0.){vec3 g=yP(pz,w.z,uk);yD.xy+=g.xy;}diffuseColor.rgb*=yG.x;}`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(yU>.5)normal=normalize(normal-normalMatrix*((yD-dot(yD,yN)*yN)*${(6.5 * guc).toFixed(2)}));`); }; m.customProgramCacheKey = () => 'yer' + s + guc; return m; }
export const HB = 1.9, HK = 3; // kod: (z + HB) / HK
export const GOLGE = `uniform sampler2D hT;uniform vec3 fL;uniform float uG,fR;float yk(vec2 p){return textureLod(hT,(p*${KN}.+.5)/vec2(${HX}.,${HY}.),0.).r*${HK}.-${HB};}
float golge(vec3 p){if(uG<.5||p.y<0.)return 1.;vec3 d=fL-p;if(dot(d,d)>fR*fR)return 1.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+.3*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)),o=0.;p.z+=.07;for(int i=0;i<14;i++){float t=(float(i)+j)/14.;t=t*t*.92+.012;vec3 q=p+d*t;if(q.z>.75)break;o=max(o,(yk(q.xy)-q.z)/(.05+t*.55));}return 1.-smoothstep(.0,.75,o)*.94;}`;
