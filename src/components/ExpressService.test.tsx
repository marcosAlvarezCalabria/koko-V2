import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { priceGroups } from "@/data/site";
import { getServicePage, servicePaths } from "@/data/servicePages";
import { buildSitemapXml } from "@/lib/seo/buildSitemap";
import { ExpressService } from "./ExpressService";
import { Header } from "./Header";

describe("ExpressService", () => {
  it("links the header's Express action to the service section on the home page", () => {
    const header = renderToStaticMarkup(<Header />);
    const section = renderToStaticMarkup(<ExpressService />);
    const expressLink = header.match(/<a[^>]*href="([^"]+)"[^>]*aria-label="Express alterations"/);

    expect(expressLink).not.toBeNull();
    const target = new URL(expressLink![1], "https://kokoatelier.ie/dress-alterations-galway/");
    expect(target.pathname).toBe("/");
    expect(target.hash).toBe("#express");
    expect(section).toContain('id="' + target.hash.slice(1) + '"');
    expect(header).toContain('aria-label="Request a quote"');
    expect(header).toContain(">Quote</span>");
    expect(header).toContain(">Express</span>");
    expect(header).not.toContain("10%");
    expect(section).toContain("+10%");
  });

  it("shows the supplied sign and the same surcharge as the guide prices", () => {
    const markup = renderToStaticMarkup(<ExpressService />);
    const expressPrice = priceGroups.flatMap((group) => group.items)
      .find((item) => /express/i.test(item.service));

    expect(expressPrice?.price).toBe("+10%");
    expect(markup).toContain("10% surcharge");
    expect(markup).toContain("/images/services/express-service.webp");
    expect(markup).toContain('href="#contact"');
    expect(markup).toContain("Express Alterations in Galway");
    expect(markup).toContain('href="/express-alterations-galway/"');
  });

  it("makes the express details discoverable with the agreed surcharge and conditional timing", () => {
    const page = getServicePage("express-alterations-galway");
    expect(page).toBeDefined();
    expect(page?.title).toBe("Express Alterations Galway | Koko Atelier");
    expect(page?.intro.join(" ")).toContain("10% surcharge");
    expect(page?.intro.join(" ")).toContain("subject to availability");
    expect(page?.faqs.some(({ question, answer }) =>
      /same.day/i.test(question) && /cannot guarantee/i.test(answer)
    )).toBe(true);
    expect(buildSitemapXml("https://kokoatelier.ie", servicePaths))
      .toContain("https://kokoatelier.ie/express-alterations-galway/");
  });
});
