import { expect, test } from "@playwright/test";
import { projects } from "../content/index.ts";
import { studio, studioRoutes } from "../content/studio.ts";

const routes = ["/", ...projects.map((p) => `/projects/${p.slug}`), ...studioRoutes];

for (const route of routes) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    // Not "networkidle": a playing film keeps its download open, so the page may never go idle.
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();

    // Load every lazy image, then check none are broken.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await expect
      .poll(() => page.$$eval("img", (imgs) => imgs.filter((i) => !i.complete).length), { timeout: 15_000 })
      .toBe(0);
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.naturalWidth === 0).map((i) => i.src));
    expect(broken).toEqual([]);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("unknown project is a 404", async ({ page }) => {
  const res = await page.goto("/projects/nope");
  expect(res?.status()).toBe(404);
});

for (const route of studioRoutes) {
  test(`${route} names the studio, shows the contact email and has working links`, async ({ page, request }) => {
    await page.goto(route);
    await expect(page).toHaveTitle(new RegExp(studio.name));
    await expect(page.locator("main")).toContainText(studio.name);
    await expect(page.locator(`main a[href^="mailto:${studio.email}"]`).first()).toBeVisible();
    const links = await page.$$eval("main a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!));
    for (const href of new Set(links)) {
      const [path, id] = href.split("#");
      const res = await request.get(path);
      expect(res.status(), href).toBe(200);
      if (id) expect(await res.text(), href).toContain(`id="${id}"`);
    }
  });
}
