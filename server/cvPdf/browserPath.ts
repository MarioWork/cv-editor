import { existsSync } from 'node:fs';

// Installed Chrome or Edge, whose headless mode renders the PDF exactly like Chrome's "Save as PDF".
export function findBrowserPath(): string | undefined {
  const localAppData = process.env.LOCALAPPDATA ?? '';

  return [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    `${localAppData}/Google/Chrome/Application/chrome.exe`,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((browserPath) => browserPath && existsSync(browserPath));
}
