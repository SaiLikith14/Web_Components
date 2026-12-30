// Proves that the listed files of a component work alone: copies only them into an empty strict project, checks the types, builds it.
//   node tests/copy.mjs hero-sections/liquid-chrome
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { execFileSync } from 'node:child_process';
const id = process.argv[2], from = join('components', id), meta = JSON.parse(readFileSync(join(from, 'meta.json'), 'utf8'));
const name = meta.files.find((f) => f.endsWith('.tsx')).replace('.tsx', ''), dir = mkdtempSync(join(tmpdir(), 'copy-test-'));
mkdirSync(join(dir, 'src/ui'), { recursive: true });
for (const f of meta.files) cpSync(join(from, f), join(dir, 'src/ui', f));
symlinkSync(join(process.cwd(), 'node_modules'), join(dir, 'node_modules'), 'junction');
writeFileSync(join(dir, 'package.json'), '{"type":"module"}');
writeFileSync(join(dir, 'index.html'), '<!doctype html><meta name="viewport" content="width=device-width"><div id="root"></div><script type="module" src="/src/main.tsx"></script>');
writeFileSync(join(dir, 'src/main.tsx'), `import { createRoot } from 'react-dom/client';\nimport { ${name} } from './ui/${name}';\ncreateRoot(document.getElementById('root')!).render(<${name} />);\n`);
writeFileSync(join(dir, 'tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', lib: ['ES2022', 'DOM', 'DOM.Iterable'], jsx: 'react-jsx', types: ['vite/client'], strict: true, skipLibCheck: true, noEmit: true, preserveSymlinks: true }, include: ['src'] }));
try {
  const run = (js, ...a) => execFileSync(process.execPath, [join(process.cwd(), 'node_modules', js), ...a], { cwd: dir, stdio: 'pipe' }).toString();
  run('typescript/bin/tsc', '-p', '.'); run('vite/bin/vite.js', 'build', '--logLevel', 'error');
  const js = readdirSync(join(dir, 'dist/assets')).map((f) => `${f.split('.').pop()} ${Math.round(statSync(join(dir, 'dist/assets', f)).size / 1024)} KB`);
  console.log(`${name}: types and build pass with only ${meta.files.join(' + ')} (${js.join(', ')} with React)`);
} catch (e) { console.log(String(e.stdout || '') + String(e.stderr || e.message)); process.exitCode = 1; }
rmSync(join(dir, 'node_modules')); rmSync(dir, { recursive: true, force: true });
