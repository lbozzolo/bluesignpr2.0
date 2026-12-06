import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { ContactPage } from "@/routes/contact";
import { TeamPage } from "@/routes/team";

// The phone number was removed from the contact page and from the footer, so it
// must not reappear anywhere in the pages or the shared site chrome.
function presentationSources() {
  const dirs = ["src/routes", "src/components/site"];
  return dirs.flatMap((dir) =>
    readdirSync(dir)
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => readFileSync(join(dir, f), "utf8")),
  );
}

describe("Contact page", () => {
  it("shows only the office and the email, without phone or WhatsApp", () => {
    const { container } = render(<ContactPage />);
    const text = container.textContent ?? "";

    expect(text).toContain("29 Howard Street");
    expect(text).toContain("ceo@bluesignpr.com");
    expect(text).not.toContain("Phone");
    expect(text).not.toContain("WhatsApp");
    expect(text).not.toContain("7361");
  });
});

describe("Team page", () => {
  it("keeps every consultant on the page, including the ones still without a photo", () => {
    const { container } = render(<TeamPage />);
    const text = container.textContent ?? "";

    expect(text).toContain("Mr. Alessandro Sala");
    expect(text).toContain("Mrs. Getty Boateng Agyemang");
    expect(text).toContain("Geostrategy Mashreq");
    expect(text).not.toContain("Raquel Cantero");
    expect(text).not.toContain("Maria Alice");
  });
});

describe("Site chrome", () => {
  it("keeps the phone number out of every page and out of the header and footer", () => {
    const sources = presentationSources();
    expect(sources.length).toBeGreaterThan(5);
    for (const src of sources) {
      expect(src).not.toContain("7361");
    }
  });
});
