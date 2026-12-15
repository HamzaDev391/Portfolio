import { describe, expect, it } from "vitest";
import { commands, completeCommand, parseCommand } from "@/lib/terminal";

describe("portfolio terminal", () => {
  it("normalizes case and whitespace", () => {
    expect(parseCommand("  WHOAMI   ").text).toContain("Muhammad Hamza");
  });

  it.each(commands)("recognizes the supported command: %s", (command) => {
    expect(parseCommand(command).text).not.toContain("Command not found");
  });

  it("returns useful suggestions for unknown commands", () => {
    const result = parseCommand("projcts");
    expect(result.text).toContain("Command not found");
    expect(result.suggestions).toContain("projects");
  });

  it("resolves project commands to deep links", () => {
    expect(parseCommand("projects fintrack").href).toBe("/projects/fintrack/");
    expect(parseCommand("projects haazir").text).toContain("Preparing for beta");
  });

  it("supports history and clearing", () => {
    expect(parseCommand("history", ["about", "skills"]).text).toBe("1  about\n2  skills");
    expect(parseCommand("clear").text).toBe("__clear__");
  });

  it("returns preview and download actions for each resume command", () => {
    const general = parseCommand("resume general");
    const mobile = parseCommand("resume mobile");
    expect(general.actions?.map(({ href }) => href)).toEqual([
      "/resumes/Muhammad_Hamza_Software_Engineering_Resume.pdf",
      "/resumes/Muhammad_Hamza_Software_Engineering_Resume.pdf",
    ]);
    expect(general.actions?.[0]).toMatchObject({ target: "_blank" });
    expect(general.actions?.[1]).toMatchObject({ download: true });
    expect(mobile.actions?.map(({ href }) => href)).toEqual([
      "/resumes/Muhammad_Hamza_Mobile_Developer_Resume.pdf",
      "/resumes/Muhammad_Hamza_Mobile_Developer_Resume.pdf",
    ]);
    expect(mobile.actions?.[0]).toMatchObject({ target: "_blank" });
    expect(mobile.actions?.[1]).toMatchObject({ download: true });
  });

  it("autocompletes commands and project selectors", () => {
    expect(completeCommand("pro")).toContain("projects");
    expect(completeCommand("projects zu")).toEqual(["projects zu-rehbar"]);
  });

  it("keeps outbound profile links explicit", () => {
    expect(parseCommand("github").href).toBe("https://github.com/HamzaDev391");
    expect(parseCommand("linkedin").href).toContain("linkedin.com/in/");
  });
});
