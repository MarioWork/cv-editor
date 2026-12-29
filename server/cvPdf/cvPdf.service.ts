import type { Page } from 'puppeteer-core';
import type { CvDocument } from '../../src/types/models/index.ts';
import { findBrowserPath } from './browserPath.ts';

const PAGE_TIMEOUT_MS = 60_000;
const CV_URL_PATH = '/__cv';
const CV_PAGE_SELECTOR = '.cv-page';

// Answers the page's request for the saved CV with this one, so the PDF shows the editor as it is now, saved or not.
async function serveDocument(page: Page, cvDocument: CvDocument): Promise<void> {
  const body = JSON.stringify(cvDocument);

  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const isCvRequest = request.method() === 'GET' && new URL(request.url()).pathname === CV_URL_PATH;

    if (isCvRequest) void request.respond({ status: 200, contentType: 'application/json', body });
    else void request.continue();
  });
}

// Prints the editor at `editorUrl` to an A4 PDF with real text. No print dialog, so no wrong printer, paper size or
// image-only "Print to PDF" output.
export async function createCvPdf(cvDocument: CvDocument, editorUrl: string): Promise<Uint8Array> {
  const executablePath = findBrowserPath();

  if (!executablePath) throw new Error('Chrome or Edge not found. Install one, or set CHROME_PATH.');

  // Loaded on first use: the dev server starts faster without it.
  const { default: puppeteer } = await import('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath, headless: true });

  try {
    const page = await browser.newPage();

    await serveDocument(page, cvDocument);
    await page.goto(editorUrl, { waitUntil: 'networkidle0', timeout: PAGE_TIMEOUT_MS });
    await page.waitForSelector(CV_PAGE_SELECTOR);
    // A string, because it runs in the page and not in Node.
    await page.evaluate('document.fonts.ready');

    return await page.pdf({ preferCSSPageSize: true, printBackground: true });
  } finally {
    await browser.close();
  }
}
