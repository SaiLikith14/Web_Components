import{n as e,t}from"./index-B8jbryZs.js";var n=e(),r=t(),i=[{name:`Silver`,color:`#f6f7fa`},{name:`Gold`,color:`#ffd27a`},{name:`Blackened`,color:`#6d7079`}],a=7,o=`#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`,s=`#version 300 es
precision highp float;
#define N ${a}
uniform vec2 uRes, uCenter;
uniform float uTime, uScale, uLink, uRipple, uReach;
uniform vec4 uNode[N], uDrop;
uniform vec3 uGround, uTint;
out vec4 outColor;

// Each link of the ring is a line that glows; where the glow is strong enough, there is metal.
// Neighbouring links add up to one seamless tube, so reflections run across them without a crease.
const float S = 4.4, R0 = .2;
float soft(float x) { return tanh(1.2 * x); }
float weigh(float r) { return exp(S * S * (r * r - R0 * R0)); }

float links(vec3 p, float flatten) {
  float f = 0.;
  for (int i = 0; i < N; i++) {
    vec4 a = uNode[i], b = uNode[(i + 1) % N];
    vec3 ab = (b.xyz - a.xyz) * vec3(1., 1., flatten), pa = p - a.xyz * vec3(1., 1., flatten);
    float full = max(length(ab), 1e-3), len = full * max(uLink, .25), h = dot(pa, ab / full);
    vec3 off = pa - ab / full * h;
    float tube = .5 * (soft(S * h) - soft(S * (h - len))) / mix(soft(S * len * .5), 1., uLink);
    float along = mix(exp(-S * S * h * h), tube, smoothstep(.02, .4, uLink)); // a broken link is a round drop
    f += weigh(mix(a.w, b.w, .5)) * exp(-S * S * dot(off, off)) * along;
  }
  return f;
}
float gap(float f) { return sqrt(max(-log(max(f, 1e-30)), 0.)) / S - R0; }

float map(vec3 p) {
  vec3 o = p - uDrop.xyz, q = p * 3.4;
  float d = gap(links(p, 1.) + weigh(uDrop.w) * uReach * exp(-S * S * dot(o, o)));
  return d + uRipple * .022 * (sin(q.x + uTime * 1.1) * sin(q.y * 1.2 - uTime * .8) + sin(q.z * 1.3 + q.x + uTime * .7) * .8);
}

vec3 normal(vec3 p) {
  const vec2 e = vec2(1., -1.) * .0022;
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) - smoothstep(b - s, b + s, x); }

// The studio: a coloured floor, a black horizon, a bright ceiling and four strip lights.
vec3 studio(vec3 d) {
  float az = atan(d.x, d.z), y = d.y + .05 * sin(az * 3. + uTime * .25);
  vec3 c = uGround * mix(.3, 1.15, smoothstep(-1., -.12, y));
  c = mix(c, vec3(.012), smoothstep(-.12, -.02, y));
  c = mix(c, vec3(.16, .17, .19), smoothstep(.12, .34, y));
  c = mix(c, vec3(1.5), band(y, .42, .7, .05));
  c = mix(c, vec3(.05), smoothstep(.74, .95, y));
  float tall = smoothstep(-.42, -.3, y) * (1. - smoothstep(.36, .5, y));
  c += vec3(2.1) * band(az, -1.15, -.82, .03) * tall;
  c += vec3(1.5) * band(az, .52, .66, .02) * tall;
  c += vec3(1.7) * band(az, 1.9, 2.5, .04) * tall;
  c += uGround * 1.1 * band(az, -2.6, -2., .08) * tall;
  return c;
}

float shadow(vec2 p) { return 1. - smoothstep(-.1, .2, gap(links(vec3(p, 0.), 0.))); }

void main() {
  vec2 p = ((gl_FragCoord.xy - uCenter) / uScale);
  float px = 1. / uScale;
  vec3 ro = vec3(0., 0., 5.), rd = normalize(vec3(p, 0.) - ro);
  float dark = shadow(p - vec2(.09, -.15)) * .3;
  vec4 back = vec4(0., 0., 0., dark);

  // Skip everything outside the sphere that holds the metal
  float b = dot(ro, rd), disc = b * b - dot(ro, ro) + 3.4;
  if (disc < 0.) { outColor = back; return; }
  float t = -b - sqrt(disc), end = -b + sqrt(disc), near = 1e3, tNear = t;
  for (int i = 0; i < 72; i++) {
    float d = map(ro + rd * t);
    if (d < near) { near = d; tNear = t; }
    if (d < .0012 || t > end) break;
    t += d * .86;
  }
  float cover = clamp(1. - (near - .0012) / px, 0., 1.);
  if (cover <= 0.) { outColor = back; return; }

  vec3 pos = ro + rd * tNear, n = normal(pos), r = reflect(rd, n);
  vec3 c = studio(r);
  float s = .1;
  for (int i = 0; i < 22; i++) {
    float d = map(pos + n * .03 + r * s);
    if (d < .004) { vec3 q = pos + r * s; c = studio(reflect(r, normal(q))) * uTint * .82; break; }
    s += max(d, .012);
    if (s > 2.2) break;
  }
  float rim = pow(1. - max(dot(n, -rd), 0.), 5.);
  c *= mix(uTint, vec3(1.), rim * .7);
  c = c * (1. + c * .18) / (1. + c * .55);
  c = pow(max(c, 0.), vec3(1. / 2.2));
  outColor = vec4(c * cover + back.rgb * (1. - cover), cover + back.a * (1. - cover));
}`;function c(e){let t=document.createElement(`canvas`);t.width=t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)return[1,1,1];n.fillStyle=e,n.fillRect(0,0,1,1);let[r=255,i=255,a=255]=n.getImageData(0,0,1,1).data;return[r,i,a].map(e=>(e/255)**2.2)}function l({headline:e=[`Silver`,`that never`,`sat still`],children:t=`Rings cast by hand in small batches. Pick a finish, and we size yours before it leaves the bench.`,cta:l={label:`Shop the rings`,href:`#`},ground:u=`#ff4a1c`,ink:d=`#160804`,finishes:f=i,defaultFinish:p=0,onFinishChange:m,splitLabels:h=[`Break the ring`,`Pour it back`],speed:g=1,pull:_=1,weight:v=1,ripple:y=1,className:b,style:x}){let S=n.useRef(null),C=n.useRef(null),w=n.useRef(null),T=n.useRef(null),[E,D]=n.useState(p),[O,k]=n.useState(!1),[A,j]=n.useState(!1),M=n.useId(),N=f[E]?.color??`#ffffff`,P=n.useRef({speed:g,pull:_,weight:v,ripple:y,split:O,ground:u,tint:N});n.useEffect(()=>{P.current={speed:g,pull:_,weight:v,ripple:y,split:O,ground:u,tint:N},T.current?.refresh()},[g,_,v,y,O,u,N]),n.useEffect(()=>{if(S.current&&C.current&&w.current)return T.current=function(e,t,n,r,i){let l=document.createElement(`canvas`),u=l.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`});if(!u)return null;let d=function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,s]]){let i=e.createShader(n);if(!i)return null;e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i),e.deleteShader(i)}return e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)?t:(e.isContextLost()||console.error(`LiquidChrome:`,e.getProgramInfoLog(t)),null)}(u);if(!d)return null;t.append(l),u.useProgram(d);let f=u.createBuffer();u.bindBuffer(u.ARRAY_BUFFER,f),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),u.STATIC_DRAW);let p=u.getAttribLocation(d,`p`);u.enableVertexAttribArray(p),u.vertexAttribPointer(p,2,u.FLOAT,!1,0,0);let m=e=>u.getUniformLocation(d,e),h={center:m(`uCenter`),time:m(`uTime`),scale:m(`uScale`),link:m(`uLink`),ripple:m(`uRipple`),reach:m(`uReach`),node:m(`uNode`),drop:m(`uDrop`),ground:m(`uGround`),tint:m(`uTint`)},g=matchMedia(`(prefers-reduced-motion: reduce)`),_=Array.from({length:a},()=>({p:[0,0,0],v:[0,0,0]})),v=new Float32Array(28),y={x:0,y:0,on:0,want:0,held:!1},b=[0,0,0],x=[1,1,1],S=[1,1,1],C=[1,1,1],w=``,T={x:0,y:0,size:1,w:1,h:1},E=1,D=1,O=2.4,k=1,A=0,j=0,M=0,N=!0,P=0,F=0;function I(){let t=e.getBoundingClientRect(),r=n.getBoundingClientRect();D=Math.min(Math.max(devicePixelRatio||1,1.5),2)*E,T={x:r.left-t.left+r.width/2,y:r.top-t.top+r.height/2,size:Math.min(r.width,r.height)/2,w:t.width,h:t.height};let i=Math.max(1,Math.round(t.width*D)),a=Math.max(1,Math.round(t.height*D));(l.width!==i||l.height!==a)&&(l.width=i,l.height=a)}function L(e,t){let n=e/a*Math.PI*2+O*.22,r=.63+t*.13,i=Math.cos(n)*r,o=Math.sin(n)*r,s=Math.sin(n*2+O*.5)*.16+t*Math.sin(e*4.7)*.2,c=.55+Math.sin(O*.31)*.45,l=-.42+Math.sin(O*.23+1)*.3,u=i*Math.cos(c)+s*Math.sin(c),d=s*Math.cos(c)-i*Math.sin(c);return[u,o*Math.cos(l)-d*Math.sin(l),o*Math.sin(l)+d*Math.cos(l)]}function R(e){if(!u||u.isContextLost())return;let t=r(),{joined:n,reach:i}=function(e,t,n){let r=t.split||y.held;if(w!==t.ground+t.tint&&(w=t.ground+t.tint,S=c(t.ground),C=c(t.tint)),n)k=+!r,A=0,y.on=0,x.splice(0,3,...C);else{O+=e*t.speed,A+=(+!r-k)*38*e,A*=Math.exp(-7*e),k+=A*e,y.on+=(y.want-y.on)*(1-Math.exp(-6*e));for(let t=0;t<3;t++)x[t]=x[t]+(C[t]-x[t])*(1-Math.exp(-5*e))}let i=Math.min(1,Math.max(0,k)),a=1-i,o=(y.x-T.x)/T.size,s=-(y.y-T.y)/T.size;_.forEach((r,i)=>{let c=L(i,a),l=o-c[0],u=s-c[1],d=Math.exp(-(l*l+u*u)*1.6)*.62*t.pull*y.on;c[0]+=l*d,c[1]+=u*d,c[2]+=.25*d;for(let t=0;t<3;t++)n?(r.p[t]=c[t],r.v[t]=0):(r.v[t]=(r.v[t]+(c[t]-r.p[t])*(34+i*3)*e)*Math.exp(-6.2*e),r.p[t]=r.p[t]+r.v[t]*e);let f=(.2+.075*Math.sin(i*2.4+O*.6)+a*.03)*t.weight;v.set([r.p[0],r.p[1],r.p[2],f],i*4)});let l=Math.max(0,Math.hypot(o,s)-1.25),u=n?1:1-Math.exp(-11*e);return b[0]+=(o-b[0])*u,b[1]+=(s-b[1])*u,b[2]=.12,{joined:i,reach:y.on*Math.min(1,t.pull)*Math.exp(-l*5)}}(e,t,g.matches);u.viewport(0,0,l.width,l.height),u.uniform2f(h.center,T.x*D,l.height-T.y*D),u.uniform1f(h.time,O),u.uniform1f(h.scale,T.size*D),u.uniform1f(h.link,n),u.uniform1f(h.ripple,t.ripple),u.uniform4fv(h.node,v),u.uniform4f(h.drop,b[0],b[1],b[2],.2),u.uniform1f(h.reach,i),u.uniform3fv(h.ground,S),u.uniform3fv(h.tint,x),u.drawArrays(u.TRIANGLES,0,3)}function z(e){let t=e-M;M=e,R(Math.min(t/1e3,1/24)),t<200&&(P=t>24?P+1:Math.max(0,P-.5),F++),P>14&&F>20&&E>.45&&(E*=.8,P=F=0,I()),j=requestAnimationFrame(z)}let B=()=>{cancelAnimationFrame(j),g.matches?R(0):N&&!document.hidden&&(M=performance.now(),j=requestAnimationFrame(z))},V=new AbortController,{signal:H}=V,U=t=>{let n=e.getBoundingClientRect();y.x=t.clientX-n.left,y.y=t.clientY-n.top};e.addEventListener(`pointermove`,e=>{let t=y.on<.02;U(e),y.want=e.target instanceof Element&&e.target.closest(`.lc-foot`)?0:1,t&&(b[0]=(y.x-T.x)/T.size,b[1]=-(y.y-T.y)/T.size)},{signal:H,passive:!0}),e.addEventListener(`pointerdown`,e=>{e.button!==0||e.target instanceof Element&&e.target.closest(`a, button, label, input, p`)||(U(e),y.want=1,y.held=!0)},{signal:H,passive:!0});let W=()=>{y.held=!1};addEventListener(`pointerup`,e=>{W(),e.pointerType!==`mouse`&&(y.want=0)},{signal:H}),addEventListener(`pointercancel`,()=>{W(),y.want=0},{signal:H}),e.addEventListener(`pointerleave`,()=>{y.want=0},{signal:H}),document.addEventListener(`visibilitychange`,B,{signal:H}),g.addEventListener(`change`,B,{signal:H}),l.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(j),l.style.display=`none`,i()},{signal:H});let G=new ResizeObserver(()=>{I(),g.matches&&R(0)});G.observe(e),G.observe(n);let K=new IntersectionObserver(([e])=>{N=!!e?.isIntersecting,B()});return K.observe(e),I(),_.forEach((e,t)=>{e.p=L(t,0)}),x.splice(0,3,...c(r().tint)),R(0),{refresh:()=>{g.matches&&R(0)},stop(){cancelAnimationFrame(j),V.abort(),G.disconnect(),K.disconnect(),u.deleteBuffer(f),u.deleteProgram(d),u.getExtension(`WEBGL_lose_context`)?.loseContext(),l.remove()}}}(S.current,C.current,w.current,()=>P.current,()=>j(!0)),T.current||j(!0),()=>{T.current?.stop(),T.current=null}},[]);let F={"--lc-ground":u,"--lc-ink":d,"--lc-tint":N,"--lc-chars":Math.max(4,...e.map(e=>e.length)),"--lc-lines":e.length,...x};return r.jsxs(`section`,{ref:S,className:[`lc`,b].filter(Boolean).join(` `),style:F,children:[r.jsx(`div`,{ref:C,className:`lc-metal`,"aria-hidden":`true`,children:A&&r.jsx(`span`,{className:`lc-flat`})}),r.jsxs(`div`,{className:`lc-body`,children:[r.jsx(`h1`,{className:`lc-title`,children:e.map((e,t)=>r.jsxs(`span`,{className:`lc-line`,children:[e,` `]},t))}),r.jsx(`div`,{ref:w,className:`lc-spot`,"aria-hidden":`true`}),r.jsxs(`div`,{className:`lc-foot`,children:[r.jsxs(`div`,{className:`lc-offer`,children:[r.jsx(`p`,{className:`lc-text`,children:t}),r.jsx(`a`,{className:`lc-cta`,href:l.href,children:l.label})]}),r.jsxs(`div`,{className:`lc-play`,children:[f.length>1&&r.jsxs(`fieldset`,{className:`lc-finishes`,children:[r.jsx(`legend`,{children:`Finish`}),f.map((e,t)=>r.jsxs(`label`,{style:{"--lc-swatch":e.color},children:[r.jsx(`input`,{type:`radio`,name:M,checked:t===E,onChange:()=>{D(t),m?.(e,t)}}),r.jsx(`span`,{children:e.name})]},e.name))]}),!A&&r.jsx(`button`,{type:`button`,className:`lc-split`,onClick:()=>k(e=>!e),children:h[+!!O]})]})]})]})]})}function u(){return r.jsx(l,{})}export{u as default};