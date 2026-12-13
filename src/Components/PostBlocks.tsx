import type { CSSProperties, ReactNode } from "react";

/* Building blocks of the post design language. See
   docs/post-design-language.md for when to use each. */

export interface FigureImage {
  src: string;
  alt: string;
  /** Short label under this image ("Wax prototype"). */
  label?: ReactNode;
  /** Relative width in a row; use the image's aspect ratio so a row of
      different shapes lines up at one height. Default 1. */
  weight?: number;
}

interface FigureProps {
  images: FigureImage[];
  caption?: ReactNode;
  /** full = column width, medium = 520px, small = 340px. */
  size?: "full" | "medium" | "small";
  /** plate: diagram or chart on a paper plate. photo: bare, rounded. */
  kind?: "plate" | "photo";
  /** Let the text wrap beside the figure (wide screens only). */
  float?: "right";
}

export const Figure = ({
  images,
  caption,
  size = "full",
  kind = "plate",
  float,
}: FigureProps) => (
  <figure
    className={`pf pf-${size} pf-${kind}${float ? ` pf-float-${float}` : ""}`}
  >
    <div className="pf-frame">
      <div
        className="pf-grid"
        style={
          {
            "--cols": images
              .map((i) => `minmax(0, ${i.weight ?? 1}fr)`)
              .join(" "),
          } as CSSProperties
        }
      >
        {images.map((img) => (
          <div className="pf-cell" key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
            {img.label && <div className="pf-cell-label">{img.label}</div>}
          </div>
        ))}
      </div>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

interface StepsFigureProps {
  /** Column heads, e.g. ["Right nostril", "Left nostril"]. */
  columns: [string, string];
  /** One row per stage: its name and its two images. */
  rows: { label: string; images: [FigureImage, FigureImage] }[];
  caption?: ReactNode;
  size?: "full" | "medium";
}

export const StepsFigure = ({
  columns,
  rows,
  caption,
  size = "full",
}: StepsFigureProps) => (
  <figure className={`pf pf-${size} pf-plate`}>
    <div className="pf-frame">
      <div className="pf-steps">
        {columns.map((c) => (
          <div className="pf-col-head" key={c}>
            {c}
          </div>
        ))}
        {rows.map((row) => [
          <div className="pf-row-label" key={row.label}>
            {row.label}
          </div>,
          ...row.images.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
          )),
        ])}
      </div>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

const Arrow = () => (
  <svg className="post-flow-arrow" viewBox="0 0 28 10" aria-hidden="true">
    <path
      d="M1 5h24M21 1l4 4-4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface FlowProps {
  steps: { name: string; note?: string }[];
  caption?: ReactNode;
}

/** A process drawn as text: boxes joined by arrows. The last box is the
    result. */
export const Flow = ({ steps, caption }: FlowProps) => (
  <figure className="post-flow-figure">
    <ul className="post-flow">
      {steps.map((s, i) => (
        <li className="post-flow-step" key={s.name}>
          {i > 0 && <Arrow />}
          <span className="post-flow-box">
            {s.name}
            {s.note && <small>{s.note}</small>}
          </span>
        </li>
      ))}
    </ul>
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
