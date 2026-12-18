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

// Top-level URL segments under a directory. Route groups like (marketing)
// add no segment, so their children count as top-level. Private folders,
// slots, intercepting routes and dynamic segments like [username] are not
// fixed names a username could collide with.
function topLevelSegments(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const name = entry.name;
      if (/^[_@[]/.test(name) || name.startsWith("(.")) return [];
      if (name.startsWith("(")) return topLevelSegments(join(dir, name));
      return [name];
    });
}

describe("reserved usernames", () => {
  it("cover every top-level folder in src/app", () => {
    const routes = topLevelSegments(join(process.cwd(), "src", "app"));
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
