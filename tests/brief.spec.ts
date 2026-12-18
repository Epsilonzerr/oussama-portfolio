import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const locale of ["fr", "en"]) {
  const prefix = locale === "fr" ? "/fr" : "";
  test("Recruiter profiles " + locale, async ({ page, context }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(prefix || "/");
    await page.locator(".brief-link").click();
    for (const [i, topic] of ["ai", "backend", "automation"].entries()) {
      const path = "/profile/" + topic;
      if (i) await page.locator(".brief-select a").nth(i).click();
      await expect(
        page.locator(".brief-select a[aria-current]"),
      ).toHaveAttribute("href", prefix + path);
      await expect(page.locator(".brief article")).toHaveCount(3);
      await expect(page.locator(".brief-id a[download]")).toHaveAttribute(
        "href",
        "/cv/oussama-moustarzik-" + locale + ".pdf",
      );
      await expect(page.locator(".lang a:not([aria-current])")).toHaveAttribute(
        "href",
        (prefix ? "" : "/fr") + path,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        "https://oussama-portfolio-lake.vercel.app" + prefix + path,
      );
      await page.locator(".brief-tools button").first().click();
      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(page.url());
      for (const width of [1440, 768, 390, 320]) {
        await page.setViewportSize({ width, height: 880 });
        await page.evaluate(() => document.fonts.ready);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        if (
          process.env.BRIEF_SHOTS &&
          i === 0 &&
          prefix &&
          [320, 1440].includes(width)
        )
          await page.screenshot({
            path: "../brief-" + width + ".png",
            fullPage: true,
          });
      }
      for (const theme of ["dark", "light"]) {
        if (theme === "light") await page.locator(".theme").click();
        const audit = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        expect
          .soft(audit.violations.map((v) => [v.id, v.nodes[0].target]))
          .toEqual([]);
      }
      const pdf = await page.pdf({
        format: "A4",
        preferCSSPageSize: true,
        path: process.env.BRIEF_SHOTS
          ? "../brief-" + locale + "-" + topic + ".pdf"
          : undefined,
      });
      expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)).toHaveLength(
        1,
      );
      await page.locator(".theme").click();
    }
    await page.locator(".lang a:not([aria-current])").click();
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      prefix ? "en" : "fr",
    );
    await expect(page.locator(".brief-select a[aria-current]")).toHaveAttribute(
      "href",
      (prefix ? "" : "/fr") + "/profile/automation",
    );
  });
}
test("Manual copy works without clipboard permission", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/fr/profile/backend?test=1#main");
  await page.locator(".brief-tools button").first().click();
  await expect(page.locator(".brief-tools input")).toHaveValue(
    new URL(page.url()).origin + "/fr/profile/backend",
  );
});
