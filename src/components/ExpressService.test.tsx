import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { priceGroups } from "@/data/site";
import { ExpressService } from "./ExpressService";

describe("ExpressService", () => {
  it("shows the supplied sign and the same surcharge as the guide prices", () => {
    const markup = renderToStaticMarkup(<ExpressService />);
    const expressPrice = priceGroups.flatMap((group) => group.items)
      .find((item) => /express/i.test(item.service));

    expect(expressPrice?.price).toBe("+10%");
    expect(markup).toContain("10% surcharge");
    expect(markup).toContain("/images/services/express-service.webp");
    expect(markup).toContain('href="#contact"');
  });
});
