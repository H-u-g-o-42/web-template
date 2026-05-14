import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn helper", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("dedupes Tailwind classes (last wins)", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
