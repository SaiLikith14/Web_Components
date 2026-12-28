// Shared headless browser for every tool here.
// Uses playwright-core from the parent Sirius-AI folder and an installed Chrome or Edge.
import { chromium } from 'playwright-core';
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// At most two browsers at a time, however many tools are started. The rest wait in line, first come first served.
const TURNS = 2, alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
const ticket = `sections-ticket-${Date.now()}-${process.pid}`, drop = (name) => rmSync(join(tmpdir(), name), { force: true });
const first = () => {
  const line = readdirSync(tmpdir()).filter((n) => n.startsWith('sections-ticket-')).sort();
  for (const n of line) { if (alive(Number(n.split('-')[3]))) return n === ticket; drop(n); }
  return true;
};
async function turn() {
  writeFileSync(join(tmpdir(), ticket), '');
  process.on('exit', () => drop(ticket));
  for (;;) {
    for (let i = 0; i < TURNS && first(); i++) {
      const lock = join(tmpdir(), `sections-browser-${i}.lock`);
      try { if (existsSync(lock) && !alive(Number(readFileSync(lock, 'utf8')))) rmSync(lock, { force: true }); writeFileSync(lock, String(process.pid), { flag: 'wx' }); drop(ticket); return () => rmSync(lock, { force: true }); } catch { /* taken */ }
    }
    await new Promise((ok) => setTimeout(ok, 400 + Math.random() * 400));
  }
}

export async function launch() {
  const executablePath = [
    process.env.CHROME_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].find((p) => p && existsSync(p));
  if (!executablePath) throw new Error('No Chrome or Edge found. Set CHROME_BIN.');
  const done = await turn();
  process.on('exit', done);
  const browser = await chromium.launch({
    executablePath,
    // GPU=1 draws WebGL with the graphics card, which is much faster. The default works on any machine.
    args: ['--no-first-run', '--disable-background-networking', ...(process.env.GPU ? ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])],
  });
  browser.on('disconnected', done);
  return browser;
}
