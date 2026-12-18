import type { ReactNode } from "react";

type GallerySectionProps = {
  title: string;
  note?: string;
  children: ReactNode;
};

export function GallerySection({ title, note, children }: GallerySectionProps) {
  return (
    <section aria-labelledby={`gallery-${slug(title)}`} className="mt-[var(--gs-space-hero)]">
      <h2
        id={`gallery-${slug(title)}`}
        className="font-display text-feature leading-[1.15] font-extrabold tracking-[-0.02em]"
      >
        {title}
      </h2>
      {note ? <p className="mt-2 text-body text-on-surface-variant">{note}</p> : null}
      <div className="mt-7">{children}</div>
    </section>
  );
}

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
