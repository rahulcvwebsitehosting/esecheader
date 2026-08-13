// Debug print CSS - inspect computed styles in print media mode
import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);

  // Switch to print media
  await page.emulateMedia({ media: "print" });

  // Inspect the A4 page computed styles in print media
  const result = await page.evaluate(() => {
    const a4Pages = document.querySelectorAll(".a4-page");
    const formPanel = document.querySelector(".form-panel");
    const previewPanel = document.querySelector(".preview-panel");
    const scrollArea = document.querySelector(".docx-preview-scroll");
    const pagesWrapper = document.querySelector(".docx-pages-wrapper");

    const cs = (el) => {
      if (!el) return null;
      const s = window.getComputedStyle(el);
      return {
        display: s.display,
        position: s.position,
        height: s.height,
        width: s.width,
        overflow: s.overflow,
        pageBreakAfter: s.pageBreakAfter,
        breakAfter: s.breakAfter,
      };
    };

    return {
      formPanel: cs(formPanel),
      previewPanel: cs(previewPanel),
      scrollArea: cs(scrollArea),
      pagesWrapper: cs(pagesWrapper),
      a4PageCount: a4Pages.length,
      a4Page0: cs(a4Pages[0]),
      a4Page1: cs(a4Pages[1]),
      a4Page2: cs(a4Pages[2]),
      // Check parent chain
      a4Page0Parent: a4Pages[0] ? a4Pages[0].parentElement?.className : null,
      a4Page0Grandparent: a4Pages[0] ? a4Pages[0].parentElement?.parentElement?.className : null,
    };
  });

  console.log(JSON.stringify(result, null, 2));

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
