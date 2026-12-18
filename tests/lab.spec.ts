import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const prefix of ["", "/fr"]) {
  test("Lab interactions " + prefix, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(prefix || "/");
    await page.locator(".theme").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator(".node button").nth(2).click();
    await expect(page.locator(".node-info")).toContainText("PostgreSQL");
    await page
      .locator(".finder .choices")
      .first()
      .locator("button")
      .nth(1)
      .click();
    await page.locator(".search input").fill("GraphRAG");
    await expect(page.locator(".entry").first()).toContainText("CodeMentor");
    await page.locator(".search input").fill("zzzz");
    await expect(page.locator(".entry")).toHaveCount(0);
    await page
      .locator(".finder .choices")
      .first()
      .locator("button")
      .last()
      .click();
    await page
      .locator("textarea")
      .fill("Python, JavaScript, Docker, React, Next.js");
    await expect(page.locator(".finder li")).toHaveCount(4);
    const audit = async () => {
      const a = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect
        .soft(
          a.violations.map((v) => [
            v.id,
            v.nodes.map((x) => x.target.join(" ")),
          ]),
          page.url(),
        )
        .toEqual([]);
    };
    await audit();
    const pages = await page
      .locator(".lab-grid a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    expect(pages.length).toBe(6);
    await page.setViewportSize({ width: 320, height: 760 });
    for (const path of pages) {
      expect((await page.goto(path))?.ok()).toBeTruthy();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
        "href",
        "https://oussama-portfolio-lake.vercel.app" + path,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      ).toBeTruthy();
      const choices = page.locator(".playground .choices button");
      if (path.endsWith("callqualify")) {
        await expect(page.locator(".score-head b")).toHaveText("67 %");
        await choices.last().click();
        await expect(page.locator(".score-head b")).toHaveText("33 %");
        await expect(page.locator(".mismatch")).toHaveCount(0);
        await choices.nth(2).click();
        await expect(page.locator(".mismatch")).toHaveCount(1);
      } else if (path.endsWith("rag")) {
        await expect(page.locator(".result")).toContainText("40%");
        await choices.last().click();
        await expect(page.locator("blockquote")).toHaveCount(2);
      } else if (path.endsWith("clementia")) {
        await page.locator(".playground .primary").click();
        await page.locator(".playground .primary").click();
        await expect(page.locator("blockquote").last()).toContainText(
          prefix ? "14 h" : "2 pm",
        );
      } else if (path.endsWith("jobs")) {
        await choices.first().click();
        await expect(page.locator(".job b").first()).toHaveText("2 / 3");
      } else if (path.endsWith("codementor")) {
        await page.locator(".code-button").first().click();
        await expect(page.locator("pre")).toContainText("def amount");
      } else {
        await page.locator("input").last().fill("0");
        await expect(page.locator(".result")).toContainText(
          prefix ? "6,40" : "6.40",
        );
        await page.locator("input").last().fill("150");
        await expect(page.locator(".result")).toHaveCount(0);
        await page.locator(".inputs button").click();
        await expect(page.locator(".result")).toContainText(
          prefix ? "5,20" : "5.20",
        );
      }
      await audit();
      await page.locator(".theme").click();
      await audit();
      await page.locator(".theme").click();
    }
    expect(errors).toEqual([]);
  });
}
