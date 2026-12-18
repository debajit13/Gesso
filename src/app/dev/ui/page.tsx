import { notFound } from "next/navigation";
import { GallerySection } from "./gallery-section";

const colorRoles = [
  ["primary", "on-primary"],
  ["primary-container", "on-primary-container"],
  ["secondary", "on-secondary"],
  ["secondary-container", "on-secondary-container"],
  ["tertiary", "on-tertiary"],
  ["tertiary-container", "on-tertiary-container"],
  ["error", "on-error"],
  ["error-container", "on-error-container"],
  ["surface", "on-surface"],
  ["surface-container-lowest", "on-surface"],
  ["surface-container-low", "on-surface"],
  ["surface-container", "on-surface"],
  ["surface-container-high", "on-surface"],
  ["surface-container-highest", "on-surface"],
  ["inverse-surface", "inverse-on-surface"],
  ["inverse-primary", "on-surface"],
] as const;

const lineColors = ["on-surface-variant", "outline", "outline-variant"] as const;

export default function UiGallery() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="mx-auto max-w-[var(--gs-page-max)] p-[var(--gs-page-gutter)]">
      <p className="text-eyebrow font-bold tracking-[0.14em] text-on-surface-variant uppercase">
        Development only
      </p>
      <h1 className="font-display text-page leading-[0.88] font-extralight tracking-[-0.05em]">
        UI <b className="font-black text-primary">gallery</b>
      </h1>

      <GallerySection
        title="Color swatches"
        note="Each fill is shown with its text partner. Toggle the dark class on html to check both themes."
      >
        <ul className="grid list-none gap-[var(--gs-gap-grid)] p-0 [grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))]">
          {colorRoles.map(([role, on]) => (
            <li
              key={role}
              className="rounded-card rounded-bl-joint p-[var(--gs-space-card)]"
              style={{ background: `var(--gs-${role})`, color: `var(--gs-${on})` }}
            >
              <p className="font-display text-item font-bold">{role}</p>
              <p className="text-label">text: {on}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-[var(--gs-gap-grid)] flex list-none flex-wrap gap-[var(--gs-gap-grid)] p-0">
          {lineColors.map((role) => (
            <li key={role} className="flex items-center gap-3 text-label">
              <span
                aria-hidden="true"
                className="inline-block size-11 rounded-full"
                style={{ background: `var(--gs-${role})` }}
              />
              {role}
            </li>
          ))}
        </ul>
      </GallerySection>

      <GallerySection
        title="Type styles"
        note="Urbanist for headings, Manrope for body text. The signature pairs a light word with a heavy one."
      >
        <dl className="grid gap-8">
          <TypeRow name="Hero title · text-hero">
            <p className="font-display text-hero leading-[0.82] font-extralight tracking-[-0.06em]">
              Fresh <b className="font-black text-primary">paint</b>
            </p>
          </TypeRow>
          <TypeRow name="Page title · text-page">
            <p className="font-display text-page leading-[0.88] font-extralight tracking-[-0.05em]">
              Fresh <b className="font-black">paint</b>
            </p>
          </TypeRow>
          <TypeRow name="Section title · text-section">
            <p className="font-display text-section leading-[0.88] font-extralight tracking-[-0.05em]">
              Fresh <b className="font-black">paint</b>
            </p>
          </TypeRow>
          <TypeRow name="Lead · text-feature">
            <p className="font-display text-feature leading-[1.15] font-light tracking-[-0.02em]">
              Paintings that start a <b className="font-extrabold">conversation</b>
            </p>
          </TypeRow>
          <TypeRow name="Card title · text-card">
            <p className="font-display text-card leading-[1.1] font-extrabold tracking-[-0.01em]">
              Evening light, Siliguri
            </p>
          </TypeRow>
          <TypeRow name="Item title · text-item">
            <p className="font-display text-item leading-[1.3] font-bold">Oil on canvas</p>
          </TypeRow>
          <TypeRow name="Body large · text-body-lg">
            <p className="text-body-lg leading-[1.6]">
              A profile that works as a painter&rsquo;s CV.
            </p>
          </TypeRow>
          <TypeRow name="Body · text-body">
            <p className="text-body leading-[1.6]">A profile that works as a painter&rsquo;s CV.</p>
          </TypeRow>
          <TypeRow name="Label · text-label">
            <p className="text-label leading-[1.4] font-semibold">Available for commissions</p>
          </TypeRow>
          <TypeRow name="Eyebrow · text-eyebrow">
            <p className="text-eyebrow leading-[1.4] font-bold tracking-[0.14em] uppercase">
              New this week
            </p>
          </TypeRow>
        </dl>
      </GallerySection>
    </main>
  );
}

function TypeRow({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-2 text-label text-on-surface-variant">{name}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}
