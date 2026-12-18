import { z } from "zod";
import { MEDIUMS, STYLES } from "@/features/artworks/options";

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;
export const BIO_MAX = 600;

// Every top-level route under src/app, plus routes that are planned.
// A test fails when a folder in src/app is missing here.
export const RESERVED_USERNAMES = [
  "explore",
  "feed",
  "messages",
  "upload",
  "saved",
  "art",
  "welcome",
  "sign-in",
  "sign-up",
  "forgot-password",
  "settings",
  "admin",
  "api",
  "dev",
  "terms",
  "privacy",
  "promise",
] as const;

const reserved: ReadonlySet<string> = new Set(RESERVED_USERNAMES);

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(USERNAME_MIN, `Use at least ${USERNAME_MIN} characters.`)
  .max(USERNAME_MAX, `Use at most ${USERNAME_MAX} characters.`)
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers and single hyphens, not at the start or end.",
  )
  .refine((value) => !reserved.has(value), "That username is not available.");

// Only http and https links; refuses javascript:, data:, mailto: and the rest.
export const websiteSchema = z
  .url({ protocol: /^https?$/, hostname: z.regexes.domain })
  .max(2048);

export const profileSchema = z.object({
  username: usernameSchema,
  displayName: z.string().trim().min(1).max(60),
  kind: z.enum(["painter", "art-lover"]),
  bio: z.string().max(BIO_MAX),
  location: z.string().trim().max(100),
  website: websiteSchema.nullable(),
  mediums: z.array(z.enum(MEDIUMS)).max(MEDIUMS.length),
  styles: z.array(z.enum(STYLES)).max(STYLES.length),
  availability: z.object({
    commissions: z.boolean(),
    collaboration: z.boolean(),
    teaching: z.boolean(),
  }),
  avatar: z.string().nullable(),
  counts: z.object({
    followers: z.number().int().min(0),
    following: z.number().int().min(0),
    artworks: z.number().int().min(0),
  }),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Profile = z.infer<typeof profileSchema>;
