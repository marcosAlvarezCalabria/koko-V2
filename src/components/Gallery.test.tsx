import { readdirSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Gallery } from "./Gallery";

describe("Gallery", () => {
  it("shows exactly the photos selected in the carousel folder, with no videos", () => {
    const markup = renderToStaticMarkup(<Gallery />);
    const selected = readdirSync(new URL("../../public/images/carrousel/", import.meta.url))
      .filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name))
      .map((name) => "/images/carrousel/" + name)
      .sort();
    const displayed = [...markup.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)]
      .map((match) => decodeURIComponent(match[1]))
      .sort();
    expect(displayed).toEqual(selected);
    expect(markup).not.toContain("<video");
  });

  it("keeps all selected photos available in an accessible horizontal carousel", () => {
    const markup = renderToStaticMarkup(<Gallery />);

    expect(markup).toContain('aria-roledescription="carousel"');
    expect(markup).toContain('aria-label="Atelier photos"');
    expect(markup).toContain('tabindex="0"');
    expect(markup.match(/aria-roledescription="slide"/g)).toHaveLength(26);
    expect(markup.match(/loading="lazy"/g)).toHaveLength(26);
    expect(markup).toContain("/images/carrousel/floral-chiffon-dress.webp");
  });

  it("provides labelled navigation controls and a photo position", () => {
    const markup = renderToStaticMarkup(<Gallery />);

    expect(markup).toMatch(/<button[^>]*aria-label="Previous photos"[^>]*disabled=""/);
    expect(markup).toContain('aria-label="Next photos"');
    expect(markup).toContain('aria-controls="gallery-track"');
    expect(markup).toContain("1 / 26");
    expect(markup).toContain("Swipe or use the arrows to explore.");
  });
});
