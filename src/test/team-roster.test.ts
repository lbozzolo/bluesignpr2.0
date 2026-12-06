import { describe, expect, it } from "vitest";

import { departments } from "@/data/team";

const members = departments.flatMap((d) => d.groups.flatMap((g) => g.members));
const roleOf = (name: string) => members.find((m) => m.name === name)?.role;

describe("Team roster", () => {
  it("no longer lists the profiles that were removed", () => {
    expect(members.some((m) => m.name === "Mrs. Raquel Cantero")).toBe(false);
    expect(members.some((m) => m.name === "Mrs. Maria Alice Viggiano")).toBe(false);
    expect(members.some((m) => m.name === "Mr. Gabriel Raba")).toBe(false);
  });

  it("lists every newly added consultant with the agreed role", () => {
    expect(roleOf("Mr. Lisandro Alberto Guevara")).toBe("International Finances Central America");
    expect(roleOf("Mr. Wilfredo Portal Gómez")).toBe("International Relations Caribbean");
    expect(roleOf("Mr. Alex López Corado")).toBe("International Relations Latin America");
    expect(roleOf("Mr. Ali Alauï")).toBe("Geostrategy Maghreb");
    expect(roleOf("Mr. Marco Cali")).toBe("International Relations Brazil & Arab Countries");
    expect(roleOf("Mr. Paul de Baas")).toBe("Institutional Relations Suriname");
    expect(roleOf("Mr. Odair Correa")).toBe("Institutional Relations Brazil");
    expect(roleOf("Mrs. Arlis Buitrago")).toBe("Institutional Relations Colombia");
    expect(roleOf("Mr. Alejandro Pérez")).toBe("International Relations Argentina");
    expect(roleOf("Mrs. Getty Boateng Agyemang")).toBe("International Finances Ghana");
    expect(roleOf("Mr. Luis Ariel López Villalba")).toBe("Geostrategy Latin America");
    expect(roleOf("Mr. Roland García")).toBe("Public Relations USA");
    expect(roleOf("Mr. Alberto Pérez")).toBe("Institutional Relations USA");
    expect(roleOf("Mr. Eyal Pinko")).toBe("Geostrategy Mashreq");
    expect(roleOf("Mr. Alessandro Sala")).toBe("International Finances");
  });

  it("gives Mirta R. Acero the Geostrategy Europe seat in Institutional Relations", () => {
    const relations = departments.find((d) => d.name === "Institutional Relations Department");
    const europe = relations?.groups.find((g) => g.region === "Europe");

    expect(europe?.members.map((m) => m.role)).toContain("Geostrategy Europe");
  });

  it("gives Mr. Alex López Corado his full biography", () => {
    const alex = members.find((m) => m.name === "Mr. Alex López Corado");

    expect(alex?.bio).toContain("insurance, telecommunications, and creative industries");
  });

  it("gives Mr. Sergio Martín the updated biography", () => {
    const sergio = members.find((m) => m.name === "Mr. Sergio Martín");

    expect(sergio?.role).toBe("Director of Administration");
    expect(sergio?.bio).toBe(
      "A healthcare sector professional with over 26 years of experience in both public and private organizations, having served as both an employee and an entrepreneur. His career encompasses the administration, management, and coordination of both his own ventures and those of others, enabling him to develop a comprehensive view of organizational management—from day-to-day operations to high-level strategy. He combines an understanding of the public sector landscape with the agility and results-oriented mindset of the private sector. He brings to consulting a practical perspective on team leadership, resource optimization, and project coordination. His value proposition lies in providing strategic management and advisory services across administrative, executive, and coordination functions, ultimately driving efficiency, growth, and business sustainability.",
    );
    expect(sergio?.bio).not.toContain("manual therapy");
  });
  it("gives every consultant from the new profiles document a biography", () => {
    for (const name of [
      "Mr. Alessandro Sala",
      "Mr. Lisandro Alberto Guevara",
      "Mrs. Getty Boateng Agyemang",
      "Mr. Roland García",
      "Mr. Alberto Pérez",
      "Mr. Luis Ariel López Villalba",
      "Mr. Alejandro Pérez",
      "Mr. Marco Cali",
      "Mr. Paul de Baas",
      "Mr. Odair Correa",
      "Mrs. Arlis Buitrago",
      "Mr. Wilfredo Portal Gómez",
      "Mr. Ali Alauï",
      "Mr. Eyal Pinko",
    ]) {
      const m = members.find((x) => x.name === name);
      expect(m?.bio, name).toBeTruthy();
    }
  });

  // The new consultants' photos have not been delivered yet: they render a
  // monogram for now. Remove .skip once their files are in public/images/team.
  it.skip("gives every consultant from the new profiles document a photo", () => {
    for (const m of members) expect(m.photo, m.name).toBeTruthy();
  });
});
