var e=`'use client';

import { useEffect, useRef, useState } from 'react';
import './LiquidGlass.css';

export interface LiquidGlassProps {
  /** The song titles. There are three melodies, which repeat. */
  songs?: string[];
  /** Name below the title. */
  artist?: string;
  /** Colour set: 0 violet, 1 lagoon, 2 ember. */
  palette?: number;
  /** Blur inside the glass, 0 to 1. */
  light?: number;
  /** How strongly the edge bends the light, 0 to 1. */
  detail?: number;
  /** Speed of the ribbon. 1 is normal. */
  speed?: number;
  /** Stops the motion. */
  paused?: boolean;
}

type Finish = {
  speed?: number;
  detail?: number;
  light?: number;
  palette?: number;
  paused?: boolean;
};
type Props = Finish & {
  shader: string;
  mesh?: boolean;
  region?: React.RefObject<HTMLDivElement | null>;
};
const flat = \`attribute vec3 position;void main(){gl_Position=vec4(position,1.);}\`;
const solid = \`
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
}\`;
// Sweep a circular tube along a closed trefoil, using its tangent to orient each ring.
function knot() {
  const vertices = [],
    indices = [];
  const rings = 288,
    sides = 64;
  for (let i = 0; i <= rings; i++) {
    const a = (i * Math.PI * 2) / rings,
      { sin, cos, hypot } = Math;
    const x = sin(a) + 2 * sin(2 * a),
      y = cos(a) - 2 * cos(2 * a),
      z = -sin(3 * a);
    const dx = cos(a) + 4 * cos(2 * a),
      dy = -sin(a) + 4 * sin(2 * a),
      dz = -3 * cos(3 * a);
    const l = hypot(dx, dy),
      d = hypot(dx, dy, dz);
    for (let j = 0; j <= sides; j++) {
      const b = (j * Math.PI * 2) / sides;
      const u = cos(b),
        v = sin(b);
      const nx = (-dy * u - (dx * dz * v) / d) / l,
        ny = (dx * u - (dy * dz * v) / d) / l,
        nz = (l * v) / d;
      const radius = 0.74 + 0.095 * sin(6 * a + 0.4);
      vertices.push(
        x + radius * nx,
        y + radius * ny,
        z + radius * nz,
        nx,
        ny,
        nz,
      );
      if (i < rings && j < sides) {
        const k = i * (sides + 1) + j,
          r = k + sides + 1;
        indices.push(k, r, k + 1, k + 1, r, r + 1);
      }
    }
  }
  return { v: new Float32Array(vertices), ix: new Uint16Array(indices) };
}

function Surface({
  shader,
  mesh = false,
  region,
  speed = 1,
  light = 0.5,
  detail = 0.5,
  palette = 0,
  paused = false,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const settings = useRef({ speed, light, detail, palette, paused });
  const [lost, setLost] = useState(false);
  useEffect(() => {
    settings.current = { speed, light, detail, palette, paused };
    ref.current?.dispatchEvent(new Event("finish"));
  }, [speed, light, detail, palette, paused]);
  useEffect(() => {
    const canvas = ref.current!,
      stage = canvas.parentElement!;
    const gl = canvas.getContext("webgl", {
      alpha: mesh,
      depth: mesh,
      antialias: mesh,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      setLost(true);
      return;
    }
    const program = gl.createProgram()!;
    for (const [type, code] of [
      [gl.VERTEX_SHADER, mesh ? solid : flat],
      [gl.FRAGMENT_SHADER, shader],
    ] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        gl.deleteProgram(program);
        setLost(true);
        return;
      }
      gl.attachShader(program, s);
      gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      setLost(true);
      return;
    }
    gl.useProgram(program);
    const data = mesh
      ? knot()
      : {
          v: new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
          ix: new Uint16Array([0, 1, 2]),
        };
    const vb = gl.createBuffer(),
      ib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, data.v, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.ix, gl.STATIC_DRAW);
    for (const [i, name] of ["position", "normal"].entries()) {
      const attr = gl.getAttribLocation(program, name);
      if (attr >= 0) {
        gl.enableVertexAttribArray(attr);
        gl.vertexAttribPointer(
          attr,
          3,
          gl.FLOAT,
          false,
          mesh ? 24 : 12,
          i * 12,
        );
      }
    }
    if (mesh) gl.enable(gl.DEPTH_TEST);
    const u = Object.fromEntries(
      [
        "t",
        "resolution",
        "aspect",
        "light",
        "detail",
        "palette",
        "pointer",
        "box",
        "offset",
      ].map((name) => [name, gl.getUniformLocation(program, name)]),
    );
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      t = 0,
      last = 0,
      raf = 0,
      visible = true;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const draw = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const o = settings.current;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const animate = !media.matches && !o.paused && o.speed > 0;
      if (animate) t += dt * o.speed;
      const k = media.matches ? 1 : 1 - Math.exp(-dt * 9);
      x += (tx - x) * k;
      y += (ty - y) * k;
      gl.uniform1f(u.t!, t);
      gl.uniform1f(u.light!, o.light);
      gl.uniform1f(u.detail!, o.detail);
      gl.uniform1f(u.palette!, o.palette);
      gl.uniform2f(u.pointer!, x, y);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, data.ix.length, gl.UNSIGNED_SHORT, 0);
      if (animate || Math.abs(x - tx) + Math.abs(y - ty) > 0.0001) wake();
    };
    function wake() {
      if (!raf && visible && !document.hidden)
        raf = requestAnimationFrame(draw);
    }
    function resize() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      const scale = Math.min(
        devicePixelRatio || 1,
        1900 / Math.max(1, w),
        Math.sqrt(2000000 / Math.max(1, w * h)),
      );
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.uniform2f(u.resolution!, canvas.width, canvas.height);
      gl!.uniform1f(u.aspect!, w / Math.max(h, 1));
      gl!.uniform1f(u.offset!, w > 760 ? 0.315 : 0);
      if (region?.current) {
        const a = region.current.getBoundingClientRect(),
          b = canvas.getBoundingClientRect();
        gl!.uniform4f(
          u.box!,
          (a.left - b.left + a.width / 2) / h,
          (b.bottom - a.bottom + a.height / 2) / h,
          a.width / (2 * h),
          a.height / (2 * h),
        );
      }
      wake();
    }
    function point(e: PointerEvent) {
      const b = stage.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - 0.5;
      ty = (e.clientY - b.top) / b.height - 0.5;
      wake();
    }
    function leave() {
      tx = 0;
      ty = 0;
      wake();
    }
    function loss() {
      setLost(true);
      visible = false;
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      wake();
    });
    observer.observe(canvas);
    const sizing = new ResizeObserver(resize);
    sizing.observe(canvas);
    if (region?.current) sizing.observe(region.current);
    stage.addEventListener("pointermove", point);
    stage.addEventListener("pointerleave", leave);
    canvas.addEventListener("finish", wake);
    canvas.addEventListener("webglcontextlost", loss);
    media.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    resize();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      sizing.disconnect();
      stage.removeEventListener("pointermove", point);
      stage.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("finish", wake);
      canvas.removeEventListener("webglcontextlost", loss);
      media.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
      gl.deleteBuffer(vb);
      gl.deleteBuffer(ib);
      gl.deleteProgram(program);
    };
  }, [shader, mesh, region]);
  return (
    <canvas
      ref={ref}
      className="mt-surface"
      data-backend={lost ? "fallback" : "webgl"}
      aria-hidden="true"
      style={{
        display: lost ? "none" : "block",
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    />
  );
}


const shader = \`precision highp float;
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
}\`;
const titles = ['Afterglow', 'Blue Hour', 'Parallax'];
const notes = [
  [50, 57, 62, 64, 66, 64, 57, 54],
  [45, 52, 60, 64, 67, 62, 59, 52],
  [48, 55, 58, 63, 67, 62, 60, 55],
];
// Schedule a short original loop on the audio clock, only after a user gesture.
function loop(ctx: AudioContext, index: number) {
  const bus = ctx.createGain();
  bus.gain.value = 0.32;
  bus.connect(ctx.destination);
  let beat = 0,
    next = ctx.currentTime + 0.045;
  const schedule = () => {
    next = Math.max(next, ctx.currentTime);
    while (next < ctx.currentTime + 0.18) {
      for (const shift of beat % 4 === 0 ? [0, -12] : [0]) {
        const osc = ctx.createOscillator(),
          env = ctx.createGain();
        osc.frequency.value =
          440 * 2 ** ((notes[index % notes.length]![beat % 8]! + shift - 69) / 12);
        osc.type = shift ? "sine" : "triangle";
        env.gain.setValueAtTime(0, next);
        env.gain.linearRampToValueAtTime(0.22, next + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, next + 1.8);
        osc.connect(env).connect(bus);
        osc.start(next);
        osc.stop(next + 1.85);
      }
      beat++;
      next += 0.36;
    }
  };
  schedule();
  const timer = setInterval(schedule, 80);
  return () => {
    clearInterval(timer);
    bus.disconnect();
  };
}
export function LiquidGlass({
  songs = titles,
  artist = 'Aster Fields',
  ...props
}: LiquidGlassProps) {
  const region = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [track, setTrack] = useState(0),
    [playing, set] = useState(false),
    [error, fail] = useState(false);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) set(false);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      void audio.current?.close();
      audio.current = null;
    };
  }, []);
  useEffect(() => {
    const ctx = audio.current;
    if (!ctx) return;
    if (playing) return loop(ctx, track);
    void ctx.suspend();
  }, [playing, track]);
  async function toggle() {
    if (playing) {
      set(false);
      return;
    }
    try {
      audio.current ??= new AudioContext();
      await audio.current.resume();
      if (!document.hidden) set(true);
    } catch {
      fail(true);
    }
  }
  return (
    <section className="mg-scene">
      <Surface {...props} shader={shader} region={region} />
      <div className="mg-player" ref={region}>
        <div className="mg-track">
          <div
            aria-hidden="true"
            className="mg-art"
            style={{ filter: "hue-rotate(" + track * 90 + "deg)" }}
          >
            <i />
          </div>
          <div aria-live="polite">
            <strong>{songs[track]}</strong>
            <span>{error ? "Audio unavailable" : artist}</span>
          </div>
          <svg
            viewBox="0 0 32 32"
            width="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 13v6M10 8v16M16 3v26M22 9v14M28 13v6" />
          </svg>
        </div>
        <div
          className={"mg-wave " + (playing && !props.paused ? "mg-live" : "")}
          aria-hidden="true"
        >
          {Array.from({ length: 80 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  10 +
                  85 *
                    Math.abs(
                      Math.cos(i * 3.75 + track) * Math.sin(i * 0.15 + track),
                    ) +
                  "%",
                animationDelay: -i * 0.147 + "s",
              }}
            />
          ))}
        </div>
        <div className="mg-buttons">
          <button
            aria-label="Previous track"
            onClick={() => setTrack((track + songs.length - 1) % songs.length)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 4h3v16H4zM20 4 7 12l13 8z" />
            </svg>
          </button>
          <button
            aria-label={playing ? "Pause audio" : "Play audio"}
            onClick={toggle}
          >
            <svg viewBox="0 0 24 24">
              <path
                d={playing ? "M5 4h5v16H5zM14 4h5v16h-5z" : "M6 3v18l15-9z"}
              />
            </svg>
          </button>
          <button
            aria-label="Next track"
            onClick={() => setTrack((track + 1) % songs.length)}
          >
            <svg viewBox="0 0 24 24">
              <path d="M17 4h3v16h-3zM4 4l13 8-13 8z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};