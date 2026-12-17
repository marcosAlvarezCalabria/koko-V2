import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { servicePages } from "@/data/servicePages";
import { MeetLiudmyla } from "./MeetLiudmyla";

describe("relocated public images", () => {
  it("keeps every service page image available after the folder reorganisation", () => {
    for (const page of servicePages) {
      expect(existsSync(new URL("../../public" + page.image, import.meta.url)), page.image).toBe(true);
    }
  });

  it("loads both profile photos from Liudmila's folder", () => {
    const markup = renderToStaticMarkup(<MeetLiudmyla />);
    const sources = [...markup.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((match) => match[1]);
    expect(sources).toHaveLength(2);
    for (const source of sources) {
      expect(source).toMatch(/^\/images\/liudmila\//);
      expect(existsSync(new URL("../../public" + source, import.meta.url)), source).toBe(true);
    }
  });
});
