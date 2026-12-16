import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Promotion } from "./Promotion";
import { Prices } from "./Prices";
import { Offers } from "./Offers";

describe("Promotion", () => {
  it("shows a short 3x2 label linking to the dedicated offer section", () => {
    const markup = renderToStaticMarkup(<Promotion />);

    expect(markup).toContain(">3x2</span>");
    expect(markup).toContain('href="#offers"');
    expect(markup).not.toContain("Lowest-priced alteration free");
  });

  it("explains the offer separately from guide prices without an expiry date", () => {
    const markup = renderToStaticMarkup(<Offers />);
    const pricesMarkup = renderToStaticMarkup(<Prices />);

    expect(markup).toContain('id="offers"');
    expect(markup).toContain("Get three alterations and pay for two. The lowest-priced alteration is free.");
    expect(markup).not.toMatch(/<time\b|ends|expires|limited time|hurry/i);
    expect(pricesMarkup).toContain("Additional Services");
    expect(pricesMarkup).not.toContain("3 for 2 on alterations");
  });
});
