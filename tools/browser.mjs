// Shared headless browser for shot.mjs and check.mjs.
// Uses playwright-core from the parent Sirius-AI folder and an installed Chrome or Edge.
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';

export function launch() {
  const executablePath = [
    process.env.CHROME_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].find((p) => p && existsSync(p));
  if (!executablePath) throw new Error('No Chrome or Edge found. Set CHROME_BIN.');
  return chromium.launch({
    executablePath,
    args: ['--no-first-run', '--disable-background-networking', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
}
