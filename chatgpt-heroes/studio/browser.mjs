import { chromium } from 'playwright-core'
import { existsSync } from 'node:fs'
export function launch() {
  const executablePath = [
    process.env.CHROME_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ].find((p) => p && existsSync(p))
  return chromium.launch({ executablePath, args: ['--no-first-run', '--disable-background-networking'] })
}
