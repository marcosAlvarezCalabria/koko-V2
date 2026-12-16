import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Promotion } from "./Promotion";

describe("Promotion", () => {
  it("explains the 3 for 2 offer and identifies the free alteration", () => {
    const markup = renderToStaticMarkup(<Promotion />);

    expect(markup).toContain("3 for 2 on alterations");
    expect(markup).toContain(
      "Lowest-priced alteration free"
    );
  });

  it("links to contact without advertising an expiry date or urgency", () => {
    const markup = renderToStaticMarkup(<Promotion />);

    expect(markup).toContain('href="#contact"');
    expect(markup).toContain('aria-label="Ask about the offer: 3 for 2 on alterations. The lowest-priced alteration is free."');
    expect(markup).not.toMatch(/<time\b|ends|expires|limited time|hurry/i);
  });
});
