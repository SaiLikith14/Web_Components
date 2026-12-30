import{n as e,t}from"./index-B_JuXSaQ.js";var n=e(),r=t(),i=e=>({src:`https://images.unsplash.com/photo-${e}?w=2000&q=80&auto=format&fit=crop`,srcSet:[1200,2e3,2800].map(t=>`https://images.unsplash.com/photo-${e}?w=${t}&q=80&auto=format&fit=crop ${t}w`).join(`, `)}),a={...i(`1768257308832-f6068221eea8`),alt:`A small red house by the sea, under a mountain with its top in the clouds`,focus:.42,chimney:[.362,.692],ridge:[[0,.1],[.12,.09],[.25,.078],[.307,.123],[.35,.16],[.386,.185],[.43,.2],[.5,.204],[.55,.257],[.586,.321],[.607,.348],[.643,.37],[.686,.402],[.721,.412],[.757,.44],[.771,.466],[.814,.504],[.836,.568],[.864,.632],[.9,.675],[.943,.697],[1,.7]],shore:[[0,.787],[.2,.782],[.3,.775],[.4,.769],[.48,.761],[.482,.735],[.6,.73],[.77,.728],[1,.722]]},o={...i(`1609962526051-011a43a76ec3`),alt:`The same bay in mist, seen from the kitchen table through a window with red striped curtains`,pane:[.226,.14,.783,.705],lamp:[.565,.15]},s=`#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }`,c=`#version 300 es
precision highp float;
uniform sampler2D uOut, uIn, uMask, uType; uniform vec2 uSize, uLook, uChimney, uLamp; uniform vec4 uMapOut, uMapIn, uBox, uPane; uniform vec3 uInk;
uniform float uTime, uDpr, uCome, uGo, uBehind, uFrame, uRush; out vec4 o;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float lum(vec3 c) { return dot(c, vec3(.3, .59, .11)); }

vec3 outdoors(vec2 p) {
  vec2 uv = uMapOut.xy + p * uMapOut.zw, still = uv; float t = uTime;
  vec4 m = texture(uMask, uv); float sky = m.r, sea = m.g;
  // Nearer things move further with the pointer
  uv += uLook * mix(mix(.0075, .0125, smoothstep(.5, .8, uv.y)), .002, sky);
  float deep = clamp((uv.y - .72) / .28, 0., 1.);
  vec2 wave = vec2(0.);
  if (sea > .01) { // long swell, small chop, smaller towards the horizon
    vec2 q = vec2(uv.x * 1.5, 1. / (.06 + deep * .5)); float far = mix(.16, 1., deep);
    wave.x = (noise(vec2(q.x * 26. + t * .5, q.y * 9. + t * 1.5)) - .5) * .012 + sin(q.y * 6. + t * 1.4 + q.x * 5.) * .0022;
    wave.y = (noise(vec2(q.x * 12. - t * .4, q.y * 6. + t * 1.1)) - .5) * .008 + sin(q.x * 9. + t * .9) * .0016; wave *= far * sea;
  }
  float lod = max(0., log2(uMapOut.z * float(textureSize(uOut, 0).x) / uDpr));
  vec3 c = textureLod(uOut, uv + wave, lod).rgb;
  if (sea > .01) { float glint = noise(vec2(uv.x * 190. + t * .7, deep * 120. - t * 2.2)) * noise(vec2(uv.x * 70. - t * .5, deep * 60. + t)); c += sea * (smoothstep(.42, .8, glint) * .3 - .02); c *= 1. + sea * (noise(vec2(uv.x * 3. - t * .12, deep * 5. + t * .1)) - .5) * .22; }
  // Light from a gap in the clouds wanders over the rock
  c *= mix(1., mix(.72, 1.22, smoothstep(.34, .64, cloud(uv * vec2(2.4, 1.6) + vec2(-t * .05, t * .012)))), (1. - sky) * (1. - sea));

  // The first word stands in the sky, behind the ridge
  vec2 at = p / uSize; float up = 1. - uCome;
  vec2 one = at + vec2(0., -up * .34 + uGo * .3) + uLook * vec2(-.004, -.003);
  float w = texture(uType, one).r * mix(1., sky, uBehind) * smoothstep(0., .25, uCome) * (1. - smoothstep(.35, .8, uGo));
  float haze = smoothstep(.38, .72, cloud(uv * vec2(3., 5.) + vec2(-t * .055, t * .015)));
  c = mix(c, uInk, w * (1. - haze * .42 * uBehind));

  // Clouds pour over the ridge
  float roll = cloud(uv * vec2(3.4, 6.) + vec2(-t * .045, -t * .02) + cloud(uv * 5. + t * .03) * .7);
  float near = texture(uMask, uv + vec2(0., .0)).b; c = mix(c, vec3(.86, .87, .875), smoothstep(.36, .74, roll) * near * (.82 - w * .55));

  // The other words lie on the water and move with it
  float storm = (1. - uCome) * 7. + uGo * 9. + min(uRush, 1.) * 1.6;
  vec2 roll2 = vec2(noise(vec2(at.x * 5. + t * .3, at.y * 26. - t * 1.1)) - .5, noise(vec2(at.x * 9. - t * .5, at.y * 8. + t * .6)) - .5);
  vec2 two = at + roll2 * vec2(.0075, .012) * (1. + storm) + vec2(sin(at.y * 46. + t * 1.7) * .0009 * (1. + storm), sin(at.x * 10. - t * 1.2) * .0062 * (1. + storm * .3)) + vec2(0., uGo * -.12);
  float f = texture(uType, two).g * smoothstep(.2, .8, uCome) * (1. - smoothstep(.2, .6, uGo));
  float skin = noise(vec2(uv.x * 60. + t * .6, deep * 90. - t * 1.6));
  c = mix(c, uInk * (.9 + .22 * skin), f * (1. - smoothstep(.72, .95, skin) * .5));

  // Smoke from the house
  if (uChimney.x > 0.) {
    vec2 s = (still - uChimney) * vec2(1.5, 1.); float h = -s.y;
    if (h > 0. && h < .24) { float x = s.x - h * .42 - (noise(vec2(h * 16. - t * .55, 2.)) - .5) * h * .5, wide = .0022 + h * .11; float d = exp(-x * x / (wide * wide)) * (.45 + .75 * cloud(vec2(s.x * 40., h * 30. - t * .9))); c = mix(c, vec3(.9, .91, .92), clamp(d, 0., 1.) * smoothstep(.24, .02, h) * smoothstep(0., .004, h) * .72); }
    vec2 g = (still - uChimney - vec2(-.008, .019)) * vec2(1.5, 1.); c += vec3(1., .62, .2) * exp(-dot(g, g) * 26000.) * (.7 + .3 * noise(vec2(t * 2., 1.))) * 1.1; // a light is on
  }
  // At first there is only mist
  float mist = smoothstep(-.25, .35, cloud(at * vec2(2.4, 1.8) + vec2(t * .08, 0.)) + .62 - uCome * 1.5);
  return mix(c, vec3(.83, .845, .85), mist);
}

/** Drops that run down the glass. Returns how far they bend the view, and a glint. */
vec3 rain(vec2 q, float size, float seed) {
  vec2 g = q * vec2(1., .32) * size; float col = floor(g.x), r = hash(vec2(col, seed)); g.y -= uTime * (.12 + r * .22) * 2.2 + r * 9.;
  float row = floor(g.y), k = hash(vec2(col, row + seed)); vec2 f = fract(g) - .5; f.x -= (k - .5) * .55 + sin(q.y * size * 2. + k * 6.) * .06;
  vec2 d = vec2(f.x, f.y * 3.1); float drop = smoothstep(.17, .04, length(d)) * step(.55, k), tail = smoothstep(.07, .0, abs(f.x)) * smoothstep(-.5, 0., -f.y) * smoothstep(.5, .1, -f.y) * step(.55, k);
  return vec3(d * drop, tail * .35 + drop);
}
vec3 indoors(vec2 q, float g) { // q: 0 to 1 inside the window that is opening
  vec2 uv = uMapIn.xy + q * uMapIn.zw; float t = uTime; vec2 in01 = (uv - uPane.xy) / (uPane.zw - uPane.xy);
  float glass = step(0., in01.x) * step(in01.x, 1.) * step(0., in01.y) * step(in01.y, 1.);
  uv += uLook * mix(.004, .012, 1. - glass) * (.4 + g);
  float lod = max(0., log2(uMapIn.z * float(textureSize(uIn, 0).x) / (uBox.z * uDpr)));
  vec3 base = textureLod(uIn, uv, lod).rgb;
  if (glass > .5) {
    vec2 a = in01 * vec2(1.47, 1.); vec3 r = rain(a, 13., 3.) + rain(a + .37, 24., 8.) * .7; float open = smoothstep(.2, .4, lum(textureLod(uIn, uv, 2.).rgb));
    vec2 sway = vec2(noise(uv * 22. + t * .7) - .5, 0.) * .006 * smoothstep(.6, .66, in01.y) * smoothstep(.76, .7, in01.y); // the bay
    base = mix(base, textureLod(uIn, uv - r.xy * .055 + sway, lod).rgb, open);
    float fog = cloud(uv * vec2(4., 7.) + vec2(-t * .06, 0.)); base = mix(base, vec3(.8, .83, .85), open * smoothstep(.4, .75, fog) * smoothstep(.2, .55, in01.y) * smoothstep(.95, .6, in01.y) * .6);
    base += open * (r.z * vec3(.2, .22, .23) * .7 - abs(r.x) * .9);
  } else { // curtains move in the draught
    float red = smoothstep(.04, .2, base.r); base = mix(base, textureLod(uIn, uv + vec2(sin(uv.y * 24. + t * 1.3) * .0022 + sin(uv.y * 9. - t * .8) * .002, 0.), lod).rgb, red);
  }
  if (uLamp.x > 0.) { // someone switches on the lamp
    float on = smoothstep(.72, .76, g) * (1. - .35 * step(.5, hash(vec2(floor(t * 18.), 2.))) * smoothstep(.84, .76, g)); vec2 d = (uv - uLamp - vec2(0., .02)) * vec2(1.5, 1.);
    base += (base * vec3(2.1, 1.25, .5) * exp(-dot(d, d) * 5.) + vec3(1., .58, .2) * (exp(-dot(d, d) * vec3(22.)) * .24 + smoothstep(.17, .1, abs(d.x)) * exp(-pow((uv.y - uLamp.y - .012) / .045, 2.)) * .5)) * on * mix(1., .12, smoothstep(.4, .75, lum(base)));
  }
  base *= 1. - (uSize.x > uSize.y ? .62 * smoothstep(.74, 1., (q.y - .2) / .8 + .1) : .84 * smoothstep(.52, .76, q.y)) * g; // quiet ground for the last words
  return base;
}

void main() {
  vec2 p = gl_FragCoord.xy / uDpr; p.y = uSize.y - p.y;
  vec2 q = (p - uBox.xy) / uBox.zw, edge = max(uBox.xy - p, p - uBox.xy - uBox.zw); float d = max(edge.x, edge.y), g = uGo;
  vec3 c;
  if (d < 0.) { c = indoors(q, g); c *= 1. - .5 * exp(d / (uFrame * .9)) * (1. - g); }
  else {
    c = outdoors(p);
    if (d < uFrame) { // white painted wood
      float cut = abs(edge.x - edge.y), grain = noise(edge.x > edge.y ? p * vec2(.9, .05) : p * vec2(.05, .9)), side = edge.x > edge.y ? (p.x < uBox.x ? .95 : .84) : (p.y < uBox.y ? .8 : 1.);
      vec3 wood = vec3(.95, .945, .93) * side * (.93 + .1 * grain) * (1. - .22 * smoothstep(1.4, 0., cut)) * (1. - .22 * smoothstep(uFrame * .4, 0., abs(d - uFrame * .55)) * step(uFrame * .55, d)); c = mix(c, wood, uCome > .35 ? 1. : smoothstep(.2, .35, uCome));
    } else { vec2 s = max(uBox.xy + vec2(0., 10.) - p, p - uBox.xy - uBox.zw - vec2(0., 18.)); float sd = length(max(s - uFrame, 0.)); c *= 1. - .42 * exp(-sd / 16.) * smoothstep(.2, .5, uCome); }
  }
  if (d < 0.) c = mix(outdoors(p), c, smoothstep(.2, .45, uCome));
  vec2 v = p / uSize - .5; c *= 1. - .16 * smoothstep(.35, .75, length(v));
  o = vec4(c + (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .028, 1.);
}`,l=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),u=(e,t,n)=>e+(t-e)*n,d=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function f(e,t,n,{outside:r,inside:i}){let a=new AbortController,{signal:o}=a,f=t=>e.querySelector(t),p=f(`.ws-out > img`),m=f(`.ws-in > img`),h=f(`.ws-window`),g=f(`.ws-room`),_=f(`.ws-side`),v=e.querySelector(`.ws-top`),y=Array.from(e.querySelectorAll(`.ws-word`)),b=document.createElement(`canvas`),x=b.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(!x)return null;let S=x.createProgram();for(let[e,t]of[[x.VERTEX_SHADER,s],[x.FRAGMENT_SHADER,c]]){let n=x.createShader(e);x.shaderSource(n,t),x.compileShader(n),x.attachShader(S,n),x.deleteShader(n)}if(x.linkProgram(S),!x.getProgramParameter(S,x.LINK_STATUS))return console.error(x.getProgramInfoLog(S)||`The photos could not be drawn`),null;x.useProgram(S),x.bindVertexArray(x.createVertexArray());let C=new Map,w=e=>(C.has(e)||C.set(e,x.getUniformLocation(S,e)),C.get(e)??null),T=1,E=1,D=1,O=0,k=0,A=0,j=-1,M=-1,N=0,P=!0,F=!1,I={x:0,y:0,w:1,h:1},L={x:0,y:0,tx:0,ty:0},R=[!1,!1],z=(e,t,n)=>{x.activeTexture(x.TEXTURE0+e),x.bindTexture(x.TEXTURE_2D,B[e]),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,x.RGBA,x.UNSIGNED_BYTE,t),n&&x.generateMipmap(x.TEXTURE_2D),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,n?x.LINEAR_MIPMAP_LINEAR:x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE)},B=[0,1,2,3].map(()=>x.createTexture());[`uOut`,`uIn`,`uMask`,`uType`].forEach((e,t)=>x.uniform1i(w(e),t));let V=(t,n)=>{if(!R[n]&&t.complete&&t.naturalWidth)try{z(n,t,!0),R[n]=!0}catch{e.dispatchEvent(new Event(`ws-fail`))}};{let e=document.createElement(`canvas`);e.width=768,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,768,512),t.globalCompositeOperation=`lighter`;let n=(e,n,r)=>{t.fillStyle=r,t.beginPath(),t.moveTo(-9,n),e.forEach(([e,n],r)=>{r||t.lineTo(-9,n*512),t.lineTo(e*768,n*512)}),t.lineTo(777,e[e.length-1][1]*512),t.lineTo(777,n),t.fill()};if(r.ridge?.length){t.filter=`blur(1px)`,n(r.ridge,-9,`#f00`),t.filter=`blur(16px)`,t.strokeStyle=`#00f`,t.lineWidth=46,t.beginPath(),r.ridge.forEach(([e,n])=>t.lineTo(e*768,n*512));let e=t.createLinearGradient(0,0,768,0);e.addColorStop(0,`#00f`),e.addColorStop(.5,`#00d`),e.addColorStop(.78,`#004`),e.addColorStop(1,`#000`),t.strokeStyle=e,t.stroke()}r.shore?.length&&(t.filter=`blur(0.7px)`,n(r.shore,521,`#0f0`)),z(2,e,!1)}let H=()=>{let e=document.createElement(`canvas`);e.width=b.width,e.height=b.height;let n=e.getContext(`2d`),r=t.getBoundingClientRect();n.fillStyle=`#000`,n.fillRect(0,0,e.width,e.height),n.scale(D,D),y.forEach(e=>{let t=getComputedStyle(e),i=e.getBoundingClientRect();n.font=`${t.fontWeight} ${t.fontSize} ${t.fontFamily}`,`letterSpacing`in n&&(n.letterSpacing=t.letterSpacing),n.fillStyle=e.dataset.on===`sky`?`#f00`:`#0f0`;let a=n.measureText(e.textContent??``);n.fillText(e.textContent??``,i.left-r.left,i.top-r.top+(i.height-a.fontBoundingBoxAscent-a.fontBoundingBoxDescent)/2+a.fontBoundingBoxAscent)}),z(3,e,!0),n.fillStyle=getComputedStyle(y[0]).color,n.fillRect(0,0,4,4);let[i=0,a=0,o=0]=n.getImageData(1,1,1,1).data;x.uniform3f(w(`uInk`),i/255,a/255,o/255)},U=()=>{let e=j<0?0:A-j,t=1-(1-l(e/3.4))**2.4,n=d(l((M-.05)/.72)),a=u(I.x,0,n),o=u(I.y,0,n)+Math.sin(A*.7)*3*(1-n),s=u(I.w,T,n),c=u(I.h,E,n),[f,y,S,C]=i.pane,O=m.naturalWidth||3,k=m.naturalHeight||2,P=Math.max(T/O,E/k)*1.03,F=T/O/P,R=E/k/P,z=l((f+S)/2-F/2,0,1-F),B=l(1-R-.015,0,1-R),V=p.naturalWidth||3,H=p.naturalHeight||2,U=T/E>1,W=Math.max(T/V,E/H)*(1.045+.13*(1-t)+.55*n*n+.008*Math.sin(A*.3)),G=1/V/W,K=1/H/W,q=r.focus??.5,J=(I.x+I.w/2)/T,Y=l(q-T*G/2,0,1-T/V/Math.max(T/V,E/H)),X=U?u((1-T*G)*.5,l(J-T*G*J,0,1),n):l(Y,.004,1-T*G-.004),Z=1-E*K-.012;x.viewport(0,0,b.width,b.height),x.uniform2f(w(`uSize`),T,E),x.uniform1f(w(`uDpr`),D),x.uniform1f(w(`uTime`),A%2e3),x.uniform1f(w(`uCome`),t),x.uniform1f(w(`uGo`),n),x.uniform1f(w(`uRush`),N),x.uniform1f(w(`uBehind`),r.ridge?.length&&U?1:0),x.uniform2f(w(`uLook`),L.x,L.y),x.uniform2f(w(`uChimney`),r.chimney?.[0]??-1,r.chimney?.[1]??-1),x.uniform2f(w(`uLamp`),i.lamp?.[0]??-1,i.lamp?.[1]??-1),x.uniform4f(w(`uMapOut`),X,Z,G,K),x.uniform4f(w(`uMapIn`),u(f,z,n),u(y,B,n),u(S-f,F,n),u(C-y,R,n)),x.uniform4f(w(`uPane`),f,y,S,C),x.uniform4f(w(`uBox`),a,o,s,c),x.uniform1f(w(`uFrame`),l(I.w*.035,7,14)*(1+n*5)),x.drawArrays(x.TRIANGLES,0,3);let Q=1-l(n*5);_.style.opacity=String(Q*l((e-1.7)/.9)),_.style.transform=`translate3d(0,${(18*(1-l((e-1.7)/1.1))).toFixed(1)}px,0)`,_.style.pointerEvents=Q>.5?``:`none`,h.style.opacity=String(Q*l((e-2.2)/.8)),h.style.pointerEvents=Q>.5?``:`none`,v&&(v.dataset.over=n>.45?`room`:`sea`);let $=l((n-.86)/.14);g.style.opacity=String($),g.style.transform=`translate3d(0,${((1-$)*46).toFixed(1)}px,0)`,g.style.pointerEvents=$>.5?``:`none`},W=()=>{let t=e.getBoundingClientRect();return l(-t.top/Math.max(1,t.height-E))},G=t=>{if(O=0,F)return;let n=Math.min(.05,(t-k)/1e3||.016);k=t,A+=n;let r=W(),i=M;M=M<0?r:M+(r-M)*(1-Math.exp(-n*6)),N+=(Math.abs(M-i)/n*1.6-N)*(1-Math.exp(-n*6)),L.x+=(L.tx-L.x)*(1-Math.exp(-n*3)),L.y+=(L.ty-L.y)*(1-Math.exp(-n*3)),R[0]&&R[1]&&(j<0&&(j=A,e.dataset.begun=``),U()),K()},K=()=>{!O&&!F&&P&&!document.hidden&&(O=requestAnimationFrame(G))},q=()=>{if(T=t.clientWidth,E=t.clientHeight,!T||!E)return;D=Math.min(window.devicePixelRatio||1,2,Math.sqrt(32e5/(T*E))),b.width=Math.round(T*D),b.height=Math.round(E*D);let e=h.getBoundingClientRect(),n=t.getBoundingClientRect();I={x:e.left-n.left,y:e.top-n.top,w:e.width,h:e.height},H(),j>=0&&U()};b.addEventListener(`webglcontextlost`,()=>e.dispatchEvent(new Event(`ws-fail`)),{signal:o}),e.dataset.live=``,n.append(b),x.clearColor(.83,.845,.85,1),x.clear(x.COLOR_BUFFER_BIT),[p,m].forEach((e,t)=>{V(e,t),e.addEventListener(`load`,()=>V(e,t),{signal:o})});let J=new ResizeObserver(q);J.observe(t);let Y=new IntersectionObserver(([e])=>{P=!!e?.isIntersecting,k=performance.now(),K()});Y.observe(e),document.fonts.ready.then(()=>{F||q()}),document.fonts.addEventListener(`loadingdone`,q,{signal:o}),document.addEventListener(`visibilitychange`,()=>{k=performance.now(),K()},{signal:o}),t.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(L.tx=(e.clientX/T-.5)*2,L.ty=(e.clientY/E-.5)*2)},{signal:o});let X=()=>window.scrollTo({top:window.scrollY+e.getBoundingClientRect().top+(e.offsetHeight-E)*.92,behavior:`smooth`});return h.addEventListener(`click`,e=>{e.preventDefault(),X()},{signal:o}),g.addEventListener(`focusin`,()=>{W()<.8&&X()},{signal:o}),_.addEventListener(`focusin`,()=>{W()>.1&&window.scrollTo({top:window.scrollY+e.getBoundingClientRect().top})},{signal:o}),K(),()=>{F=!0,a.abort(),J.disconnect(),Y.disconnect(),cancelAnimationFrame(O),b.remove(),x.getExtension(`WEBGL_lose_context`)?.loseContext(),delete e.dataset.live,delete e.dataset.begun,[_,h,g].forEach(e=>e.removeAttribute(`style`)),v&&delete v.dataset.over}}function p(e){let t=e.currentTarget,n=Number(t.dataset.tries??0)+1;n>3||(t.dataset.tries=String(n),setTimeout(()=>{let{src:e,srcset:n}=t;t.srcset=``,t.src=e,t.srcset=n},700*n))}function m({outside:e=a,inside:t=o,words:i=[`Far`,`from everything`],text:s=`One red house at the end of the road. Three beds, a wood stove, and the sea on two sides.`,brand:c={label:`Ytterst`,href:`#`},shortcut:u={label:`Book a week`,href:`#`},peek:d=`Look inside`,arrival:m={title:`Come in. The kettle is on.`,text:`Free weeks from May to September. Sample price: 9,400 kr.`,action:{label:`See free weeks`,href:`#`}},pace:h=2,ink:g=`#b30d18`,className:_,style:v}){let y=n.useRef(null),b=n.useRef(null),x=n.useRef(null),S=JSON.stringify([e,t]),C=i.join(`|`);n.useEffect(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=null,n=()=>{if(t?.(),t=null,!e.matches&&y.current&&b.current&&x.current){let[e,n]=JSON.parse(S);t=f(y.current,b.current,x.current,{outside:e,inside:n})}},r=()=>{t?.(),t=null},i=y.current;return n(),e.addEventListener(`change`,n),i?.addEventListener(`ws-fail`,r),()=>{e.removeEventListener(`change`,n),i?.removeEventListener(`ws-fail`,r),t?.()}},[S,C,g]);let w={"--ws-ink":g,"--ws-pace":l(h,1,4),...v};return r.jsx(`section`,{ref:y,className:`ws${_?` ${_}`:``}`,style:w,children:r.jsxs(`div`,{ref:b,className:`ws-stage`,children:[r.jsx(`div`,{className:`ws-out`,children:r.jsx(`img`,{src:e.src,srcSet:e.srcSet,sizes:`max(100vw, 150vh)`,alt:e.alt,crossOrigin:`anonymous`,fetchPriority:`high`,onError:p})}),r.jsx(`div`,{ref:x,className:`ws-canvas`,"aria-hidden":`true`}),(c||u)&&r.jsxs(`div`,{className:`ws-top`,children:[c&&r.jsx(`a`,{className:`ws-brand`,href:c.href,children:c.label}),u&&r.jsx(`a`,{className:`ws-short`,href:u.href,children:u.label})]}),r.jsxs(`h1`,{className:`ws-title`,children:[r.jsx(`span`,{className:`ws-sky`,children:r.jsx(`span`,{className:`ws-word`,"data-on":`sky`,children:i[0]})}),` `,r.jsx(`span`,{className:`ws-sea`,children:i[1].split(` `).map((e,t)=>r.jsx(`span`,{className:`ws-word`,"data-on":`sea`,children:e},t)).flatMap((e,t)=>t?[` `,e]:[e])})]}),r.jsx(`div`,{className:`ws-side`,children:s&&r.jsx(`p`,{children:s})}),r.jsx(`a`,{className:`ws-window`,href:`#ws-room`,children:r.jsx(`span`,{children:d})}),r.jsxs(`div`,{className:`ws-in`,children:[r.jsx(`img`,{src:t.src,srcSet:t.srcSet,sizes:`max(100vw, 150vh)`,alt:t.alt,crossOrigin:`anonymous`,onError:p}),r.jsxs(`div`,{id:`ws-room`,className:`ws-room`,children:[r.jsx(`h2`,{children:m.title}),m.text&&r.jsx(`p`,{children:m.text}),m.action&&r.jsx(`a`,{className:`ws-action`,href:m.action.href,children:m.action.label})]})]})]})})}function h(){return r.jsxs(r.Fragment,{children:[r.jsx(`style`,{children:`body{margin:0}`}),r.jsx(m,{})]})}export{h as default};