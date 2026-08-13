// Test print-to-PDF using Chrome CDP directly via agent-browser's --cdp flag
// or by spawning a small playwright script.
import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  // Generate PDF with A4 paper and CSS page size preference
  await page.pdf({
    path: "/home/z/my-project/scripts/print-a4.pdf",
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 },
  });

  console.log("PDF generated successfully");

  // Also take a screenshot to compare
  await page.emulateMedia({ media: "print" });
  await page.screenshot({
    path: "/home/z/my-project/scripts/print-emulated.png",
    fullPage: true,
  });

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
