// A photo studio for metal and gloss: a plain room with a few bright windows, baked into one reflection map
function studio(T, renderer, wall, windows) {
  const room = new T.Scene(); room.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: wall, side: T.BackSide })));
  for (const [at, size, color, power] of windows) { const w = new T.Mesh(new T.PlaneGeometry(...size), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power), side: T.DoubleSide })); w.position.set(...at); w.lookAt(0, 0, 0); room.add(w); }
  const bake = new T.PMREMGenerator(renderer), map = bake.fromScene(room, 0.035).texture; bake.dispose(); return map;
}
