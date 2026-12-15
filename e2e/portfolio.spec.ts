import { expect, test } from "@playwright/test";

test("professional content is visible and terminal can navigate", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Technical skills" })).toBeAttached();
  await page.getByLabel("Enter a portfolio command").fill("projects fintrack");
  await page.getByLabel("Enter a portfolio command").press("Enter");
  await expect(page).toHaveURL(/\/projects\/fintrack\//);
  await expect(page.getByRole("heading", { name: "FinTrack" })).toBeVisible();
});

test("sidebar navigation reaches a shared section", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("complementary", { name: "Portfolio navigation" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeVisible();
});

test("mobile navigation is touch-friendly and collapsible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const menu = page.getByRole("button", { name: "Menu" });
  await expect(menu).toBeVisible();
  await menu.click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Education" }).click();
  await expect(page).toHaveURL(/#education$/);
  await expect(page.getByRole("button", { name: "Menu" })).toBeVisible();
});

test("both resumes are available to preview and download", async ({ page }) => {
  await page.goto("/#resume");
  await page.waitForLoadState("networkidle");
  const general = page.getByRole("heading", { name: "General Software Engineering Resume" }).locator("..")
    .locator("..");
  const mobile = page.getByRole("heading", { name: "Cross-Platform Mobile Development and System Design Resume" }).locator("..")
    .locator("..");
  for (const [card, file] of [
    [general, "/resumes/Muhammad_Hamza_Software_Engineering_Resume.pdf"],
    [mobile, "/resumes/Muhammad_Hamza_Mobile_Developer_Resume.pdf"],
  ] as const) {
    await expect(card.getByText("PDF available · opens in a new tab")).toBeVisible();
    const preview = card.getByRole("link", { name: /^Preview/ });
    await expect(preview).toHaveAttribute("href", file);
    await expect(preview).toHaveAttribute("target", "_blank");
    const response = await page.request.get(file);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).byteLength).toBeGreaterThan(1_000);
    const download = card.getByRole("link", { name: "Download ↓" });
    await expect(download).toHaveAttribute("href", file);
    await expect(download).toHaveAttribute("download", "");
    const [downloadedFile] = await Promise.all([page.waitForEvent("download"), download.click()]);
    expect(downloadedFile.suggestedFilename()).toBe(file.split("/").at(-1));
  }
});

test("resume terminal commands expose matching preview and download links", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const input = page.getByLabel("Enter a portfolio command");
  for (const [command, file] of [
    ["resume general", "/resumes/Muhammad_Hamza_Software_Engineering_Resume.pdf"],
    ["resume mobile", "/resumes/Muhammad_Hamza_Mobile_Developer_Resume.pdf"],
  ] as const) {
    await input.fill(command);
    await input.press("Enter");
    const entry = page.getByRole("log").getByText(command).locator("..").locator("..");
    const preview = entry.getByRole("link", { name: `Preview ${command.replace("resume ", "")} resume` });
    await expect(preview).toHaveAttribute("href", file);
    await expect(preview).toHaveAttribute("target", "_blank");
    const download = entry.getByRole("link", { name: `Download ${command.replace("resume ", "")} resume` });
    await expect(download).toHaveAttribute("href", file);
    await expect(download).toHaveAttribute("download", "");
    const [downloadedFile] = await Promise.all([page.waitForEvent("download"), download.click()]);
    expect(downloadedFile.suggestedFilename()).toBe(file.split("/").at(-1));
  }
});

test("external links open safely in a new tab", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const github = page.getByRole("link", { name: "GitHub", exact: true });
  await expect(github).toHaveAttribute("target", "_blank");
  await expect(github).toHaveAttribute("rel", "noreferrer");
});

test("terminal supports command history and keyboard completion", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const input = page.getByLabel("Enter a portfolio command");
  await input.fill("whoami");
  await input.press("Enter");
  await input.fill("about");
  await input.press("Enter");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("about");
  await input.fill("projects zu");
  await input.press("Tab");
  await expect(input).toHaveValue("projects zu-rehbar ");
});

