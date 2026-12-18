# Gesso

A professional network for painters: a profile that works as a painter's CV, where a painting can start a conversation. Named after the primer applied to a canvas before painting.

**Status:** scaffolded. An empty Next.js app with a placeholder home page; no features yet. Update this line and the Commands section as phases land.

## Product

Working assumptions, not yet confirmed by the owner:
- Primary user: emerging painters who want commissions.
- Art lovers and buyers can join with a simpler profile.

### First version
- Google and email sign-up, short onboarding
- Public profile at `/[username]`, viewable without login: bio, mediums, styles, exhibitions, awards, education, availability (commissions, collaboration, teaching)
- Painting upload: multiple images, title, medium, size, year, story
- Feed of followed artists; explore page filtered by medium and style
- Follow, like, comment, save
- One-to-one chat, with paintings shared as rich cards
- Report, block, basic admin moderation

### Out of scope until asked for
Payments, sales, shipping, events, gallery accounts, paid plans, group chat, critique mode, commission workflow.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4
- Firebase Auth, Firestore, Storage, Cloud Functions
- Vitest, plus `@firebase/rules-unit-testing` for security rules
- pnpm only; do not add npm or yarn lockfiles

`package.json` is the source of truth for exact versions. Next.js 16 differs from older releases, so check the current docs before relying on remembered APIs.

## Planned layout

```
src/app/            routes, layouts, server actions
src/components/ui/  generic UI primitives
src/features/       one folder per domain: profiles, artworks, social, chat, moderation
src/lib/firebase/   client.ts (browser SDK), admin.ts (server only)
functions/          Cloud Functions, a separate package
tests/rules/        Firestore and Storage rules tests
```

## Architecture rules

- Render profiles and artwork pages on the server, with metadata and Open Graph images. Search results and link previews are core to the product.
- Use the client SDK only where realtime or direct upload needs it: chat and image upload.
- `admin.ts` imports `server-only`. The Admin SDK bypasses security rules, so every server path using it must verify the session and check authorization itself.
- Keep Firestore access inside each feature's data module; components never build queries.
- Validate external input with a Zod schema at the server boundary.

### Who writes data

- Every change to data goes through a Next.js server action that checks the session, validates input with Zod, and writes with the Admin SDK.
- Two exceptions, both from the browser: original images upload straight to Storage, and chat messages are written straight to Firestore, along with the user's own last read time.
- Firestore rules deny all browser access except what chat and upload progress need. Public pages read on the server.
- Cloud Functions only do background work, such as resizing images, updating conversation previews and cleaning up deleted accounts. They must be safe to run twice for the same event, because events can be delivered more than once.

## Data model

| Path | Notes |
|---|---|
| `users/{uid}` | Public profile only |
| `users/{uid}/private/{doc}` | Email, settings; owner only |
| `usernames/{username}` | Maps to uid; claimed in a transaction to guarantee uniqueness |
| `artworks/{artworkId}` | Artist uid, details, image paths, counters, `status`: `draft`, `published` or `removed`. Only `published` artworks appear publicly |
| `artworks/{artworkId}/images/{imageId}` | One document per processed image; readable by the artist |
| `artworks/{artworkId}/comments/{commentId}` | |
| `artworks/{artworkId}/likes/{uid}` | Doc id is the uid, so one like per user |
| `users/{uid}/saves/{artworkId}` | Owner only |
| `users/{uid}/cv/{entryId}` | CV entries: exhibitions, awards, education, residencies |
| `follows/{followerUid_followedUid}` | Deterministic id prevents duplicates |
| `conversations/{conversationId}` | Participant uids, last message preview |
| `conversations/{conversationId}/messages/{messageId}` | Text or an artwork reference |
| `users/{uid}/blocks/{blockedUid}` | Owner only |
| `reports/{reportId}` | Created by users, read by admins |

- Firestore rules cannot hide individual fields. Never put private data in a publicly readable document.
- A counter changes in the same Firestore transaction as the document it counts, inside a server action.
- Paginate every list with cursors. Never read an unbounded collection.
- Commit composite indexes in `firestore.indexes.json`.

## Security

- Rules deny by default. Every rules change ships with tests for both allowed and denied access.
- Only participants can read a conversation. Blocking must stop new messages in the rules, not just in the UI.
- Admin status comes from a custom claim, never from a user-editable document.
- Uploads: enforce owner path, image content type, and maximum size in Storage rules.
- Never commit service account keys or `.env*` files, except `.env.example` with empty values.
- The Firebase web config is public by design. Admin credentials are not.

## Images

- Originals are private to the artist. Other people only get resized versions.
- Strip EXIF metadata from public versions; it can reveal an artist's home location.
- Store width and height with each image to prevent layout shift.
- Never crop a painting in its detail view. Thumbnails may crop.

## Design

**Read `DESIGN.md` before any ticket that touches UI, and follow it.** It is the only design source for this project.

- Use the tokens in `design/tokens.css`. Never hardcode a color, font, radius, shadow, easing, or duration.
- Reuse or extend `src/components/ui/` before creating a component.
- Open `design/preview.html` to see how components should look.
- Every new shared component gets a section in the component gallery at `/dev/ui` (`src/app/dev/ui/page.tsx`), showing every state. The page is development-only and returns 404 in production.
- Complete the checklist at the end of `DESIGN.md` before calling a UI ticket done.
- If a ticket conflicts with `DESIGN.md`, or needs a pattern it lacks, ask instead of inventing one.

## Local development

- Develop against the Firebase Emulator Suite with a `demo-` project id, so nothing can reach live services.
- Needs Node 22+, pnpm, and a JDK version supported by the installed `firebase-tools`.
- Install `firebase-tools` as a dev dependency and run it with `pnpm exec firebase`.

## Commands

- `pnpm install`: install dependencies
- `pnpm dev`: start the dev server
- `pnpm build`: production build
- `pnpm start`: serve the production build
- `pnpm lint`: ESLint
- `pnpm typecheck`: generate Next route types, then `tsc --noEmit`
- `pnpm test`: run Vitest once and exit
- `pnpm test:watch`: run Vitest in watch mode

Put tests next to the code they cover, named `*.test.ts` or `*.test.tsx`. Tests can import with the `@/` alias.

Emulator commands are added when they exist.

## Roadmap

- [ ] 1. Project setup, auth, profiles, security rules
- [ ] 2. Painting upload, artwork pages, explore
- [ ] 3. Follow, feed, likes, comments
- [ ] 4. Realtime chat with painting sharing
- [ ] 5. Moderation, polish, deployment

Tests ship with each phase. A phase is done when lint, typecheck, tests, and build pass and its main flow works in a browser against the emulators.

## Workflow

This is a personal project. Any work-specific workflow in global instructions (issue tracker, CI, chat, reviewers) does not apply here.
