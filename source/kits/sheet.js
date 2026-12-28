// One shader over the whole canvas. Numbers and lists become uniforms by their length.
function sheet(canvas, body, alpha = false, keep = false) {
  const gl = canvas.getContext('webgl2', { alpha, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: keep, powerPreference: 'high-performance' }); if (!gl) throw new Error('no WebGL2');
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const p = gl.createProgram(); gl.attachShader(p, make(gl.VERTEX_SHADER, 'out vec2 v; void main() { v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; gl_Position = vec4(v * 2.0 - 1.0, 0.0, 1.0); }')); gl.attachShader(p, make(gl.FRAGMENT_SHADER, 'in vec2 v; out vec4 o; uniform vec2 uBox;\n' + body)); gl.linkProgram(p); gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
  const at = {}, spot = (n) => (at[n] ??= gl.getUniformLocation(p, n)), kept = {};
  return {
    gl, set(o) { gl.useProgram(p); for (const k in o) { const x = o[k]; typeof x === 'number' ? gl.uniform1f(spot(k), x) : x.length > 4 ? gl.uniform4fv(spot(k), x) : gl['uniform' + x.length + 'fv'](spot(k), x); } },
    size(W, H, k) { canvas.width = Math.round(W * k); canvas.height = Math.round(H * k); gl.viewport(0, 0, canvas.width, canvas.height); this.set({ uBox: [W, H] }); },
    picture(name, unit, source, { wrap = gl.CLAMP_TO_EDGE, mip = false } = {}) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, (kept[name] ??= gl.createTexture())); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.useProgram(p); gl.uniform1i(spot(name), unit); },
    draw() { gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.drawArrays(gl.TRIANGLES, 0, 3); },
  };
}
