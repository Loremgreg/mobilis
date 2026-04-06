/**
 * Screenshot utility for Mobilis Physio
 * Usage: node screenshot.mjs [url] [label]
 * Default URL: http://localhost:3000
 * Saves to: ./screenshots/screenshot-N[-label].png
 */

import puppeteer from 'puppeteer';
import { mkdirSync, readdirSync } from 'fs';
import { join } from 'path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const dir = './screenshots';

mkdirSync(dir, { recursive: true });

// Auto-increment screenshot number
const existing = readdirSync(dir).filter(f => f.startsWith('screenshot-'));
const nextNum = existing.length + 1;
const filename = label
  ? `screenshot-${nextNum}-${label}.png`
  : `screenshot-${nextNum}.png`;

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

// Desktop viewport
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 10000 });

// Force all fade-in elements visible for screenshot
await page.evaluate(() => {
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
});
await new Promise(r => setTimeout(r, 500));

// Full page screenshot
await page.screenshot({
  path: join(dir, filename),
  fullPage: true
});

console.log(`Saved: ${join(dir, filename)}`);

// Also take a mobile screenshot
const mobileFilename = label
  ? `screenshot-${nextNum}-${label}-mobile.png`
  : `screenshot-${nextNum}-mobile.png`;

await page.setViewport({ width: 375, height: 812 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 10000 });

// Force all fade-in elements visible for mobile screenshot
await page.evaluate(() => {
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
});
await new Promise(r => setTimeout(r, 500));

await page.screenshot({
  path: join(dir, mobileFilename),
  fullPage: true
});

console.log(`Saved: ${join(dir, mobileFilename)}`);

await browser.close();
