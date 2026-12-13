import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

import { departments } from "@/data/team";

const llms = readFileSync("public/llms.txt", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("SEO / GEO files", () => {
  it("lists every team member in llms.txt, so AI assistants see the current roster", () => {
    for (const m of departments.flatMap((d) => d.groups.flatMap((g) => g.members))) {
      expect(llms, m.name).toContain(`${m.name} — ${m.role}`);
    }
  });

  it("lists every public page in the sitemap", () => {
    for (const path of ["", "services/", "team/", "fees/", "contact/"]) {
      expect(sitemap).toContain(`<loc>https://bluesignpr.com/${path}</loc>`);
    }
  });
});
