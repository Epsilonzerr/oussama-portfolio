import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const locale of ["en","fr"] as const) {
  for(const width of [1440,390,320]) {
    test(`${locale} at ${width}px`, async ({ page, request })=>{
      const errors:string[]=[]; page.on("pageerror",e=>errors.push(e.message));
      await page.setViewportSize({width,height:900});
      const response=await page.goto(locale==="fr"?"/fr":"/");
      expect(response?.ok()).toBeTruthy();
      await expect(page.locator("html")).toHaveAttribute("lang",locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main")).toBeVisible();
      await page.keyboard.press("Tab");
      await expect(page.locator(".skip")).toBeFocused();
      await expect.poll(()=>page.locator(".photo img").evaluate((img: HTMLImageElement)=>img.complete && img.naturalWidth>0)).toBe(true);
      if(process.env.PORTFOLIO_SCREENSHOTS && width!==320) await page.screenshot({path:`../portfolio-${locale}-${width}.png`,fullPage:true});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
      await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute("href",/\/fr$/);
      const details=page.locator("details");
      await expect(details).toHaveAttribute("open","");
      await details.locator("summary").click();
      await expect(details).not.toHaveAttribute("open","");
      await details.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(details).toHaveAttribute("open","");
      for(const l of ["en","fr"]) {
        const pdf=await request.get(`/cv/oussama-moustarzik-${l}.pdf`);
        expect(pdf.ok()).toBeTruthy(); expect(pdf.headers()["content-type"]).toContain("application/pdf");
        expect((await pdf.body()).subarray(0,4).toString()).toBe("%PDF");
      }
      const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      expect(results.violations).toEqual([]);
      expect(errors).toEqual([]);
      await page.locator(".lang").getByRole("link",{name:locale==="fr"?"EN":"FR"}).click();
      await expect(page.locator("html")).toHaveAttribute("lang",locale==="fr"?"en":"fr");
    });
  }
}
test("legacy CV URL and SEO",async({request})=>{
  const cv=await request.get("/cv",{maxRedirects:0});
  expect(cv.status()).toBe(307);expect(cv.headers().location).toBe("/#cv");
  const sitemap=await request.get("/sitemap.xml");expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("https://oussama-portfolio-lake.vercel.app/fr");
  const robots=await request.get("/robots.txt");expect(await robots.text()).toContain("Sitemap:");
});
