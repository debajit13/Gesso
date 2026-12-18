import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  RESERVED_USERNAMES,
  profileSchema,
  usernameSchema,
  websiteSchema,
} from "./schema";

const valid = {
  username: "frida-k",
  displayName: "Frida K",
  kind: "painter",
  bio: "Oil on linen.",
  location: "Lisbon",
  website: "https://example.com",
  mediums: ["oil"],
  styles: ["realism"],
  availability: { commissions: true, collaboration: false, teaching: false },
  avatar: null,
  counts: { followers: 0, following: 0, artworks: 0 },
  createdAt: new Date(0),
  updatedAt: new Date(0),
};

describe("usernameSchema", () => {
  it.each(["abc", "frida-k", "a1-b2-c3", "a".repeat(30), "123"])(
    "accepts %s",
    (name) => {
      expect(usernameSchema.parse(name)).toBe(name);
    },
  );

  it("turns capitals into lowercase", () => {
    expect(usernameSchema.parse("Frida-K")).toBe("frida-k");
  });

  it.each([
    "ab",
    "a".repeat(31),
    "-abc",
    "abc-",
    "a--b",
    "a_b",
    "a b",
    "frida.k",
    "frïda",
    "",
  ])("rejects %j", (name) => {
    expect(usernameSchema.safeParse(name).success).toBe(false);
  });

  it.each(RESERVED_USERNAMES)("rejects reserved name %s", (name) => {
    expect(usernameSchema.safeParse(name).success).toBe(false);
    expect(usernameSchema.safeParse(name.toUpperCase()).success).toBe(false);
  });
});

describe("reserved usernames", () => {
  it("cover every top-level folder in src/app", () => {
    const appDir = join(process.cwd(), "src", "app");
    const routes = readdirSync(appDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      // Private folders, route groups and slots are not URL segments.
      .filter((name) => !/^[_(@]/.test(name));
    const missing = routes.filter(
      (name) => !(RESERVED_USERNAMES as readonly string[]).includes(name),
    );
    expect(missing).toEqual([]);
  });
});

describe("websiteSchema", () => {
  it.each(["http://example.com", "https://example.com/a?b=1"])(
    "accepts %s",
    (url) => {
      expect(websiteSchema.safeParse(url).success).toBe(true);
    },
  );

  it.each([
    "javascript:alert(1)",
    "data:text/html,hi",
    "ftp://example.com",
    "mailto:a@example.com",
    "example.com",
  ])("refuses %s", (url) => {
    expect(websiteSchema.safeParse(url).success).toBe(false);
  });
});

describe("profileSchema", () => {
  it("accepts a valid profile", () => {
    expect(profileSchema.safeParse(valid).success).toBe(true);
  });

  it("refuses a bio over 600 characters", () => {
    expect(
      profileSchema.safeParse({ ...valid, bio: "x".repeat(601) }).success,
    ).toBe(false);
    expect(
      profileSchema.safeParse({ ...valid, bio: "x".repeat(600) }).success,
    ).toBe(true);
  });

  it("refuses unknown mediums, styles and kinds", () => {
    expect(profileSchema.safeParse({ ...valid, mediums: ["lava"] }).success).toBe(false);
    expect(profileSchema.safeParse({ ...valid, styles: ["lava"] }).success).toBe(false);
    expect(profileSchema.safeParse({ ...valid, kind: "dealer" }).success).toBe(false);
  });
});
