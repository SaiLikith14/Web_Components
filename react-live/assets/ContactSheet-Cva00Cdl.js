var e=`'use client';

import { useEffect, useRef, useState } from 'react';

export interface ContactSheetProps {
  /** Address of the photo. From another site it needs CORS, or the plain photo with a soft zoom is shown. */
  src?: string;
  /** Describes the photo for people who cannot see it. */
  alt?: string;
  /** The second photo. */
  alternate?: string;
  /** Strength of the effect, 0.25 to 1.7. */
  intensity?: number;
  /** How fast it follows the pointer, 0.2 to 2. */
  speed?: number;
  /** Keeps the effect on without a pointer. */
  active?: boolean;
  /** Shows the plain photo. */
  disabled?: boolean;
  /** Extra class for the outer element. */
  className?: string;
  /** Shape of the frame, for example '4 / 5'. */
  aspectRatio?: string;
}

const vertex = \`attribute vec2 point;
varying vec2 uv;
void main(){uv=vec2(point.x*.5+.5,.5-point.y*.5);gl_Position=vec4(point,0.,1.);}\`;
const fragment = \`
precision highp float;
varying vec2 uv;
uniform sampler2D texA,texB;
uniform vec2 mouse,fitA,fitB,ratio;
uniform float time,p,power;
vec2 reflectUV(vec2 q){return 1.-abs(mod(q,2.)-1.);}
vec3 photo(vec2 q){return texture2D(texA,reflectUV(.5+(q-.5)*fitA)).rgb;}
vec3 other(vec2 q){return texture2D(texB,reflectUV(.5+(q-.5)*fitB)).rgb;}
void main(){
 vec2 v=uv;
 vec3 col=photo(v);
 float r=length((v-mouse)*ratio);
 vec2 dir=(v-mouse)/max(.001,r);
 vec2 g=vec2(5.,3.);vec2 id=floor(g*v);vec2 h=fract(g*v)-.5;
float delay=length(((id+.5)/g-mouse)*vec2(1.23,1.))*.82;
float k=smoothstep(delay,delay+.29,p*.68);
float scale=abs(cos(k*3.14159));
vec2 q=(id+.5+vec2(h.x/max(.01,scale),h.y))/g;
col=k<.5?photo(q):other(q);
if(abs(h.x)>.5*scale-.012*p*power||abs(h.y)>.5-.016*p*power)col=vec3(.07);
 gl_FragColor=vec4(col,1.);
}\`;

export function ContactSheet({
  src = 'https://sailikith14.github.io/Web_Components/react/photos/runner.webp',
  alternate = 'https://sailikith14.github.io/Web_Components/react/photos/runner-portrait.webp',
  alt = 'Runner in full stride in black and white',
  intensity = 1,
  speed = 1,
  active = false,
  disabled = false,
  className,
  aspectRatio = "16 / 10",
}: ContactSheetProps) {
  const root = useRef<HTMLButtonElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const [pinned, pin] = useState(false);
  const settings = useRef({ intensity, speed, active, disabled, pinned });
  useEffect(() => {
    settings.current = { intensity, speed, active, disabled, pinned };
    surface.current?.dispatchEvent(new Event("refresh"));
  }, [intensity, speed, active, disabled, pinned]);
  useEffect(() => {
    const node = root.current!,
      canvas = surface.current!;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    let x = 0.53,
      y = 0.46,
      tx = x,
      ty = y,
      amount = 0,
      clock = 0,
      last = 0,
      frame = 0;
    let over = false,
      focused = false,
      visible = true,
      ready = false,
      disposed = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const program = gl?.createProgram();
    const buffer = gl?.createBuffer();
    const textures: WebGLTexture[] = [];
    const uniforms = new Map<string, WebGLUniformLocation | null>();
    const uniform = (name: string) => uniforms.get(name) ?? null;
    const first = new Image(),
      second = new Image();
    function fallback() {
      ready = false;
      canvas.style.opacity = "0";
      node.dataset.renderer = "fallback";
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || disposed) return;
      const opts = settings.current;
      const goal =
        !opts.disabled && (opts.active || opts.pinned || over || focused)
          ? 1
          : 0;
      const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const k = reduced.matches
        ? 1
        : 1 - Math.exp(-delta * 12 * Math.max(0.15, opts.speed));
      amount += (goal - amount) * k;
      x += (tx - x) * k;
      y += (ty - y) * k;
      if (Math.abs(goal - amount) < 0.002) amount = goal;
      if (!reduced.matches) clock += delta * opts.speed;
      if (gl && ready) {
        gl.uniform2f(uniform("mouse"), x, y);
        gl.uniform1f(uniform("p"), amount);
        gl.uniform1f(uniform("time"), clock);
        gl.uniform1f(
          uniform("power"),
          Math.min(1.7, Math.max(0.15, opts.intensity)),
        );
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.style.opacity = "1";
      } else {
        const image = node.querySelector("img")!;
        image.style.transformOrigin = x * 100 + "% " + y * 100 + "%";
        image.style.transform = "scale(" + (1 + amount * 0.12) + ")";
      }
      if (
        !reduced.matches &&
        (amount !== goal || Math.abs(x - tx) + Math.abs(y - ty) > 0.0004)
      )
        wake();
    }
    function wake() {
      if (!frame && !disposed && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function resize() {
      if (ready && gl) {
        const w = Math.max(1, node.clientWidth),
          h = Math.max(1, node.clientHeight);
        const scale = Math.min(devicePixelRatio || 1, 1680 / Math.max(w, h), 2);
        canvas.width = Math.round(w * scale);
        canvas.height = Math.round(h * scale);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uniform("ratio"), w / h, 1);
        for (const [i, image] of [first, second].entries()) {
          const factor = w / h / (image.width / image.height);
          gl.uniform2f(
            uniform(i ? "fitB" : "fitA"),
            Math.min(1, factor),
            Math.min(1, 1 / factor),
          );
        }
      }
      wake();
    }
    function init() {
      if (disposed) return;
      if (!gl || !program || !buffer) {
        fallback();
        return;
      }
      for (const [kind, code] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment],
      ] as const) {
        const shader = gl.createShader(kind)!;
        gl.shaderSource(shader, code);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.warn(gl.getShaderInfoLog(shader));
          gl.deleteShader(shader);
          fallback();
          return;
        }
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        fallback();
        return;
      }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      const pos = gl.getAttribLocation(program, "point");
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      for (const name of [
        "texA",
        "texB",
        "fitA",
        "fitB",
        "mouse",
        "ratio",
        "time",
        "p",
        "power",
      ])
        uniforms.set(name, gl.getUniformLocation(program, name));
      for (const [i, image] of [first, second].entries()) {
        const texture = gl.createTexture()!;
        textures.push(texture);
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          image,
        );
        gl.uniform1i(uniform(i ? "texB" : "texA"), i);
      }
      ready = true;
      node.dataset.renderer = "webgl";
      resize();
    }
    function move(e: PointerEvent) {
      const r = node.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      over = e.pointerType !== "touch";
      wake();
    }
    function leave() {
      over = false;
      wake();
    }
    function focus() {
      focused = node.matches(":focus-visible");
      wake();
    }
    function blur() {
      focused = false;
      wake();
    }
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") {
        focused = false;
        over = false;
        pin(false);
        wake();
        return;
      }
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault();
      focused = true;
      tx = Math.max(
        0,
        Math.min(
          1,
          tx +
            0.06 *
              (Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft")),
        ),
      );
      ty = Math.max(
        0,
        Math.min(
          1,
          ty +
            0.06 *
              (Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp")),
        ),
      );
      wake();
    }
    const size = new ResizeObserver(resize);
    size.observe(node);
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    observer.observe(node);
    node.addEventListener("pointerenter", move);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerdown", move);
    node.addEventListener("pointerleave", leave);
    node.addEventListener("focus", focus);
    node.addEventListener("blur", blur);
    node.addEventListener("keydown", keys);
    canvas.addEventListener("refresh", wake);
    canvas.addEventListener("webglcontextlost", fallback);
    document.addEventListener("visibilitychange", wake);
    reduced.addEventListener("change", wake);
    fallback();
    first.crossOrigin = second.crossOrigin = "anonymous";
    first.src = src;
    second.src = alternate;
    Promise.all([first.decode(), second.decode()])
      .then(init)
      .catch(() => {
        if (!disposed) fallback();
      });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      node.removeEventListener("pointerenter", move);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerdown", move);
      node.removeEventListener("pointerleave", leave);
      node.removeEventListener("focus", focus);
      node.removeEventListener("blur", blur);
      node.removeEventListener("keydown", keys);
      canvas.removeEventListener("refresh", wake);
      canvas.removeEventListener("webglcontextlost", fallback);
      document.removeEventListener("visibilitychange", wake);
      reduced.removeEventListener("change", wake);
      textures.forEach((texture) => gl?.deleteTexture(texture));
      if (buffer) gl?.deleteBuffer(buffer);
      if (program) gl?.deleteProgram(program);
      if (!canvas.isConnected)
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src, alternate]);
  const fill = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  } as const;
  return (
    <button
      className={className}
      type="button"
      ref={root}
      aria-pressed={pinned}
      aria-label={alt + " — toggle effect"}
      onClick={() => pin((v) => !v)}
      style={{
        display: "block",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        aspectRatio,
        background: "#171717",
        border: 0,
        padding: 0,
        cursor: "crosshair",
        touchAction: "pan-y",
      }}
    >
      <img src={src} alt={alt} draggable={false} style={fill} />
      <canvas
        ref={surface}
        aria-hidden="true"
        style={{ ...fill, opacity: 0 }}
      />
    </button>
  );
}
`;export{e as default};