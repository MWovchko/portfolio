// Renders the résumé PDF, the résumé preview picture and the link-preview image from the built site.
// Run `npm run render` after changing content.mjs, then commit the three files in assets/.
// Needs Playwright (npm i -g playwright && npx playwright install chromium) on your computer.
// Vercel never runs this; it only runs build.mjs and uses the committed files.
const { chromium } = require("playwright");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const site = path.join(root, "site");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

const server = http.createServer((req, res) => {
  let file = path.join(site, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
  if (!file.startsWith(site)) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404).end("not found");
  res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  try {
    const resume = await browser.newPage();
    await resume.goto(base + "/resume/", { waitUntil: "networkidle" });
    await resume.evaluate(() => document.fonts.ready);
    await resume.emulateMedia({ media: "print" });
    await resume.pdf({
      path: path.join(root, "assets/maxwell-wovchko-resume.pdf"),
      format: "Letter",
      printBackground: true,
      preferCSSPageSize: true,
    });

    // A picture of the printed page for the résumé section on the home page.
    // Letter is 816x1056 CSS px; the body padding stands in for the print margins.
    const preview = await browser.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 1.25 });
    await preview.goto(base + "/resume/", { waitUntil: "networkidle" });
    await preview.emulateMedia({ media: "print" });
    await preview.addStyleTag({ content: "body{padding:.5in .6in !important;background:#fff}" });
    await preview.evaluate(() => document.fonts.ready);
    await preview.screenshot({
      path: path.join(root, "assets/resume-preview.jpg"),
      type: "jpeg",
      quality: 86,
      clip: { x: 0, y: 0, width: 816, height: 1056 },
    });

    const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await og.goto(base + "/og/", { waitUntil: "networkidle" });
    await og.evaluate(() => document.fonts.ready);
    await og.screenshot({ path: path.join(root, "assets/og.jpg"), type: "jpeg", quality: 88 });
  } finally {
    await browser.close();
    server.close();
  }
  console.log("rendered assets/maxwell-wovchko-resume.pdf, assets/resume-preview.jpg and assets/og.jpg");
})();