test("typography follows the shared desktop and mobile scale without page overflow", async ({ page }) => {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    if (viewport.width <= 680) await page.getByRole("button", { name: "Menu" }).click();

    const expected = viewport.width <= 680
      ? { body: "17px", heading: "28px", card: "20px", navigation: "16px", terminal: "15px" }
      : { body: "18px", heading: "32px", card: "22px", navigation: "16px", terminal: "16px" };
    await expect(page.locator(".about-copy p").first()).toHaveCSS("font-size", expected.body);
    await expect(page.locator(".section-heading h2").first()).toHaveCSS("font-size", expected.heading);
    await expect(page.locator(".project-card h3").first()).toHaveCSS("font-size", expected.card);
    await expect(page.locator(viewport.width <= 680 ? ".mobile-nav a" : ".side-link").first())
      .toHaveCSS("font-size", expected.navigation);
    await expect(page.getByLabel("Enter a portfolio command")).toHaveCSS("font-size", expected.terminal);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();

    await page.goto("/projects/fintrack/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".project-detail-summary")).toHaveCSS("font-size", expected.body);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  }
});

test("home and case study pages have no horizontal overflow at common viewport widths", async ({ page }) => {
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/projects/fintrack/"]) {
      await page.goto(route);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `horizontal overflow at ${width}px on ${route}`,
      ).toBeTruthy();
    }
  }
});

test("conventional navigation reaches every portfolio section", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const nav = page.getByRole("complementary", { name: "Portfolio navigation" });
  for (const [label, section] of [
    ["Overview", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
    ["Experience", "experience"], ["Education", "education"], ["Leadership", "leadership"],
    ["Achievements", "achievements"], ["Resume", "resume"], ["Contact", "contact"],
  ]) {
    await nav.getByRole("link", { name: new RegExp(label) }).click();
    await expect(page).toHaveURL(new RegExp(`#${section}$`));
    await expect(page.locator(`#${section}`)).toBeVisible();
  }
});

test("all project commands open their case study routes", async ({ page }) => {
  for (const [slug, name] of [
    ["haazir", "Haazir"], ["fintrack", "FinTrack"], ["campusflow", "CampusFlow"],
    ["zu-rehbar", "Zu Rehbar"], ["university-research-portal", "University Research Portal"],
    ["cpp-expense-tracker", "C++ Expense Tracker"],
  ]) {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.getByLabel("Enter a portfolio command").fill(`projects ${slug}`);
    await page.getByLabel("Enter a portfolio command").press("Enter");
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}/$`));
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
  }
});

test("site metadata uses the permanent URL and exposes all SEO assets", async ({ page, request }) => {
  const base = "https://hamza-linux-portfolio.vercel.app";
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${base}/`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", `${base}/`);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `${base}/og-image.png`);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", `${base}/og-image.png`);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/favicon.svg");

  const person = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(person ?? "{}")).toMatchObject({ "@type": "Person", name: "Muhammad Hamza", url: base });

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain(`<loc>${base}</loc>`);
  for (const slug of ["haazir", "fintrack", "campusflow", "zu-rehbar", "university-research-portal", "cpp-expense-tracker"]) {
    expect(sitemapText).toContain(`<loc>${base}/projects/${slug}/</loc>`);
  }

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain(`Sitemap: ${base}/sitemap.xml`);
  expect((await request.get("/favicon.svg")).headers()["content-type"]).toContain("image/svg+xml");
  const socialImage = await request.get("/og-image.png");
  expect(socialImage.ok()).toBeTruthy();
  expect(socialImage.headers()["content-type"]).toContain("image/png");
  expect((await socialImage.body()).byteLength).toBeGreaterThan(10_000);
});

test("every project case study has project-specific SEO metadata", async ({ page }) => {
  const base = "https://hamza-linux-portfolio.vercel.app";
  for (const [slug, name] of [
    ["haazir", "Haazir"], ["fintrack", "FinTrack"], ["campusflow", "CampusFlow"],
    ["zu-rehbar", "Zu Rehbar"], ["university-research-portal", "University Research Portal"],
    ["cpp-expense-tracker", "C++ Expense Tracker"],
  ]) {
    await page.goto(`/projects/${slug}/`);
    const canonical = `${base}/projects/${slug}/`;
    await expect(page).toHaveTitle(`${name} | Muhammad Hamza`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", `${name} | Muhammad Hamza`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `${base}/og-image.png`);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", `${name} | Muhammad Hamza`);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", `${base}/og-image.png`);
  }
});
