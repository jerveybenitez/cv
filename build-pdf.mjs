// Builds Jervey_Benitez_CV.pdf from index.html with your installed Chrome or Edge.
// No npm packages and no server: run `node build-pdf.mjs`, then commit the PDF.
//
// The browser's own print engine is used (the same as Ctrl+P > Save as PDF),
// so the text in the PDF is real text: selectable, searchable and ATS-readable.
// Layout for print lives in the @media print section of styles.css.

import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const input = pathToFileURL(join(here, "index.html")).href;
const output = join(here, "Jervey_Benitez_CV.pdf");

const candidates = [
  process.env.CHROME_PATH,
  // Windows
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  // macOS
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  // Linux
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/microsoft-edge",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("Chrome or Edge not found. Set CHROME_PATH to its executable.");
  process.exit(1);
}

execFileSync(
  browser,
  [
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=15000", // let the web fonts and icons load first
    `--print-to-pdf=${output}`,
    input,
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);

const kb = Math.round(statSync(output).size / 1024);
console.log(`Wrote ${output} (${kb} KB) using ${browser}`);
