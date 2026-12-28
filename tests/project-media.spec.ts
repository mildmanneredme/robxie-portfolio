import { expect, test } from "@playwright/test";
import { projects } from "../content/index.ts";

for (const route of ["/", "/projects/lumen"]) {
  test(`${route} links to the private Lumen reading room`, async ({ page }) => {
    await page.goto(route);
    const link = page.getByRole("link", { name: "Visit reading room (access code required)" });
    await expect(link).toHaveAttribute("href", "https://lumen-phi-five.vercel.app/");
    await expect(link).toHaveAttribute("target", "_blank");
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
    expect(await link.evaluate((a) => a.parentElement?.closest("a") === null)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

const nimblipFilms = [
  { route: "/", film: "gameplay" },
  { route: "/projects/nimblip", film: "feature" },
];

for (const { route, film } of nimblipFilms) {
  test(`${route} plays uncropped gameplay and pauses off screen`, async ({ page }) => {
    await page.goto(route);
    const video = page.locator(`video[src="/projects/nimblip/${film}.mp4"]`);
    await video.scrollIntoViewIfNeeded();
    await expect(video).toHaveCSS("object-fit", "contain");
    await expect(video).toHaveAttribute("poster", `/projects/nimblip/${film}-poster.webp`);
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 15_000 }).toBeGreaterThan(0);
    expect(await video.evaluate((v: HTMLVideoElement) => ({ width: v.videoWidth, height: v.videoHeight, muted: v.muted, inline: v.playsInline }))).toEqual({ width: 1280, height: 720, muted: true, inline: true });
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
}

test("reduced motion keeps the gameplay poster still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/nimblip");
  const video = page.locator('video[src="/projects/nimblip/feature.mp4"]');
  await video.scrollIntoViewIfNeeded();
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("poster", "/projects/nimblip/feature-poster.webp");
  await page.waitForTimeout(1000);
  expect(await video.evaluate((v: HTMLVideoElement) => ({ paused: v.paused, currentTime: v.currentTime }))).toEqual({ paused: true, currentTime: 0 });
});

for (const p of projects) {
  test(`${p.slug} opens with its feature film and says where the project is at`, async ({ page }) => {
    await page.goto(`/projects/${p.slug}`);
    await expect(page.locator(`video[src="${p.video.src}"]`)).toHaveCount(1);
    await expect(page.getByText(p.video.note, { exact: true })).toBeVisible();
    await expect(page.getByText(p.now, { exact: true })).toBeVisible();
  });
}

test("a chapter button jumps to that part of the film", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { video: film } = projects.find((p) => p.slug === "lumen")!;
  const last = film.chapters.at(-1)!;
  await page.goto("/projects/lumen");
  const video = page.locator(`video[src="${film.src}"]`);
  const button = page.getByRole("list", { name: "Video chapters" }).getByRole("button", { name: last.title });
  await button.click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 15_000 }).toBeGreaterThanOrEqual(last.at - 0.1);
  await expect(button).toHaveAttribute("aria-current", "true");
});

test("no film ends before its last chapter", async ({ page }) => {
  await page.goto("/");
  for (const p of projects) {
    const length = await page.evaluate(
      (src) =>
        new Promise<number>((resolve, reject) => {
          const v = document.createElement("video");
          v.preload = "metadata";
          v.onloadedmetadata = () => resolve(v.duration);
          v.onerror = () => reject(new Error(src));
          v.src = src;
        }),
      p.video.src,
    );
    expect(length, p.slug).toBeGreaterThan(p.video.chapters.at(-1)!.at + 3);
  }
});

for (const p of projects) {
  test(`${p.slug} shows a note from the creator only when there is one`, async ({ page }) => {
    await page.goto(`/projects/${p.slug}`);
    await expect(page.getByRole("heading", { name: "A note from the creator" })).toHaveCount(p.creatorNote ? 1 : 0);
    for (const para of p.creatorNote ?? []) await expect(page.locator("blockquote")).toContainText(para);
  });
}
