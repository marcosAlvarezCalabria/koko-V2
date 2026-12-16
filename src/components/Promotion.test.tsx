import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Promotion } from "./Promotion";
import { Prices } from "./Prices";

describe("Promotion", () => {
  it("shows a short 3x2 label linking to the additional services explanation", () => {
    const markup = renderToStaticMarkup(<Promotion />);

    expect(markup).toContain(">3x2</span>");
    expect(markup).toContain('href="#additional-services"');
    expect(markup).not.toContain("Lowest-priced alteration free");
  });

  it("explains the cheapest alteration is free without an expiry date", () => {
    const markup = renderToStaticMarkup(<Prices />);

    expect(markup).toContain('id="additional-services"');
    expect(markup).toContain("Get three alterations and pay for two. The lowest-priced alteration is free.");
    expect(markup).not.toMatch(/<time\b|ends|expires|limited time|hurry/i);
  });
});
