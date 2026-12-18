import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const prefix of ["", "/fr"]) {
  test("Recruiter questions and studies " + prefix, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 320, height: 800 });
    await page.addInitScript(() =>
      Object.defineProperty(window, "LanguageModel", {
        value: undefined,
        configurable: true,
      }),
    );
    await page.goto(prefix || "/");
    await page.locator('header a[href="#ask"]').click();
    expect(
      await page.evaluate(
        () =>
          document.querySelector("#ask h2")!.getBoundingClientRect().top >=
          document.querySelector(".header")!.getBoundingClientRect().bottom,
      ),
    ).toBeTruthy();
    const chat = page.locator(".assistant"),
      input = chat.locator("input");
    const buttons = chat.locator(".choices button");
    for (const [i, title] of ["CallQualify", "prompt", "Clementia"].entries()) {
      await buttons.nth(i).click();
      await expect(chat.locator(".answer a").last()).toContainText(
        new RegExp(title, "i"),
      );
    }
    await input.fill(prefix ? "Quel est son salaire ?" : "What is his salary?");
    await input.press("Enter");
    await expect(chat.locator(".answer a").last()).toHaveAttribute(
      "href",
      /^mailto:/,
    );
    await input.fill("GraphRAG");
    await input.press("Enter");
    await expect(chat.locator(".answer a").last()).toContainText("CodeMentor");
    await expect(chat.locator(".answer a").last()).toHaveAttribute(
      "href",
      prefix + "/projects/codementor",
    );
    await input.fill(
      prefix ? "Où télécharger le CV ?" : "Can I get his resume?",
    );
    await input.press("Enter");
    await expect(chat.locator(".answer a").last()).toHaveAttribute(
      "href",
      "#cv",
    );
    await expect(page.locator("#cv a[download]")).toHaveCount(2);
    const audit = async () => {
      const a = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(a.violations.map((x) => [x.id, x.nodes[0].target])).toEqual([]);
    };
    await audit();
    await chat.locator(".chat-heading button").click();
    await expect(chat.locator(".answer")).toHaveCount(0);
    for (const slug of ["callqualify", "codementor", "clementia"]) {
      const path = "/projects/" + slug;
      expect((await page.goto(prefix + path))?.status()).toBe(200);
      await expect(page.locator("article h1")).toHaveCount(1);
      await expect(page.locator(".study-body section")).toHaveCount(3);
      await expect(page.locator(".study .primary")).toHaveAttribute(
        "href",
        prefix + "/lab/" + slug,
      );
      await expect(page.locator(".lang a:not([aria-current])")).toHaveAttribute(
        "href",
        (prefix ? "" : "/fr") + path,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      await audit();
      await page.locator(".study .primary").click();
      await expect(page.locator(".lab-page .project-link")).toHaveAttribute(
        "href",
        prefix + path,
      );
    }
    await page.goto(prefix + "/lab/codementor");
    for (const name of [
      "amount",
      "discount",
      "amount",
      "checkout",
      "charge",
      "checkout",
    ]) {
      await page
        .locator(".graph")
        .getByRole("button", { name: name + "()", exact: true })
        .click();
      await expect(page.locator("pre")).toContainText("def " + name);
    }
    await page.locator(".lang a:not([aria-current])").click();
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      prefix ? "en" : "fr",
    );
    await expect(page.locator(".graph")).toBeVisible();
  });
}
test("Local model adapter accepts only source numbers and falls back safely", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "LanguageModel", {
      value: {
        availability: async () => "available",
        create: async () => ({
          prompt: async () => sessionStorage.getItem("output") || "1",
          destroy: () => {},
        }),
      },
    }),
  );
  await page.goto("/");
  const ask = async () => {
    await page.locator(".assistant input").fill("RAG");
    await page.locator(".assistant input").press("Enter");
  };
  await ask();
  await expect(page.locator(".assistant small")).toHaveCount(1);
  await page.evaluate(() => sessionStorage.setItem("output", "untrusted URL"));
  await ask();
  await expect(page.locator(".answer")).toHaveCount(2);
  await expect(page.locator(".answer").last()).not.toContainText("untrusted");
  await expect(page.locator(".answer").last().locator("a")).toHaveAttribute(
    "href",
    /^(#|\/)/,
  );
});
