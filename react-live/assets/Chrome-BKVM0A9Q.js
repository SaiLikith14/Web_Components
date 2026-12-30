var e=`'use client';

import { useEffect, useRef, useState } from 'react';
import './Chrome.css';

export interface ChromeProps {
  /** The large name. */
  title?: string;
  /** Small text above the name. */
  label?: string;
  /** Small text below the name. */
  text?: string;
  /** Colour set: 0 rainbow, 1 ice, 2 gold. */
  palette?: number;
  /** Amount of colour on the metal, 0 to 1. */
  light?: number;
  /** Thickness of the tube, 0 to 1. */
  detail?: number;
  /** Turning speed. 1 is normal. */
  speed?: number;
  /** Stops the turning. */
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

varying vec3 N,P;
void main(){
 vec3 normal=normalize(N);
 vec3 eye=normalize(vec3(0.,0.,12.)-P);
 vec3 dir=reflect(-eye,normal);
 float edge=1.-abs(dot(eye,normal));
 float bend=dir.y+.18*sin(4.*dir.x+pointer.x*3.)+.18*dir.z;
 float panel=smoothstep(.12,.16,bend)*(.36+.56*smoothstep(.15,.98,bend));
 panel+=.8*exp(-abs(bend+.55)*9.)+.35*(1.-smoothstep(-.94,-.68,bend));
 float strips=smoothstep(.93,.96,cos(dir.x*8.+dir.z*3.))*.68;
 float spec=pow(max(dot(dir,normalize(vec3(.5,1.,-.23))),0.),18.);
 float angle=atan(dir.x,dir.z);
 float phase=3.8*angle+6.*edge+5.*bend+1.3*sin(t*.52);
 vec3 film=.55+.45*cos(vec3(0.,2.1,4.3)+phase);
 if(palette>.5)film=mix(vec3(.37,.38,.59),vec3(.86,.99,1.),film.r);
 if(palette>1.5)film=mix(vec3(.86,.26,.06),vec3(1.,.9,.55),film.b);
 vec3 metal=vec3(.038,.045,.058)+vec3(panel+strips);
 vec3 c=metal*mix(vec3(1.),film*1.43,light);
 c+=film*light*(.2+.7*pow(edge,3.));
 c+=spec+.6*exp(-abs(bend-.115)*85.);
 c+=.44*pow(edge,6.);
 gl_FragColor=vec4(c+grain()*.014,1.);
}\`;
export function Chrome({
  title = 'Alloy',
  label = 'Form study　/　01',
  text = 'Move to rotate the sculpture.',
  ...props
}: ChromeProps) {
  return (
    <section className="mc-scene">
      <Surface shader={shader} mesh {...props} />
      <div>
        <p>{label}</p>
        <h1>
          {title}
          <sup>®</sup>
        </h1>
        <span>{text}</span>
      </div>
    </section>
  );
}
`;export{e as default};