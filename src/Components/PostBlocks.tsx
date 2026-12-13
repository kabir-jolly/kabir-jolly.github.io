import type { CSSProperties, ReactNode } from "react";

/* Building blocks of the post design language. See
   docs/post-design-language.md for when to use each. */

export interface FigureImage {
  src: string;
  alt: string;
  /** Short label under this image in a grid ("Wax prototype"). */
  label?: string;
}

interface FigureProps {
  images: FigureImage[];
  caption?: ReactNode;
  /** full = column width, medium = 520px, small = 340px. */
  size?: "full" | "medium" | "small";
  /** plate: diagram or slide on a paper plate. photo: bare, rounded. */
  kind?: "plate" | "photo";
}

export const Figure = ({
  images,
  caption,
  size = "full",
  kind = "plate",
}: FigureProps) => (
  <figure
    className={`pf pf-${size} pf-${kind}${caption ? " pf-numbered" : ""}`}
  >
    <div className="pf-frame">
      <div
        className="pf-grid"
        style={{ "--cols": images.length } as CSSProperties}
      >
        {images.map((img) => (
          <div className="pf-cell" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
            {img.label && (
              <div className="pf-cell-label label">{img.label}</div>
            )}
          </div>
        ))}
      </div>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

export const Facts = ({ items }: { items: [string, ReactNode][] }) => (
  <dl className="post-facts">
    {items.map(([k, v]) => (
      <div key={k}>
        <dt className="label">{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);

interface CalloutProps {
  label: string;
  /** accent: the point of the post. cool: a result that held up.
      neutral: a result that didn't, or an aside. */
  tone?: "accent" | "cool" | "neutral";
  title?: string;
  children: ReactNode;
}

export const Callout = ({
  label,
  tone = "accent",
  title,
  children,
}: CalloutProps) => (
  <div className={`post-callout post-callout-${tone}`}>
    <div className="label">{label}</div>
    {title && <h4>{title}</h4>}
    {children}
  </div>
);

export const Compare = ({ children }: { children: ReactNode }) => (
  <div className="post-compare">{children}</div>
);

interface AttachmentProps {
  href: string;
  thumb: string;
  title: string;
  meta: string;
}

export const Attachment = ({ href, thumb, title, meta }: AttachmentProps) => (
  <a
    className="post-attachment"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={thumb} alt="" />
    <span>
      <span className="post-attachment-title">{title}</span>
      <span className="post-attachment-meta label">{meta}</span>
    </span>
  </a>
);
