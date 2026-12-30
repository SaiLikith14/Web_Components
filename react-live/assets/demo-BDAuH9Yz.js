import{n as e,t}from"./index-C7q1wqaU.js";var n=e(),r=t(),i=`#version 300 es
in vec2 p; out vec2 vUv; void main() { vUv = p; gl_Position = vec4(p, 0., 1.); }`,a=`#version 300 es
precision highp float;
in vec2 vUv;
uniform vec3 uEye, uStock;
uniform vec4 uBug; // hue, horn, girth, spots
uniform float uBack, uFoil, uDepth, uHasImage, uImageRatio, uPx;
uniform sampler2D uImage;
out vec4 outColor;

const vec3 LIGHT = normalize(vec3(-.45, .8, .9));
const vec3 BUG = vec3(0., .3, -.2);
const float SIZE = .74;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float egg(vec3 p, vec3 r) { float a = length(p / r), b = length(p / (r * r)); return a * (a - 1.) / max(b, 1e-4); }
float rod(vec3 p, vec3 a, vec3 b, float r, float s) { vec3 q = p - a, d = b - a; float h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h) - mix(r, s, h); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }

/* A beetle, facing up. Returns the distance and what it is: 1 wing cases, 2 chest and head, 3 legs and horn. */
vec2 beetle(vec3 p) {
  float side = p.x;
  p.x = abs(p.x);
  float w = uBug.z;
  vec3 e = p - vec3(0., -.24, .02);
  float d = egg(e, vec3(.45 * w, .6, .3));
  float across = asin(clamp(e.x / (.45 * w * sqrt(max(1. - e.y * e.y / .36, .02))), -1., 1.));
  d += .007 * smoothstep(.2, .0, abs(sin(across * 9.))) * smoothstep(.62, .3, abs(e.y)) + .02 * exp(-p.x * p.x * 2600.);
  vec2 r = vec2(d, 1.);
  float c = egg(p - vec3(0., .41, .01), vec3(.36 * w, .2, .23)) + .006 * smoothstep(.02, 0., abs(p.y - .3));
  c = smin(c, egg(p - vec3(0., .64, -.02), vec3(.17, .14, .12)), .03);
  c = smin(c, length(p - vec3(.13, .69, .03)) - .042, .012);
  if (c < r.x) r = vec2(c, 2.);
  float h = uBug.y, l = 1e3;
  if (h > .02) {
    vec3 a = vec3(0., .72, .04), b = vec3(0., .72 + .22 * h, .1 + .16 * h), t = vec3(0., .72 + .36 * h, .12 + .4 * h);
    l = smin(rod(p, a, b, .055, .036), rod(p, b, t, .036, .026), .03);
    l = smin(l, rod(p, t, t + vec3(.085, .07, .08) * h, .026, .009), .02);
  }
  l = min(l, rod(p, vec3(.26 * w, .46, -.06), vec3(.56, .6, .02), .05, .034));
  l = min(l, rod(p, vec3(.56, .6, .02), vec3(.68, .92, -.1), .034, .018));
  l = min(l, rod(p, vec3(.68, .92, -.1), vec3(.6, 1.1, -.14), .014, .008));
  l = min(l, rod(p, vec3(.34 * w, .14, -.08), vec3(.7, .12, .04), .05, .034));
  l = min(l, rod(p, vec3(.7, .12, .04), vec3(.92, -.14, -.12), .034, .017));
  l = min(l, rod(p, vec3(.92, -.14, -.12), vec3(.98, -.34, -.15), .014, .008));
  l = min(l, rod(p, vec3(.3 * w, -.1, -.1), vec3(.64, -.4, .03), .052, .034));
  l = min(l, rod(p, vec3(.64, -.4, .03), vec3(.74, -.82, -.12), .034, .017));
  l = min(l, rod(p, vec3(.74, -.82, -.12), vec3(.68, -1.02, -.15), .014, .008));
  l = min(l, rod(p, vec3(.1, .74, .0), vec3(.3, .9, .08), .012, .009));
  l = min(l, length(p - vec3(.32, .915, .09)) - .032);
  if (l < r.x) r = vec2(l, 3.);
  return r;
}
vec2 scene(vec3 p) { vec2 r = beetle((p - BUG) / SIZE); r.x *= SIZE * .7; return r; }
vec3 normal(vec3 p) {
  const vec2 e = vec2(1., -1.) * .0016;
  return normalize(e.xyy * scene(p + e.xyy).x + e.yyx * scene(p + e.yyx).x + e.yxy * scene(p + e.yxy).x + e.xxx * scene(p + e.xxx).x);
}

/* Light split by fine grooves: the path difference picks the wavelength, and several orders add up. */
vec3 spectrum(float w) { vec3 x = (w - vec3(.64, .54, .45)) / vec3(.075, .065, .05); return exp(-x * x); }
vec3 grating(vec2 groove, vec3 v, float pitch) {
  float u = abs(dot((v + LIGHT).xy, groove)) * pitch;
  vec3 c = vec3(0.);
  for (float n = 1.; n < 6.; n++) c += spectrum(u / n) / (.6 + n * .4);
  return c;
}

vec3 room(vec3 d) {
  float top = smoothstep(.35, .8, d.y + .25 * d.x), strip = smoothstep(.05, .0, abs(d.x + .48) - .1) * smoothstep(-.6, .1, d.y);
  return vec3(.05, .055, .06) + vec3(1.25) * top * smoothstep(-.1, .5, d.z) + vec3(1.1) * strip + vec3(.22) * smoothstep(-.2, -.9, d.y);
}
vec3 film(float x) { return .5 + .5 * cos(6.2832 * (x + vec3(0., .33, .62))); }

vec3 shell(vec3 p, vec3 rd, float id) {
  vec3 n = normal(p), v = -rd, q = (p - BUG) / SIZE;
  float facing = max(dot(n, v), 0.), lit = max(dot(n, LIGHT), 0.);
  vec3 r = reflect(rd, n), c = film(uBug.x + (1. - facing) * .42 + q.y * .07 + (id == 2. ? .1 : 0.));
  c = pow(c, vec3(2.4));
  float gold = 0.;
  if (id == 3.) c = mix(vec3(.3, .29, .28), c, .3);
  if (id == 1. && uBug.w > .01) {
    vec2 g = vec2(abs(q.x) * 7.4, q.y * 5.4 + .4), f = fract(g) - .5;
    float on = smoothstep(.3, .24, length(f)) * step(.45, hash(floor(g) + 3.)) * step(floor(g).x, 2.);
    gold = on * uBug.w;
    c = mix(c, vec3(1., .66, .2), gold);
  }
  float rim = pow(1. - facing, 4.);
  vec3 o = vec3(.55, .33, .07) * gold * (.35 + lit) + c * (.02 + .2 * lit) * (id == 3. ? .3 : 1.) + mix(c, vec3(1.), .07 + rim * .55) * room(r) * (1. + rim);
  o += vec3(1.) * pow(max(dot(r, LIGHT), 0.), 90.) * 1.6;
  return o;
}

vec3 cover(vec2 p, vec3 v) { // the picture prop, fitted to the window
  vec2 q = p / vec2(.88, .98) * .5 + .5;
  float ratio = .88 / .98;
  vec2 s = uImageRatio > ratio ? vec2(ratio / uImageRatio, 1.) : vec2(1., uImageRatio / ratio);
  vec3 c = pow(texture(uImage, (q - .5) * s * .92 + .5).rgb, vec3(2.2));
  float l = dot(c, vec3(.3, .6, .1));
  vec2 g = normalize(vec2(sin(p.y * 5. + p.x * 2.), cos(p.x * 4.)));
  return c + grating(g, v, 1.5) * uFoil * .5 * smoothstep(.08, .7, l);
}

void main() {
  vec2 p = vUv * vec2(1., 1.4);
  if (uBack > .5) p.x = -p.x;
  vec3 at = vec3(p, 0.), rd = normalize(at - uEye), v = -rd;
  float cardEdge = box(p, vec2(1., 1.4), .1), win = box(p - vec2(0., .34), vec2(.9, .97), .05);
  vec3 c;

  // Foil: rings of grooves with an engraved line pattern
  vec2 q = p - vec2(0., .34);
  float a = atan(q.y, q.x), wave = length(q) * 22. + sin(a * 12.) * 1.2;
  vec2 groove = normalize(vec2(cos(a + .5 * sin(wave)), sin(a + .5 * sin(wave))));
  float line = smoothstep(.0, .5, abs(fract(wave * .8) - .5));
  float sheen = pow(max(1. - abs(dot(reflect(rd, vec3(0., 0., 1.)), normalize(vec3(.35, .55, -.0))) - .12), 0.), 9.);
  vec3 foil = vec3(.2, .205, .21) + vec3(.55) * sheen + grating(groove, v, 1.9 + .5 * line) * uFoil * .95;
  foil *= .72 + .28 * line;

  if (uBack > .5) {
    // The back: the burst fills the card, with a dark field for the text
    float field = box(p, vec2(.84, 1.24), .05);
    vec3 inner = uStock + foil * .035 * smoothstep(.35, .5, abs(fract(wave * .4) - .5));
    c = mix(inner, foil, smoothstep(-uPx, uPx, field));
  } else {
    c = mix(uStock, foil, smoothstep(-uPx, uPx, box(p, vec2(.92, 1.33), .06)));
    // Fine foil line round the window
    c = mix(c, foil * 1.25, 1. - smoothstep(.0, uPx * 1.5, abs(win) - .008));
    if (win < 0.) {
      if (uHasImage > .5) {
        vec3 hit = at + rd * (uDepth * .25 / max(-rd.z, .2));
        c = cover(hit.xy - vec2(0., .34), v);
      } else {
        // Into the box: back wall or side walls, whichever comes first
        float tb = uDepth / max(-rd.z, .05);
        vec2 lim = vec2(.9, .97) , ts = (sign(rd.xy) * lim - q) / (rd.xy + sign(rd.xy) * 1e-4);
        float t = min(tb, min(ts.x, ts.y));
        vec3 h = at + rd * t; vec2 b = h.xy - vec2(0., .28);
        float far = length(b), ang = atan(b.y, b.x);
        if (t == tb) {
          float ray = floor(ang / 6.2832 * 180.), alt = mod(ray, 2.);
          vec2 g = normalize(vec2(cos(ang + (alt - .5) * .9), sin(ang + (alt - .5) * .9)));
          vec3 split = grating(g, v, 1.5 + alt * .35);
          split = mix(vec3(dot(split, vec3(.33))), split, .62);
          c = uStock * .8 + split * uFoil * (.2 - .11 * alt) * smoothstep(.1, .9, far);
          float sh = 1., s = .05; // the shadow of the beetle
          for (int i = 0; i < 18; i++) { float d = scene(h + LIGHT * s).x; sh = min(sh, 7. * d / s); s += clamp(d, .03, .14); if (sh < .02) break; }
          c *= .16 + .84 * clamp(sh, 0., 1.);
        } else {
          c = uStock * .7 + vec3(.03) * smoothstep(.02, .0, abs(fract(h.z * 9.) - .5) - .47) * uFoil;
          c *= smoothstep(-uDepth, 0., h.z) * .7 + .3;
        }
      }
    }
    if (uHasImage < .5) {
      // The beetle, which may also stand in front of the frame
      float t = max((.42 - uEye.z) / rd.z, 0.), end = (-.62 - uEye.z) / rd.z, id = 0., near = 1.;
      vec3 pos = uEye;
      for (int i = 0; i < 84; i++) {
        vec3 s = uEye + rd * t; vec2 r = scene(s);
        if (r.x < near) { near = r.x; pos = s; id = r.y; }
        if (r.x < .0008 || t > end) break;
        t += r.x;
      }
      float cov = clamp(1. - (near - .0008) / (uPx * .9), 0., 1.);
      if (pos.z < 0. && win > 0.) cov = 0.;
      if (cov > 0.) c = mix(c, shell(pos, rd, id), cov);
    }
  }
  // Varnish: one soft window of light sliding over everything
  vec3 r = reflect(rd, vec3(0., 0., 1.));
  float g0 = r.x * .8 + r.y * .55 + p.x * .35 + p.y * .2 - .42;
  c += vec3(.03) * smoothstep(.17, .13, abs(g0)) + vec3(.03) * smoothstep(.03, .015, abs(g0 - .24));
  c = c * (1. + c * .12) / (1. + c * .42);
  outColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.);
}`,o=4.6,s=[{label:`Length`,value:`58 mm`},{label:`Home`,value:`Old oak`},{label:`Awake`,value:`Night`}];function c({name:e=`Vesper Horn`,number:t=`07 / 12`,facts:c=s,children:l=`Turn the card slowly and the shell changes colour.`,creature:u,image:d,alt:f,foil:p=1,depth:m=.7,tilt:h=24,stock:g=`#0b0c0d`,onFlip:_,className:v,style:y}){let b=n.useRef(null),x=n.useRef(null),S=n.useRef(null),C=n.useRef(null),[w,T]=n.useState(!1),[E,D]=n.useState(!1),{hue:O=.3,horn:k=1,girth:A=1,spots:j=0}=u??{},M=n.useRef({hue:O,horn:k,girth:A,spots:j,foil:p,depth:m,tilt:h,stock:g,image:d}),N=n.useRef(_);return n.useEffect(()=>{N.current=_},[_]),n.useEffect(()=>{M.current={hue:O,horn:k,girth:A,spots:j,foil:p,depth:m,tilt:h,stock:g,image:d},C.current?.refresh()},[O,k,A,j,p,m,h,g,d]),n.useEffect(()=>{if(b.current&&x.current&&S.current)return C.current=function(e,t,n,r,s,c){let l=matchMedia(`(prefers-reduced-motion: reduce)`),u=document.createElement(`canvas`),d=u.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`}),f=d&&function(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,i],[e.FRAGMENT_SHADER,a]]){let i=e.createShader(n);if(!i)return null;e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost()&&console.error(`HoloCollectible:`,e.getShaderInfoLog(i)),e.attachShader(t,i),e.deleteShader(i)}return e.linkProgram(t),e.getProgramParameter(t,e.LINK_STATUS)?t:null}(d),p=new AbortController,{signal:m}=p,h={x:0,y:0},g={x:0,y:0},_={x:0,y:0},v=0,y=0,b=0,x=!1,S=!1,C=0,w=null,T=null,E=``,D=1,O=()=>{};if(d&&f){n.append(u),d.useProgram(f);let e=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,e),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW),d.enableVertexAttribArray(0),d.bindAttribLocation(f,0,`p`),d.vertexAttribPointer(d.getAttribLocation(f,`p`),2,d.FLOAT,!1,0,0);let t=e=>d.getUniformLocation(f,e),i={eye:t(`uEye`),stock:t(`uStock`),bug:t(`uBug`),back:t(`uBack`),foil:t(`uFoil`),depth:t(`uDepth`),has:t(`uHasImage`),ratio:t(`uImageRatio`),px:t(`uPx`)};O=()=>{if(d.isContextLost()||!u.width)return;let e=r(),t=h.x*Math.PI/180,n=h.y*Math.PI/180,a=Math.cos(n)<0,s=a?-1:1,c=-Math.sin(n)*Math.cos(t)*o*s,l=Math.sin(t)*o,f=Math.abs(Math.cos(n)*Math.cos(t))*o;d.viewport(0,0,u.width,u.height),d.uniform3f(i.eye,c,l,Math.max(f,.3)),d.uniform3fv(i.stock,function(e){let t=document.createElement(`canvas`);t.width=t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)return[0,0,0];n.fillStyle=e,n.fillRect(0,0,1,1);let[r=0,i=0,a=0]=n.getImageData(0,0,1,1).data;return[r,i,a].map(e=>(e/255)**2.2)}(e.stock)),d.uniform4f(i.bug,e.hue,e.horn,e.girth,e.spots),d.uniform1f(i.back,+!!a),d.uniform1f(i.foil,e.foil),d.uniform1f(i.depth,e.depth),d.uniform1f(i.has,T&&E?1:0),d.uniform1f(i.ratio,D),d.uniform1f(i.px,2/u.width),d.drawArrays(d.TRIANGLES,0,3)},u.addEventListener(`webglcontextlost`,()=>{u.style.display=`none`,c()},{signal:m})}else c();function k(){let e=r().image??``;if(!d||e===E)return;if(E=e,!e){N();return}let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{if(!(m.aborted||E!==e)){T??=d.createTexture(),d.bindTexture(d.TEXTURE_2D,T),d.pixelStorei(d.UNPACK_FLIP_Y_WEBGL,!0),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,t),d.generateMipmap(d.TEXTURE_2D);for(let e of[d.TEXTURE_WRAP_S,d.TEXTURE_WRAP_T])d.texParameteri(d.TEXTURE_2D,e,d.CLAMP_TO_EDGE);d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),D=t.naturalWidth/t.naturalHeight,N()}},t.onerror=()=>{E===e&&(E=``,console.warn(`HoloCollectible: the picture did not load. Does its server allow CORS?`),N())},t.src=e}let A=()=>{t.style.transform=`rotateX(${h.x.toFixed(2)}deg) rotateY(${h.y.toFixed(2)}deg)`,e.style.setProperty(`--hc-lean`,String(Math.sin(h.y*Math.PI/180).toFixed(3)))};function j(){let t=e.clientWidth,n=Math.round(Math.min(t*Math.min(Math.max(devicePixelRatio||1,1.5),2),1100)),r=Math.round(n*1.4);(u.width!==n||u.height!==r)&&(u.width=n,u.height=r)}function M(e){y=0;let t=Math.min((e-b)/1e3,1/30);b=e,C>0&&!w&&(C-=t,_.y=Math.sin(C*2.1)*16*Math.min(1,C),_.x=Math.cos(C*1.7)*7*Math.min(1,C));let n=v*180+_.y;w||(g.y+=((n-h.y)*62-g.y*10.5)*t,h.y+=g.y*t),g.x+=((_.x-h.x)*62-g.x*10.5)*t,h.x+=g.x*t,A(),O(),!(!w&&C<=0&&Math.abs(n-h.y)<.02&&Math.abs(_.x-h.x)<.02&&Math.hypot(g.x,g.y)<.05)&&x&&!document.hidden&&(y=requestAnimationFrame(M))}function N(){l.matches?(h.x=0,h.y=v*180,C=0,A(),O()):!y&&x&&!document.hidden&&(b=performance.now(),y=requestAnimationFrame(M))}let P=e=>{let t=v&1;v=e,(e&1)!==t&&s(!!(e&1))};e.addEventListener(`pointermove`,t=>{if(l.matches)return;C=0;let n=e.getBoundingClientRect(),i=(t.clientX-n.left)/n.width-.5,a=(t.clientY-n.top)/n.height-.5;if(w){let e=(t.clientX-w.x)/n.width*170,i=performance.now(),o=w.from+e;g.y=g.y*.6+(o-h.y)/Math.max((i-w.t)/1e3,.008)*.4,h.y=o,w.t=i,w.far=Math.max(w.far,Math.hypot(t.clientX-w.x,t.clientY-w.y)),_.x=-a*r().tilt}else t.pointerType===`mouse`&&(_.y=i*2*r().tilt,_.x=-a*2*r().tilt);N()},{signal:m}),e.addEventListener(`pointerleave`,()=>{w||(_.x=_.y=0,N())},{signal:m}),e.addEventListener(`pointerdown`,e=>{e.button!==0||l.matches||(w={id:e.pointerId,x:e.clientX,y:e.clientY,from:h.y,far:0,t:performance.now()},g.y=0,C=0,N())},{signal:m});let F=e=>{if(!w||e.pointerId!==w.id)return;let t=w.far>8;w=null,_.x=_.y=0,t&&(I=performance.now(),Math.abs(g.y)>1400&&(g.y=Math.sign(g.y)*1400),P(Math.round((h.y+g.y*.18)/180))),N()},I=0;addEventListener(`pointerup`,F,{signal:m}),addEventListener(`pointercancel`,F,{signal:m}),e.addEventListener(`click`,e=>{performance.now()-I<250&&(e.stopPropagation(),e.preventDefault())},{signal:m,capture:!0}),document.addEventListener(`visibilitychange`,N,{signal:m}),l.addEventListener(`change`,N,{signal:m});let L=new ResizeObserver(()=>{j(),O()});L.observe(e);let R=new IntersectionObserver(([e])=>{(x=!!e?.isIntersecting)&&!S&&(S=!0,C=l.matches?0:3.4),N()},{threshold:.25});return R.observe(e),j(),A(),k(),O(),{flip(){C=0,_.y=0,P(v+1),N()},refresh(){k(),y||O()},stop(){cancelAnimationFrame(y),p.abort(),L.disconnect(),R.disconnect(),d&&(d.deleteTexture(T),d.deleteProgram(f),d.getExtension(`WEBGL_lose_context`)?.loseContext()),u.remove()}}}(b.current,x.current,S.current,()=>M.current,e=>{T(e),N.current?.(e)},()=>D(!0)),()=>{C.current?.stop(),C.current=null}},[]),r.jsxs(`article`,{ref:b,className:[`hc`,v].filter(Boolean).join(` `),style:{"--hc-stock":g,"--hc-fit":Math.max(.56,Math.min(1,17/e.length)).toFixed(3),...y},children:[r.jsxs(`div`,{ref:x,className:`hc-body`,children:[r.jsx(`div`,{ref:S,className:`hc-print`,"data-flat":E||void 0,role:`img`,"aria-label":f??e,children:E&&d&&r.jsx(`img`,{src:d,alt:``})}),r.jsxs(`div`,{className:`hc-face`,"aria-hidden":w,children:[r.jsxs(`div`,{className:`hc-head`,children:[r.jsx(`h3`,{className:`hc-name`,children:e}),t&&r.jsx(`p`,{className:`hc-number`,children:t})]}),c.length>0&&r.jsx(`dl`,{className:`hc-facts`,children:c.map(e=>r.jsxs(`div`,{children:[r.jsx(`dt`,{children:e.label}),r.jsx(`dd`,{children:e.value})]},e.label))})]}),r.jsxs(`div`,{className:`hc-face hc-back`,"aria-hidden":!w,children:[r.jsx(`p`,{className:`hc-back-name`,"aria-hidden":`true`,children:e}),r.jsx(`div`,{className:`hc-story`,children:l})]})]}),r.jsx(`button`,{type:`button`,className:`hc-turn`,"aria-pressed":w,"aria-label":`Turn over: ${e}`,onClick:()=>C.current?.flip()})]})}var l=[{name:`Moss Scarab`,number:`03 / 12`,creature:{hue:.55,horn:0,girth:1.14,spots:1},facts:[`31 mm`,`Fern floor`,`Dusk`],story:`Lives under wet fern and only comes out when the light goes. The gold marks sit in a different place on every one.`},{name:`Vesper Horn`,number:`07 / 12`,creature:{hue:.9,horn:1.15,girth:1,spots:0},facts:[`58 mm`,`Old oak`,`Night`],story:`Lifts bark with its horn to get at the sap. Turn the card slowly and the shell runs from green to copper.`},{name:`Ember Beetle`,number:`11 / 12`,creature:{hue:.12,horn:.5,girth:.88,spots:0},facts:[`22 mm`,`Dry scrub`,`Noon`],story:`Sits still on hot stone at midday, when everything else hides. From below it is almost black.`}];function u(){return r.jsxs(`main`,{className:`hcd`,children:[r.jsx(`h1`,{children:`Twelve beetles that never lived`}),r.jsx(`div`,{className:`hcd-set`,children:l.map(e=>r.jsx(c,{name:e.name,number:e.number,creature:e.creature,alt:`${e.name}, an invented beetle behind the window of a foil card`,facts:[{label:`Length`,value:e.facts[0]},{label:`Home`,value:e.facts[1]},{label:`Awake`,value:e.facts[2]}],children:e.story},e.name))}),r.jsx(`p`,{children:`Drag a card to spin it. Press to read the back.`})]})}export{u as default};