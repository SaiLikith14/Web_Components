import{n as e,t}from"./index-WIBbN5Wa.js";var n=e(),r=t(),i=`attribute vec3 position;void main(){gl_Position=vec4(position,1.);}`,a=`
attribute vec3 position,normal;
uniform float t,aspect,detail,offset;
uniform vec2 pointer;
varying vec3 N,P;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 rotate(vec3 v){
 v.xz=spin(t*.21+pointer.x*1.6)*v.xz;
 v.yz=spin(-.17+pointer.y*1.25)*v.yz;
 v.xy=spin(.24+t*.05)*v.xy;
 return v;
}
void main(){
 P=rotate(position+normal*(detail-.5)*.42);
 N=rotate(normal);
 float size=offset==0. ? min(.118,aspect*.222) : min(.207,aspect*.137);
 gl_Position=vec4(P.xy*vec2(1./aspect,1.)*size+vec2(offset,0.),-P.z*.16,1.);
}`;function o({shader:e,mesh:t=!1,region:o,speed:s=1,light:c=.5,detail:l=.5,palette:u=0,paused:d=!1}){let f=n.useRef(null),p=n.useRef({speed:s,light:c,detail:l,palette:u,paused:d}),[m,h]=n.useState(!1);return n.useEffect(()=>{p.current={speed:s,light:c,detail:l,palette:u,paused:d},f.current?.dispatchEvent(new Event(`finish`))},[s,c,l,u,d]),n.useEffect(()=>{let n=f.current,r=n.parentElement,s=n.getContext(`webgl`,{alpha:t,depth:t,antialias:t,preserveDrawingBuffer:!0});if(!s){h(!0);return}let c=s.createProgram();for(let[n,r]of[[s.VERTEX_SHADER,t?a:i],[s.FRAGMENT_SHADER,e]]){let e=s.createShader(n);if(s.shaderSource(e,r),s.compileShader(e),!s.getShaderParameter(e,s.COMPILE_STATUS)){console.error(s.getShaderInfoLog(e)),s.deleteShader(e),s.deleteProgram(c),h(!0);return}s.attachShader(c,e),s.deleteShader(e)}if(s.linkProgram(c),!s.getProgramParameter(c,s.LINK_STATUS)){console.error(s.getProgramInfoLog(c)),s.deleteProgram(c),h(!0);return}s.useProgram(c);let l=t?function(){let e=[],t=[];for(let n=0;n<=288;n++){let r=n*Math.PI*2/288,{sin:i,cos:a,hypot:o}=Math,s=i(r)+2*i(2*r),c=a(r)-2*a(2*r),l=-i(3*r),u=a(r)+4*a(2*r),d=-i(r)+4*i(2*r),f=-3*a(3*r),p=o(u,d),m=o(u,d,f);for(let o=0;o<=64;o++){let h=o*Math.PI*2/64,g=a(h),_=i(h),v=(-d*g-u*f*_/m)/p,y=(u*g-d*f*_/m)/p,b=p*_/m,x=.74+.095*i(6*r+.4);if(e.push(s+x*v,c+x*y,l+x*b,v,y,b),n<288&&o<64){let e=n*65+o,r=e+64+1;t.push(e,r,e+1,e+1,r,r+1)}}}return{v:new Float32Array(e),ix:new Uint16Array(t)}}():{v:new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),ix:new Uint16Array([0,1,2])},u=s.createBuffer(),d=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,u),s.bufferData(s.ARRAY_BUFFER,l.v,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,d),s.bufferData(s.ELEMENT_ARRAY_BUFFER,l.ix,s.STATIC_DRAW);for(let[e,n]of[`position`,`normal`].entries()){let r=s.getAttribLocation(c,n);r>=0&&(s.enableVertexAttribArray(r),s.vertexAttribPointer(r,3,s.FLOAT,!1,t?24:12,e*12))}t&&s.enable(s.DEPTH_TEST);let m=Object.fromEntries([`t`,`resolution`,`aspect`,`light`,`detail`,`palette`,`pointer`,`box`,`offset`].map(e=>[e,s.getUniformLocation(c,e)])),g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=!0,w=matchMedia(`(prefers-reduced-motion: reduce)`),T=e=>{if(S=0,!C||document.hidden)return;let t=p.current,n=Math.min(.05,(e-(x||e))/1e3);x=e;let r=!w.matches&&!t.paused&&t.speed>0;r&&(b+=n*t.speed);let i=w.matches?1:1-Math.exp(-n*9);g+=(v-g)*i,_+=(y-_)*i,s.uniform1f(m.t,b),s.uniform1f(m.light,t.light),s.uniform1f(m.detail,t.detail),s.uniform1f(m.palette,t.palette),s.uniform2f(m.pointer,g,_),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT),s.drawElements(s.TRIANGLES,l.ix.length,s.UNSIGNED_SHORT,0),(r||Math.abs(g-v)+Math.abs(_-y)>1e-4)&&E()};function E(){!S&&C&&!document.hidden&&(S=requestAnimationFrame(T))}function D(){let e=n.clientWidth,t=n.clientHeight,r=Math.min(devicePixelRatio||1,1900/Math.max(1,e),Math.sqrt(2e6/Math.max(1,e*t)));if(n.width=Math.max(1,Math.round(e*r)),n.height=Math.max(1,Math.round(t*r)),s.viewport(0,0,n.width,n.height),s.uniform2f(m.resolution,n.width,n.height),s.uniform1f(m.aspect,e/Math.max(t,1)),s.uniform1f(m.offset,e>760?.315:0),o?.current){let e=o.current.getBoundingClientRect(),r=n.getBoundingClientRect();s.uniform4f(m.box,(e.left-r.left+e.width/2)/t,(r.bottom-e.bottom+e.height/2)/t,e.width/(2*t),e.height/(2*t))}E()}function O(e){let t=r.getBoundingClientRect();v=(e.clientX-t.left)/t.width-.5,y=(e.clientY-t.top)/t.height-.5,E()}function k(){v=0,y=0,E()}function A(){h(!0),C=!1}let j=new IntersectionObserver(([e])=>{C=!!e?.isIntersecting,E()});j.observe(n);let M=new ResizeObserver(D);return M.observe(n),o?.current&&M.observe(o.current),r.addEventListener(`pointermove`,O),r.addEventListener(`pointerleave`,k),n.addEventListener(`finish`,E),n.addEventListener(`webglcontextlost`,A),w.addEventListener(`change`,E),document.addEventListener(`visibilitychange`,E),D(),()=>{cancelAnimationFrame(S),j.disconnect(),M.disconnect(),r.removeEventListener(`pointermove`,O),r.removeEventListener(`pointerleave`,k),n.removeEventListener(`finish`,E),n.removeEventListener(`webglcontextlost`,A),w.removeEventListener(`change`,E),document.removeEventListener(`visibilitychange`,E),s.deleteBuffer(u),s.deleteBuffer(d),s.deleteProgram(c)}},[e,t,o]),r.jsx(`canvas`,{ref:f,className:`mt-surface`,"data-backend":m?`fallback`:`webgl`,"aria-hidden":`true`,style:{display:m?`none`:`block`,position:`absolute`,inset:0,width:`100%`,height:`100%`}})}var s=`precision highp float;
uniform float t,light,detail,palette,aspect;
uniform vec2 resolution,pointer;
float grain(){return fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;}

uniform vec4 box;
float rounded(vec2 p,vec2 b,float r){
 vec2 q=abs(p)-b+r;
 return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
}
vec3 field(vec2 q){
 vec2 p=q-vec2(aspect*.5,.5);
 p+=pointer*vec2(-.1,.08);
 p=mat2(.82,-.57,.57,.82)*p;
 float x=p.x,y=p.y+.19*sin(3.3*x+t*.44)+.17*sin(x*1.9-t*.31);
 float d=y+.07*sin(6.*x+t*.32);
 vec3 base=vec3(.052,.022,.18);
 vec3 cool=vec3(.19,.12,1.),mid=vec3(.77,.16,1.),warm=vec3(1.,.24,.13);
 if(palette>1.5){base=vec3(.04,.03,.06);cool=vec3(.24,.16,.32);mid=vec3(.98,.37,.18);warm=vec3(1.,.78,.23);}
 else if(palette>.5){base=vec3(.012,.08,.13);cool=vec3(.03,.49,.75);mid=vec3(.17,.94,.78);warm=vec3(.96,1.,.3);}
 vec3 c=mix(base,cool,exp(-abs(d-.13)*4.3));
 c=mix(c,mid,exp(-abs(d+.11)*6.));
 c=mix(c,warm,exp(-abs(d+.23)*6.)*smoothstep(-.65,.24,x));
 float edge=d+.025*cos(x*6.+t*.41);
 c+=vec3(.55,.48,.85)*exp(-abs(edge)*24.)*.87;
 c+=vec3(.48,.31,.2)*exp(-abs(edge+.235)*58.);
 c+=cool*.64*exp(-abs(edge-.29)*8.)*(1.-smoothstep(-.6,.5,x));
 c*=.52+.48*smoothstep(-.004,.07,edge);
 c+=mid*.62*exp(-abs(edge+.15)*11.);
 return c;
}
void main(){
 vec2 uv=gl_FragCoord.xy/resolution.y;
 vec2 p=uv-box.xy,b=box.zw;
 float unit=b.y;
 float radius=.255*unit;
 float d=rounded(p,b,radius);
 float pixel=1./resolution.y;
 vec3 c=field(uv);
 float shadow=rounded(p+vec2(.01,.15)*unit,b,radius);
 c*=1.-.44*exp(-max(0.,shadow)/(.28*unit));
 if(d<pixel*1.4){
 vec2 eps=vec2(.003*unit,0.);
 vec2 n=vec2(rounded(p+eps,b,radius)-rounded(p-eps,b,radius),rounded(p+eps.yx,b,radius)-rounded(p-eps.yx,b,radius));
 n/=max(length(n),.00001);
 float depth=max(-d,0.)/unit;
 float bevel=exp(-depth*17.);
 float dispersion=.009*bevel;
 vec2 bent=uv-.12*p-n*unit*(.17+.56*detail)*bevel;
 float spread=unit*(.012+.21*light)*(1.-bevel);
 vec3 glass=vec3(0.);
 for(int i=0;i<9;i++){
 float f=float(i);
 float a=f*2.39996;
 vec2 st=bent+spread*sqrt(f/8.)*vec2(cos(a),sin(a));
 glass+=field(st)/9.;
 }
 glass.r=mix(glass.r,field(bent+n*dispersion).r,bevel);
 glass.b=mix(glass.b,field(bent-n*dispersion).b,bevel);
 glass=glass*.74+vec3(.095,.085,.13)+.07*p.y/unit;
 float shine=dot(n,normalize(vec2(-.6+pointer.x,1.)));
 float spec=pow(abs(shine),5.);
 float rim=exp(-depth*115.)*(.46+.76*spec);
 glass+=rim+bevel*spec*.34+.18*exp(-abs(depth-.07)*82.)*spec;
 glass+=grain()*.035*light;
 c=mix(glass,c,smoothstep(-pixel,pixel,d));
 }
 gl_FragColor=vec4(c+grain()*.017,1.);
}`,c=[`Afterglow`,`Blue Hour`,`Parallax`],l=[[50,57,62,64,66,64,57,54],[45,52,60,64,67,62,59,52],[48,55,58,63,67,62,60,55]];function u({songs:e=c,artist:t=`Aster Fields`,...i}){let a=n.useRef(null),u=n.useRef(null),[d,f]=n.useState(0),[p,m]=n.useState(!1),[h,g]=n.useState(!1);return n.useEffect(()=>{let e=()=>{document.hidden&&m(!1)};return document.addEventListener(`visibilitychange`,e),()=>{document.removeEventListener(`visibilitychange`,e),u.current?.close(),u.current=null}},[]),n.useEffect(()=>{let e=u.current;if(e){if(p)return function(e,t){let n=e.createGain();n.gain.value=.32,n.connect(e.destination);let r=0,i=e.currentTime+.045,a=()=>{for(i=Math.max(i,e.currentTime);i<e.currentTime+.18;){for(let a of r%4==0?[0,-12]:[0]){let o=e.createOscillator(),s=e.createGain();o.frequency.value=440*2**((l[t%l.length][r%8]+a-69)/12),o.type=a?`sine`:`triangle`,s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(.22,i+.06),s.gain.exponentialRampToValueAtTime(1e-4,i+1.8),o.connect(s).connect(n),o.start(i),o.stop(i+1.85)}r++,i+=.36}};a();let o=setInterval(a,80);return()=>{clearInterval(o),n.disconnect()}}(e,d);e.suspend()}},[p,d]),r.jsxs(`section`,{className:`mg-scene`,children:[r.jsx(o,{...i,shader:s,region:a}),r.jsxs(`div`,{className:`mg-player`,ref:a,children:[r.jsxs(`div`,{className:`mg-track`,children:[r.jsx(`div`,{"aria-hidden":`true`,className:`mg-art`,style:{filter:`hue-rotate(`+d*90+`deg)`},children:r.jsx(`i`,{})}),r.jsxs(`div`,{"aria-live":`polite`,children:[r.jsx(`strong`,{children:e[d]}),r.jsx(`span`,{children:h?`Audio unavailable`:t})]}),r.jsx(`svg`,{viewBox:`0 0 32 32`,width:`30`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,children:r.jsx(`path`,{d:`M4 13v6M10 8v16M16 3v26M22 9v14M28 13v6`})})]}),r.jsx(`div`,{className:`mg-wave `+(p&&!i.paused?`mg-live`:``),"aria-hidden":`true`,children:Array.from({length:80},(e,t)=>r.jsx(`i`,{style:{height:10+85*Math.abs(Math.cos(t*3.75+d)*Math.sin(t*.15+d))+`%`,animationDelay:-t*.147+`s`}},t))}),r.jsxs(`div`,{className:`mg-buttons`,children:[r.jsx(`button`,{"aria-label":`Previous track`,onClick:()=>f((d+e.length-1)%e.length),children:r.jsx(`svg`,{viewBox:`0 0 24 24`,children:r.jsx(`path`,{d:`M4 4h3v16H4zM20 4 7 12l13 8z`})})}),r.jsx(`button`,{"aria-label":p?`Pause audio`:`Play audio`,onClick:async function(){if(p)m(!1);else try{u.current??=new AudioContext,await u.current.resume(),document.hidden||m(!0)}catch{g(!0)}},children:r.jsx(`svg`,{viewBox:`0 0 24 24`,children:r.jsx(`path`,{d:p?`M5 4h5v16H5zM14 4h5v16h-5z`:`M6 3v18l15-9z`})})}),r.jsx(`button`,{"aria-label":`Next track`,onClick:()=>f((d+1)%e.length),children:r.jsx(`svg`,{viewBox:`0 0 24 24`,children:r.jsx(`path`,{d:`M17 4h3v16h-3zM4 4l13 8-13 8z`})})})]})]})]})}function d(){return r.jsxs(r.Fragment,{children:[r.jsx(`style`,{children:`body{margin:0}`}),r.jsx(u,{})]})}export{d as default};