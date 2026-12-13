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
  <svg className="post-flow-arrow" viewBox="0 0 18 10" aria-hidden="true">
    <path
      d="M1 5h16M13 1l4 4-4 4"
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
          {s.name}
          {s.note && ` (${s.note})`}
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

/** The loudness pipeline, laid out like the original poster diagram:
    two rows of boxes zig-zagging left to right. Drawn as inline SVG so it
    takes the site's colours and fonts. */
export const LoudnessFlow = ({ caption }: { caption?: ReactNode }) => {
  const W = 150;
  const H = 48;
  const box = (x: number, y: number, lines: string[], result = false) => (
    <g key={lines[0]}>
      <rect
        x={x}
        y={y}
        width={W}
        height={H}
        rx={8}
        className={result ? "lf-box lf-result" : "lf-box"}
      />
      {lines.map((t, i) => (
        <text
          key={t}
          x={x + W / 2}
          y={y + H / 2 + (i - (lines.length - 1) / 2) * 17}
          className="lf-text"
        >
          {t}
        </text>
      ))}
    </g>
  );
  return (
    <figure className="pf lf">
      <svg
        viewBox="-2 -2 716 144"
        role="img"
        aria-label="Audio file, then K-filtering, then thresholding, then summation, giving loudness in LUFS"
      >
        <defs>
          <marker
            id="lf-head"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" className="lf-head" />
          </marker>
        </defs>
        <line x1={75} y1={48} x2={75} y2={89} className="lf-arrow" markerEnd="url(#lf-head)" />
        <line x1={150} y1={114} x2={280} y2={26} className="lf-arrow" markerEnd="url(#lf-head)" />
        <line x1={356} y1={48} x2={356} y2={89} className="lf-arrow" markerEnd="url(#lf-head)" />
        <line x1={431} y1={114} x2={561} y2={114} className="lf-arrow" markerEnd="url(#lf-head)" />
        {box(0, 0, ["Audio file"])}
        {box(0, 90, ["K-filtering"])}
        {box(281, 0, ["Thresholding"])}
        {box(281, 90, ["Summation"])}
        {box(562, 90, ["Loudness", "(LUFS)"], true)}
      </svg>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

/** A numbered sequence of steps, side by side (stacked on phones). */
export const Steps = ({ steps, caption }: { steps: ReactNode[]; caption?: ReactNode }) => (
  <figure className="pf post-steps-figure">
    <ol className="post-steps">
      {steps.map((s, i) => (
        <li key={i}>
          <span className="post-steps-n">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

/** A small data table in the site's type. Mark a cell bold with <b>. */
export const Table = ({
  head,
  rows,
  caption,
  align,
  fit,
}: {
  /** Shrink to its content instead of filling the column. */
  fit?: boolean;
  head: ReactNode[];
  rows: ReactNode[][];
  caption?: ReactNode;
  /** One per column: "l" (default) or "r". */
  align?: ("l" | "r")[];
}) => (
  <figure className={`pf post-table-figure${fit ? " post-table-fit" : ""}`}>
    <div className="post-table-scroll">
      <table className="post-table">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className={align?.[i] === "r" ? "r" : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={align?.[j] === "r" ? "r" : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);
