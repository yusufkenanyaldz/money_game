// Madenin duvarı için malzeme: hazır kaya dokusu, yükseklik haritasından yürüyen gölge, oyuk karanlığı, ıslaklık
import * as T from 'three'; import kayaU from './doku/kaya.webp'; import { gur, kis } from './ortak.js'; import { EN, BOY } from './maden.js';
export const KN = 4, HX = EN * KN + 1, HY = BOY * KN + 1; // yükseklik haritası (hücre başına 4)
// döşenebilir doku: R yükseklik, G çatlak, B leke, A pütür
// doku arac/kaya.py ile pişer; açılana kadar düz gri durur
export function kayaDoku() { const t = new T.DataTexture(new Uint8Array([128, 255, 110, 128]), 1, 1); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; const g = new Image(); g.onload = () => { const n = g.width, c = document.createElement('canvas'); c.width = n; c.height = n * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(g, 0, 0); const d = x.getImageData(0, 0, n, n * 2).data, o = new Uint8Array(d.buffer, 0, n * n * 4), k = n * n * 4; for (let i = 0; i < k; i += 4) o[i + 3] = d[k + i]; t.dispose(); t.image = { data: o, width: n, height: n }; t.needsUpdate = true; }; g.src = kayaU; return t; }
export const HB = 1.9, HK = 3; // kod: (z + HB) / HK
export const GOLGE = `uniform sampler2D hT;uniform vec3 fL;uniform float uG,fR;float yk(vec2 p){return texture2D(hT,(p*${KN}.+.5)/vec2(${HX}.,${HY}.)).r*${HK}.-${HB};}
float golge(vec3 p){if(uG<.5||p.y<0.)return 1.;vec3 d=fL-p;if(dot(d,d)>fR*fR)return 1.;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453),o=0.;p.z+=.07;for(int i=0;i<14;i++){float t=(float(i)+j)/14.;t=t*t*.92+.012;vec3 q=p+d*t;if(q.z>.75)break;o=max(o,(yk(q.xy)-q.z)/(.05+t*.55));}return 1.-smoothstep(.0,.75,o)*.94;}`;
