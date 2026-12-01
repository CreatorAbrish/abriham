import { describe, expect, test } from "bun:test";
import { siteConfig } from "./config";

describe("Latest project facts", () => {
  test("Stockbook is first, in development and links only to its supplied repository", () => {
    const project = siteConfig.projects[0];
    expect(project?.id).toBe("stockbook");
    expect(project?.status).toBe("In development, not deployed yet");
    expect(project?.url).toBe("https://github.com/Abrishkassa/stockbook/");
    expect(project?.repo).toBe(project?.url);
  });

  test("Fuel Route API is second, completed but not deployed and links to its supplied repository", () => {
    const project = siteConfig.projects[1];
    expect(project?.id).toBe("fuelroute");
    expect(project?.status).toBe("Completed, not deployed yet");
    expect(project?.url).toBe("https://github.com/Abrishkassa/fuelroute/");
    expect(project?.repo).toBe(project?.url);
  });

  test("The five existing projects remain in their original order", () => {
    expect(siteConfig.projects.slice(2).map((project) => project.id)).toEqual([
      "darcho", "mela", "emu", "feven", "maidfinder",
    ]);
  });
});