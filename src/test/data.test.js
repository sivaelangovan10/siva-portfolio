import { describe, expect, it } from "vitest";
import { sections } from "../data/navigation.js";
import { projects } from "../data/projects.js";
import { skillCategories } from "../data/skills.js";

describe("content data", () => {
  it("has eight unique navigation sections", () => {
    const ids = sections.map((s) => s.id);
    expect(ids).toHaveLength(8);
    expect(new Set(ids).size).toBe(8);
  });

  it("lists the featured MEDICO project first with its known links", () => {
    expect(projects[0].title).toMatch(/MEDICO/);
    expect(projects[0].liveUrl).toBe("https://medico-clinic.vercel.app/");
    expect(projects[0].githubUrl).toBe("https://github.com/sivaelangovan10/MEDICO");
  });

  it("marks every project without links as a placeholder", () => {
    projects
      .filter((p) => !p.liveUrl && !p.githubUrl)
      .forEach((p) => expect(p.placeholder).toBe(true));
  });

  it("does not include proficiency ratings", () => {
    skillCategories.forEach((c) =>
      c.items.forEach((item) => {
        expect(item).not.toHaveProperty("level");
        expect(item).not.toHaveProperty("percent");
      }),
    );
  });
});
