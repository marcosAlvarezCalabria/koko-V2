import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Gallery } from "./Gallery";

describe("Gallery", () => {
  it("keeps all 27 photos available in an accessible horizontal carousel", () => {
    const markup = renderToStaticMarkup(<Gallery />);

    expect(markup).toContain('aria-roledescription="carousel"');
    expect(markup).toContain('aria-label="Atelier photos"');
    expect(markup).toContain('tabindex="0"');
    expect(markup.match(/aria-roledescription="slide"/g)).toHaveLength(27);
    expect(markup.match(/loading="lazy"/g)).toHaveLength(27);
    expect(markup).toContain("/images/atelier/floral-chiffon-dress.webp");
  });

  it("provides labelled navigation controls and a photo position", () => {
    const markup = renderToStaticMarkup(<Gallery />);

    expect(markup).toMatch(/<button[^>]*aria-label="Previous photos"[^>]*disabled=""/);
    expect(markup).toContain('aria-label="Next photos"');
    expect(markup).toContain('aria-controls="gallery-track"');
    expect(markup).toContain("1 / 27");
    expect(markup).toContain("Swipe or use the arrows to explore.");
  });
});
