import{n as e,t}from"./index-CapdbLyZ.js";var n=e(),r=t(),i=`const vec3 SUN = vec3(.42, .25, -1.);`,a=`
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }`,o=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 1., 1.); }`,s=`#version 300 es
precision highp float;
uniform vec4 uView; uniform vec2 uSize; out vec4 o; ${i} ${a}
void main() {
  vec3 d = vec3((gl_FragCoord.x - uView.x) / uView.z, (gl_FragCoord.y - uView.y) / uView.z, -1.);
  float e = d.y, a = d.x, sun = max(0., dot(normalize(d), normalize(SUN)));
  vec3 c = mix(vec3(1., .83, .6), vec3(.62, .82, .8), smoothstep(.02, .34, e)); c = mix(c, vec3(.27, .6, .7), smoothstep(.28, .85, e));
  float cl = noise(vec2(a * 2.2 + 3., e * 13.)) * .6 + noise(vec2(a * 6., e * 34.)) * .4;
  c = mix(c, vec3(1., .93, .82), smoothstep(.5, .85, cl) * smoothstep(.06, .2, e) * .75);
  c += vec3(1., .72, .36) * (pow(sun, 14.) * .26 + pow(sun, 420.) * .5) + vec3(.5, .5, .4) * smoothstep(.9991, .99945, sun);
  float far = .075 + .035 * sin(a * 2.6 + .7) + .014 * sin(a * 7.3), near = .028 + .026 * sin(a * 3.4 + 3.4) + .007 * noise(vec2(a * 46., 1.));
  float w = fwidth(e) * 1.2;
  c = mix(c, mix(vec3(.55, .7, .62), vec3(.98, .8, .55), pow(sun, 7.) * .7), smoothstep(far + w, far - w, e));
  c = mix(c, mix(vec3(.27, .45, .3), vec3(.86, .7, .36), pow(sun, 9.) * .6), smoothstep(near + w, near - w, e));
  c = mix(c, mix(vec3(.5, .6, .24), vec3(.95, .82, .4), pow(sun, 6.) * .7), smoothstep(w, -w, e + .003));
  if (e < -.003) c *= .84 + .3 * noise(vec2(a / -e * .7, .5 / -e)) * smoothstep(-.004, -.03, e);
  o = vec4(mix(c, vec3(.16, .3, .1), smoothstep(-.02, -.3, e)), 1.);
}`,c=`#version 300 es
precision highp float;
uniform vec4 uProj; uniform vec3 uEye; uniform float uTime, uWind, uSpread, uCount, uDoor; uniform highp int uFlower;
out vec3 vCol; out vec2 vUv; ${i} ${a}
uvec4 pcg(uvec4 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; v ^= v >> 16u; v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z; return v; }
void main() {
  vec4 rnd = vec4(pcg(uvec4(gl_InstanceID, uFlower, 7, gl_InstanceID * 3 + 11)) >> 8u) / 16777216.; float r1 = rnd.x, r2 = rnd.y, r3 = rnd.z, r4 = rnd.w;
  float u = (float(gl_InstanceID) + r1) / uCount, deep = uFlower == 1 ? .8 + 13. * u * u : .12 + 38. * pow(u, 2.3);
  vec2 p = vec2((r2 * 2. - 1.) * (.9 + uSpread * deep), -deep);
  float trail = abs(p.x - .22 * sin(deep * .55) * smoothstep(1., 5., deep)), path = smoothstep(uDoor * .5, uDoor * 1.4 + .25, trail);
  float tall = (.2 + .34 * r3) * mix(.27, 1., path) * (1. + .35 * noise(p * .8));
  float gust = noise(p * vec2(.55, .4) + vec2(uTime * .55, uTime * .3)) * 2. - .7, sway = (gust * .5 + sin(uTime * 2.1 + r1 * 6.3 + p.x * 2.) * .1) * uWind;
  vec3 base = vec3(p.x, 0., p.y), pos; float haze = smoothstep(4., 24., deep);
  vec3 light = normalize(SUN), look = normalize(base + vec3(0., .4, 0.) - uEye); float back = pow(max(0., dot(look, light)), 3.);
  if (uFlower == 1) {
    vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; float size = (.017 + .017 * r4) * (1. + deep * .05) * step(.4, path), H = tall + .09;
    pos = base + vec3(sway * H * .9 + (r1 - .5) * .1, H, 0.) + vec3((q.x * cos(r2 * 6.) - q.y * sin(r2 * 6.)) * size, (q.x * sin(r2 * 6.) + q.y * cos(r2 * 6.)) * size * (.5 + .45 * r3), 0.); vUv = q;
    vCol = r3 < .55 ? vec3(.93, .24, .12) : r3 < .8 ? vec3(1., .95, .84) : vec3(1., .74, .16); vCol *= .82 + back * .6;
  } else {
    float t = float(gl_VertexID >> 1) / 4., side = float(gl_VertexID & 1) * 2. - 1., turn = (r4 - .5) * 2.4, lean = (r1 - .5) * .7 + sway;
    float wide = (.0062 + .0014 * deep) * (1. - t * t * .96);
    pos = base + vec3(lean * tall * t * t + side * wide * cos(turn), tall * t * (1. - .18 * lean * lean * t), side * wide * sin(turn) + (r2 - .5) * .2 * t * t * tall); vUv = vec2(side, t);
    vec3 low = vec3(.055, .15, .055), high = mix(vec3(.34, .52, .13), vec3(.68, .7, .25), r3 * .75 + gust * .22);
    vCol = mix(low, high, t * t * .6 + t * .4) + vec3(.62, .47, .1) * back * t * (.75 + r4 * .7); vCol = mix(vCol, mix(vec3(.5, .6, .24), vec3(.95, .82, .4), back * .7), haze * .85);
  }
  vec3 v = pos - uEye;
  gl_Position = vec4(uProj.x * v.x - uProj.z * v.z, uProj.y * v.y - uProj.w * v.z, -v.z * 1.0013 - .02, -v.z);
}`,l=`#version 300 es
precision highp float; in vec3 vCol; in vec2 vUv; uniform highp int uFlower; out vec4 o;
void main() {
  if (uFlower == 1) { float r = length(vUv), a = atan(vUv.y, vUv.x), edge = .86 + .1 * sqrt(abs(cos(a * 2.))); if (r > edge) discard; o = vec4(mix(vCol * vec3(.3, .22, .2), vCol * (.72 + .36 * r + .1 * abs(cos(a * 2.))), smoothstep(.1, .3, r)), 1.); }
  else o = vec4(vCol * (.93 + .07 * vUv.x), 1.);
}`,u=`#version 300 es
precision highp float;
uniform vec4 uProj; uniform vec3 uEye; uniform float uDoor, uOpen; uniform highp int uKnob; out vec3 vPos, vNor, vSee;
const vec2 Q[6] = vec2[](vec2(0), vec2(1, 0), vec2(1), vec2(0), vec2(1), vec2(0, 1));
void main() {
  vec3 p, n; vec2 q = Q[gl_VertexID % 6];
  if (uKnob == 0) {
    int f = gl_VertexID / 6; vec2 c = q; float s = float(f & 1);
    if (f < 2) { p = vec3(c, s); n = vec3(0, 0, s * 2. - 1.); } else if (f < 4) { p = vec3(s, c); n = vec3(s * 2. - 1., 0, 0); } else { p = vec3(c.x, s, c.y); n = vec3(0, s * 2. - 1., 0); }
    p = vec3(p.x * (uDoor - .012) + .006, p.y * 1.988 + .006, p.z * .055 - .06);
  } else {
    int cell = gl_VertexID / 6; float u = (float(cell % 14) + q.x) / 14. * 6.28319, v = (float((cell / 14) % 8) + q.y) / 8. * 3.14159; float s = cell / 112 == 0 ? 1. : -1.;
    n = vec3(cos(u) * sin(v), cos(v), sin(u) * sin(v)); p = vec3(uDoor * .86, .98, -.0325 + s * .072) + n * vec3(.036, .036, .03);
  }
  vPos = p; float c = cos(uOpen), s = sin(uOpen); // the hinge is on the left, the door opens away from us
  vec3 w = vec3(p.x * c + p.z * s - uDoor * .5, p.y, -p.x * s + p.z * c); vNor = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
  vec3 v = w - uEye; vSee = v; gl_Position = vec4(uProj.x * v.x - uProj.z * v.z, uProj.y * v.y - uProj.w * v.z, -v.z * 1.0013 - .02, -v.z);
}`,d=`#version 300 es
precision highp float; in vec3 vPos, vNor, vSee; uniform vec3 uPaint; uniform float uDoor, uOpen; uniform highp int uKnob; out vec4 o; ${i}
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
void main() {
  vec3 n = normalize(vNor), l = normalize(SUN), see = normalize(vSee); float day = smoothstep(.0, .6, uOpen);
  if (uKnob == 1) { vec3 r = reflect(see, n); float k = smoothstep(.1, .9, dot(r, l)); o = vec4(mix(vec3(.2, .11, .04), vec3(.95, .7, .3), .25 + .5 * smoothstep(-.4, .9, r.y)) + vec3(1., .8, .45) * k * day, 1.); return; }
  float shade = 1.;
  if (abs(vPos.z + .0325) > .026) { // raised frames around two sunken panels
    vec2 c = vec2(vPos.x - uDoor * .5, vPos.y), half1 = vec2(uDoor * .5 - .105, .4); float d = min(box(c - vec2(0, .55), half1), box(c - vec2(0, 1.42), vec2(half1.x, .44)));
    vec2 g = vec2(dFdx(d), dFdy(d)); float rim = smoothstep(.03, .02, abs(d + .012)); g = normalize(g + 1e-6);
    shade = 1. - .05 * step(d, -.03) + rim * dot(g, normalize(vec2(-.5, .85))) * -.2;
  }
  float face = max(0., dot(n, l)), room = .5 + .5 * max(0., n.z);
  vec3 c = uPaint * shade * (room * .93 + vec3(1., .8, .52) * face * day * 1.1 + vec3(.3, .38, .16) * max(0., -n.z) * day);
  o = vec4(mix(c, c * vec3(.82, .9, .7), smoothstep(.5, 0., vPos.y) * day * .35), 1.);
}`,f=`#version 300 es
precision highp float;
uniform vec4 uView; uniform vec3 uEye, uRoom; uniform float uDoor, uOpen, uTime, uWind, uReach; out vec4 o; ${i} ${a}
void main() {
  vec3 d = vec3((gl_FragCoord.x - uView.x) / uView.z, (gl_FragCoord.y - uView.y) / uView.z, -1.);
  float w = uDoor * .5, s = sin(uOpen), c = cos(uOpen), gap = s * uDoor / (abs(c) + s + .25);
  vec3 p = uEye + d * uEye.z, warm = vec3(1., .74, .42), col;
  if (p.y >= 0.) {
    float px = uEye.z / uView.z, e = max(abs(p.x) - w, p.y - 2.), hole = smoothstep(-px, px, e);
    float grain = noise(p.xy * 9.) * .5 + noise(p.xy * 31.) * .3 + noise(p.xy * 95.) * .2, r = length(vec2(max(abs(p.x) - w, 0.), max(p.y - 2., 0.)));
    col = uRoom * (.74 + .34 * grain) * (1. - .32 * smoothstep(1.2, 4.5, abs(p.x)));
    col += uRoom * warm * gap * (exp(-r * 2.6) * 1.6 + exp(-p.y * 1.7) * exp(-abs(p.x + .25) * .8) * 1.5);
    float frame = smoothstep(.075 + px, .075 - px, e); // the door frame, with light on its inner edge
    col = mix(col, uRoom * .5 + warm * exp(-max(e, 0.) * 70.) * (.1 + gap * .9), frame);
    col *= 1. - .35 * exp(-p.y * 26.) * (1. - frame);
    o = vec4(col, 1.) * hole;
    return;
  }
  p = uEye + d * (uEye.y / -d.y);
  float board = p.x / .19, id = floor(board), along = p.z * .55 + hash(vec2(id, 3.)) * 7., fw = fwidth(board);
  float seam = smoothstep(.035 + fw, .0, abs(fract(board) - .5) * -1. + .5), end = smoothstep(.012 + fwidth(along), 0., abs(fract(along) - .5) * -1. + .5);
  float grain = noise(vec2(p.x * 90., p.z * 3.5 + id * 9.)) * .6 + noise(vec2(p.x * 28., p.z * 1.4 + id * 5.)) * .4;
  vec3 wood = uRoom * (.62 + .3 * hash(vec2(id, floor(along))) + .38 * grain) * (1. - .55 * max(seam, end));
  float soft = .012 + p.z * .035, x = p.x + SUN.x * p.z, y = SUN.y * p.z;
  float lit = smoothstep(-w - soft, -w + soft, x) * smoothstep(w + soft, w - soft, x), den = c - SUN.x * s;
  if (den > .001) lit *= smoothstep(uDoor - soft * 2., uDoor + soft * 2., (x + w) / den); // what the open door still hides
  float blades = noise(vec2(x * 24. + sin(uTime * 1.3 + p.z * 2.) * uWind * .7, p.z * 1.6 - uTime * .2)) ; // grass in front of the sun
  lit *= mix(1., smoothstep(.12, .62, blades), smoothstep(1.7, .1, p.z) * .55);
  lit *= smoothstep(uReach, uReach * .45, p.z); // the light may have to end before the text
  float r = length(vec2(max(abs(p.x) - w, 0.), p.z));
  col = wood * (.7 + warm * gap * 2.2 * exp(-r * 1.3)) + (wood * 3. + .12) * vec3(1., .84, .58) * lit * 1.3;
  col += warm * gap * .22 * exp(-abs(p.x) * 5. / (1. + p.z)) * exp(-p.z * .7); // a dull reflection of the opening
  o = vec4(col, 1.);
}`,p=e=>{let t=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});return t?(t.fillStyle=e,t.fillRect(0,0,1,1),Array.from(t.getImageData(0,0,1,1).data.slice(0,3),e=>e/255)):[.2,.12,.08]},m=(e,t,n)=>e+(t-e)*n,h=e=>{let t=Math.max(0,Math.min(1,e));return t*t*t*(t*(t*6-15)+10)};function g({word:e=`OUT/S|DE`,label:t=`Outside`,lead:i=`Your desk will still be there on Monday. Forty meadows, one hut in each, no signal in most.`,enter:a=`Go through`,skip:g={label:`Just show me the dates`,href:`#dates`},inside:_={title:`Smell that?`,text:`Huts are free from Friday. Bring boots and one good book.`,action:{label:`Pick a weekend`,href:`#dates`}},children:v,back:y=`Back indoors`,onEnter:b,room:x=`#3d2417`,paint:S=`#f6e9d2`,wind:C=1,className:w,style:T}){let E=n.useRef(null),D=n.useRef(null),O=n.useRef(null),k=n.useRef(null),A=n.useRef(null),j=n.useRef(null),M=n.useRef(null),N=n.useRef({room:x,paint:S,wind:C}),[P,F]=n.useState(`room`),[I,L]=n.useState(!1);n.useEffect(()=>{N.current={room:x,paint:S,wind:C},M.current?.refresh()},[x,S,C]),n.useEffect(()=>{if(E.current&&D.current&&O.current&&k.current)return M.current=function(e,t,n,r,i,a){let g=document.createElement(`canvas`),_=g.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!_)return null;let v=new AbortController,y=v.signal,b=matchMedia(`(prefers-reduced-motion: reduce)`),x=(e,t)=>{let n=_.createProgram();for(let[r,i]of[[_.VERTEX_SHADER,e],[_.FRAGMENT_SHADER,t]]){let e=_.createShader(r);_.shaderSource(e,i),_.compileShader(e),_.attachShader(n,e),_.deleteShader(e)}if(_.linkProgram(n),!_.getProgramParameter(n,_.LINK_STATUS))return console.error(_.getProgramInfoLog(n)||`The door could not be drawn`),null;let r=new Map;return{use:()=>_.useProgram(n),u:e=>(r.has(e)||r.set(e,_.getUniformLocation(n,e)),r.get(e)??null)}},S=x(o,s),C=x(c,l),w=x(u,d),T=x(o,f);if(!S||!C||!w||!T)return _.getExtension(`WEBGL_lose_context`)?.loseContext(),null;r.append(g),_.bindVertexArray(_.createVertexArray());let E=9,D=1,O=1,k=1,A=200,j=0,M=0,N=.7,P={room:[0,0,0],paint:[1,1,1],key:``},F=0,I=0,L=4,R=!0,z=!1,B=0,V=1,H=.1,U=0,W=!1,G=0,K=0,q=0,J={x:0,y:0,tx:0,ty:0},Y=()=>{t.style.transform=``;let r=e.getBoundingClientRect(),i=n.getBoundingClientRect();D=Math.max(1,r.width),O=Math.max(1,r.height),A=Math.max(1,i.height/2),j=i.left-r.left+i.width/2,M=i.bottom-r.top,N=i.width/A;let a=e.querySelector(`.dp-foot > p`)?.getBoundingClientRect(),o=a?Math.max(.1,(a.top-r.top-M)/A):9;E=a&&a.right-r.left>j-D*.27?4.2*o/(1.02+o):9,k=Math.min(devicePixelRatio||1,1.6,Math.sqrt(32e5/(D*O)))*V,g.width=Math.round(D*k),g.height=Math.round(O*k),t.style.transformOrigin=`${j-t.offsetLeft}px ${M-t.offsetTop}px`},X=()=>{let e=i.current.room+i.current.paint;e!==P.key&&(P={room:p(i.current.room),paint:p(i.current.paint),key:e});let n=h(G),r=A*4.2,a=J.x*(1-n),o=m(1.02+J.y,1.16,n)+Math.sin(G*Math.PI*5)*.018*Math.sin(G*Math.PI),s=m(4.2,-2.6,n),c=h(G*1.15),l=m(j+a*A,D/2,c),u=m(M-o*A,O*.56,c),d=m(r,Math.max(r,D*.62),c),f=[l*k,(O-u)*k,d*k],v=[2*d/D,2*d/O,2*l/D-1,1-2*u/O],y=s>.03,b=i.current.wind;if(_.viewport(0,0,g.width,g.height),_.disable(_.SCISSOR_TEST),_.depthMask(!0),_.clear(_.DEPTH_BUFFER_BIT),y){let e=d/s,t=l+(-N/2-a)*e,n=N*e,r=u+o*e,i=2*e;_.enable(_.SCISSOR_TEST),_.scissor(Math.floor((t-2)*k),Math.floor((O-r-2)*k),Math.ceil((n+4)*k),Math.ceil((i+4)*k))}_.disable(_.DEPTH_TEST),_.disable(_.BLEND),S.use(),_.uniform4f(S.u(`uView`),...f,0),_.drawArrays(_.TRIANGLES,0,3),_.enable(_.DEPTH_TEST),w.use(),_.uniform4f(w.u(`uProj`),...v),_.uniform3f(w.u(`uEye`),a,o,s),_.uniform1f(w.u(`uDoor`),N),_.uniform1f(w.u(`uOpen`),H),_.uniform3f(w.u(`uPaint`),...P.paint),y&&(_.uniform1i(w.u(`uKnob`),0),_.drawArrays(_.TRIANGLES,0,36),_.uniform1i(w.u(`uKnob`),1),_.drawArrays(_.TRIANGLES,0,1344)),C.use(),_.uniform4f(C.u(`uProj`),...v),_.uniform3f(C.u(`uEye`),a,o,s),_.uniform1f(C.u(`uTime`),L),_.uniform1f(C.u(`uWind`),b),_.uniform1f(C.u(`uDoor`),N);let x=D/d*.62,F=Math.round((D<700?15e3:3e4)*V);if(_.uniform1f(C.u(`uSpread`),x),_.uniform1i(C.u(`uFlower`),0),_.uniform1f(C.u(`uCount`),F),_.drawArraysInstanced(_.TRIANGLE_STRIP,0,10,F),_.uniform1i(C.u(`uFlower`),1),_.uniform1f(C.u(`uCount`),1500),_.drawArraysInstanced(_.TRIANGLE_STRIP,0,4,1500),y&&(_.disable(_.SCISSOR_TEST),_.disable(_.DEPTH_TEST),_.enable(_.BLEND),_.blendFunc(_.ONE,_.ONE_MINUS_SRC_ALPHA),T.use(),_.uniform4f(T.u(`uView`),...f,0),_.uniform3f(T.u(`uEye`),a,o,s),_.uniform3f(T.u(`uRoom`),...P.room),_.uniform1f(T.u(`uReach`),E),_.uniform1f(T.u(`uDoor`),N),_.uniform1f(T.u(`uOpen`),H),_.uniform1f(T.u(`uTime`),L),_.uniform1f(T.u(`uWind`),b),_.drawArrays(_.TRIANGLES,0,3)),G<=0)t.style.transform=``;else if(y){let e=d/s/A;t.style.transform=`translate(${l-a*A*e-j}px,${u+o*A*e-M}px) scale(${e})`}t.style.visibility=y&&s>.5?``:`hidden`},ee=e=>{let t=(e-I)/1e3,n=Math.min(t,.05);I=e,F=0,L+=n,t<.2&&(B=B*.95+t*.05),B>.03&&V>.55&&G===0&&(V*=.8,B=.016,Y());let r=1-Math.exp(-n*5);J.x+=(J.tx-J.x)*r,J.y+=(J.ty-J.y)*r;let i=K||G>.02?1.72:W?1.08:.56+q*.4+Math.sin(L*.6)*.035;if(U=(U+(i-H)*(K?9:14)*n)*Math.exp(-(K?4.4:5.2)*n),H+=U*n,G!==K){let e=G+Math.sign(K-G)*(n/2.7);(G=K?Math.min(1,e):Math.max(0,e))===K&&a.arrive(K===1)}X(),Z()},Z=()=>{F||!R||z||document.hidden||b.matches||(F=requestAnimationFrame(e=>{(!I||e-I>500)&&(I=e),ee(e)}))},te=()=>{cancelAnimationFrame(F),F=0,H=K?1.72:.85,G=K,J.x=J.y=0,X()},Q=()=>{z||(Y(),b.matches?te():(X(),Z()))};e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;J.tx=Math.max(-1,Math.min(1,(r-j)/(D*.6)))*.62,J.ty=Math.max(-1,Math.min(1,(i-O/2)/O))*-.22,q=Math.max(0,1-Math.hypot(r-j,(i-M+A)*.6)/(D*.4))},{signal:y,passive:!0}),e.addEventListener(`pointerleave`,()=>{J.tx=J.ty=q=0},{signal:y}),b.addEventListener(`change`,Q,{signal:y}),document.addEventListener(`visibilitychange`,()=>{cancelAnimationFrame(F),F=0,Z()},{signal:y}),g.addEventListener(`webglcontextlost`,()=>{z=!0,cancelAnimationFrame(F),g.remove(),t.style.transform=t.style.visibility=``,a.fail()},{signal:y}),document.fonts?.addEventListener(`loadingdone`,Q,{signal:y}),document.fonts?.ready.then(Q);let ne=new IntersectionObserver(([e])=>{(R=!!e?.isIntersecting)?Z():(cancelAnimationFrame(F),F=0)});ne.observe(e);let $=new ResizeObserver(Q);return $.observe(e),$.observe(n),{refresh:()=>{b.matches&&!z&&X()},eager:e=>{W=e},go(e){K=+!!e,z||b.matches?(z||te(),a.arrive(e)):Z()},destroy(){z=!0,v.abort(),ne.disconnect(),$.disconnect(),cancelAnimationFrame(F),_.getExtension(`WEBGL_lose_context`)?.loseContext(),g.remove(),t.style.transform=t.style.visibility=``}}}(E.current,D.current,O.current,k.current,N,{fail:()=>L(!0),arrive:e=>F(e?`meadow`:`room`)}),L(!M.current),()=>{M.current?.destroy(),M.current=null}},[e]);let R=n.useRef(!1);n.useEffect(()=>{P===`meadow`?(R.current=!0,A.current?.focus({preventScroll:!0})):P===`room`&&R.current&&(R.current=!1,j.current?.focus({preventScroll:!0}))},[P]);let z=e=>{P!==`way`&&(e&&b?.(),M.current?(F(`way`),M.current.go(e)):F(e?`meadow`:`room`))},B=e.split(`/`),V=e=>[...e].reduce((e,t)=>e+(t===`|`?.92:1),0),H={"--dp-room":x,"--dp-paint":S,"--_all":V(B.join(``)),"--_most":Math.max(...B.map(V)),"--_lines":B.length,...T};return r.jsxs(`section`,{ref:E,className:[`dp`,w].filter(Boolean).join(` `),style:H,"data-place":P,"data-flat":I||void 0,onKeyDown:e=>{e.key===`Escape`&&P===`meadow`&&z(!1)},children:[r.jsx(`div`,{ref:k,className:`dp-view`,"aria-hidden":`true`}),r.jsxs(`div`,{className:`dp-room`,inert:P!==`room`,children:[r.jsxs(`h2`,{ref:D,className:`dp-word`,children:[r.jsx(`span`,{className:`dp-sr`,children:t}),B.map((e,t)=>r.jsx(`span`,{className:`dp-line`,"aria-hidden":`true`,children:[...e].map((e,t)=>e===`|`?r.jsx(`button`,{ref:O,type:`button`,className:`dp-door`,tabIndex:-1,onClick:()=>z(!0),onPointerEnter:()=>M.current?.eager(!0),onPointerLeave:()=>M.current?.eager(!1)},t):r.jsx(`span`,{children:e},t))},t))]}),r.jsxs(`div`,{className:`dp-foot`,children:[r.jsx(`p`,{children:i}),r.jsxs(`div`,{className:`dp-do`,children:[g&&r.jsx(`a`,{href:g.href,children:g.label}),r.jsx(`button`,{ref:j,type:`button`,onClick:()=>z(!0),onPointerEnter:()=>M.current?.eager(!0),onPointerLeave:()=>M.current?.eager(!1),onFocus:()=>M.current?.eager(!0),onBlur:()=>M.current?.eager(!1),children:a})]})]})]}),r.jsxs(`div`,{className:`dp-inside`,inert:P!==`meadow`,children:[r.jsx(`h3`,{ref:A,tabIndex:-1,children:_.title}),v??r.jsxs(r.Fragment,{children:[_.text&&r.jsx(`p`,{children:_.text}),_.action&&r.jsx(`a`,{className:`dp-main`,href:_.action.href,children:_.action.label})]}),r.jsx(`button`,{type:`button`,className:`dp-back`,onClick:()=>z(!1),children:y})]})]})}function _(){return r.jsxs(r.Fragment,{children:[r.jsx(`style`,{children:`body{margin:0}`}),r.jsx(g,{})]})}export{_ as default};