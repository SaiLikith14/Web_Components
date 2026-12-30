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

void main(){
 vec2 p=(gl_FragCoord.xy-resolution*.5)/resolution.y;
 p=mat2(.81,.586,-.586,.81)*p;
 p+=pointer*vec2(-.19,.16);
 float u=t*.31;
 float x=p.x;
 float y=p.y+.25*sin(3.4*x+.5*sin(u))+.14*cos(x*5.+u)+.11*sin(4.*p.y+u);
 float f=(y*(12.+detail*10.)+1.3*sin(5.*p.y+x*4.-u)+u);
 f+=.7*sin(1.8*f+x*3.-u*.6);
 float z=.5+.5*sin(f);
 float crest=pow(z,5.);
 float sheen=pow(.5+.5*cos(f+.78*sin(x*6.+u)),14.);
 vec3 shadow=vec3(.055,.008,.017),base=vec3(.63,.056,.09),glow=vec3(1.,.52,.35);
 if(palette>.5){shadow=vec3(.014,.026,.082);base=vec3(.16,.25,.65);glow=vec3(.63,.83,1.);}
 if(palette>1.5){shadow=vec3(.058,.036,.025);base=vec3(.62,.45,.32);glow=vec3(1.,.93,.79);}
 float broad=.5+.5*cos(5.*y+3.*x-u);
 vec3 color=mix(shadow,base,z*.76+.21*broad);
 color+=glow*(.16+.68*light)*(.66*crest+.39*sheen)*(.55+.45*broad);
 color*=.6+.45*smoothstep(-.6,.6,p.y);
 float thread=sin(1120.*y+.7*f)*.008;
 gl_FragColor=vec4(color+grain()*.046+thread,1.);
}`;function c({title:e=`Sillage`,label:t=`Maison de parfum`,text:n=`Rose de nuit`,...i}){return r.jsxs(`section`,{className:`ms-scene`,children:[r.jsx(o,{...i,shader:s}),r.jsxs(`div`,{children:[r.jsx(`span`,{children:t}),r.jsx(`h1`,{children:e}),r.jsx(`em`,{children:n})]})]})}function l(){return r.jsxs(r.Fragment,{children:[r.jsx(`style`,{children:`body{margin:0}`}),r.jsx(c,{})]})}export{l as default};