import type { ReactNode } from "react";

/* Native diagrams rebuilt from slide images. Shared look: rust-outlined
   boxes on a soft rust fill (classes lf-* in index.css). */

const Head = () => (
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
);

const Arrow = ({ d }: { d: string }) => (
  <path d={d} className="lf-arrow" fill="none" markerEnd="url(#lf-head)" />
);

/** Text with an optional subscript: ["BERT", "m"] renders BERT with m low. */
type Run = string | [string, string];
const Line = ({ x, y, runs, className = "lf-text" }: { x: number; y: number; runs: Run[]; className?: string }) => (
  <text x={x} y={y} className={className}>
    {runs.map((r, i) =>
      typeof r === "string" ? (
        <tspan key={i}>{r}</tspan>
      ) : (
        <tspan key={i}>
          {r[0]}
          <tspan className="lf-sub" dy="4">
            {r[1]}
          </tspan>
          <tspan dy="-4"> </tspan>
        </tspan>
      ),
    )}
  </text>
);

const Box = ({
  x,
  y,
  w,
  h,
  lines,
  strong,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: Run[][];
  strong?: boolean;
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} className={strong ? "lf-box lf-result" : "lf-box"} />
    {lines.map((runs, i) => (
      <Line
        key={i}
        x={x + w / 2}
        y={y + h / 2 + (i - (lines.length - 1) / 2) * 19}
        runs={runs}
        className={strong && i === 0 ? "lf-text lf-text-strong" : "lf-text"}
      />
    ))}
  </g>
);

const Diagram = ({
  viewBox,
  label,
  caption,
  children,
}: {
  viewBox: string;
  label: string;
  caption?: ReactNode;
  children: ReactNode;
}) => (
  <figure className="pf lf lf-wide">
    <div className="lf-scroll">
      <svg viewBox={viewBox} role="img" aria-label={label}>
        <Head />
        {children}
      </svg>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

/** MinBERT phase 1: one BERT encoder feeding a head per task. */
export const MultitaskHeads = ({ caption }: { caption?: ReactNode }) => {
  const rows = [45, 130, 215];
  const bar = (x: number, y: number) => (
    <rect x={x} y={y - 24} width={10} height={48} rx={2} className="lf-bar" />
  );
  const pair = (y: number) => (
    <>
      <Line x={112} y={y - 14} runs={[["v", "1"]]} className="lf-var" />
      <Line x={112} y={y + 18} runs={[["v", "2"]]} className="lf-var" />
      <Arrow d={`M124 ${y - 14} L148 ${y - 2}`} />
      <Arrow d={`M124 ${y + 14} L148 ${y + 2}`} />
    </>
  );
  return (
    <Diagram
      viewBox="-2 -2 644 264"
      label="Phase 1 architecture: one BERT encoder feeds three heads. Sentiment: linear, ReLU, linear. Paraphrase: concatenate, linear, ReLU, linear. Similarity: cosine similarity, ReLU, times 5."
      caption={caption}
    >
      <rect x={0} y={5} width={86} height={250} rx={10} className="lf-box" />
      <text x={43} y={130} className="lf-text lf-text-strong">BERT</text>

      {/* Sentiment */}
      <Line x={112} y={rows[0] + 2} runs={["v"]} className="lf-var" />
      <Arrow d={`M124 ${rows[0]} H247`} />
      {bar(250, rows[0])}
      <Arrow d={`M260 ${rows[0]} H287`} />
      <Box x={290} y={rows[0] - 18} w={70} h={36} lines={[["ReLU"]]} />
      <Arrow d={`M360 ${rows[0]} H387`} />
      {bar(390, rows[0])}
      <Arrow d={`M400 ${rows[0]} H467`} />
      <Box x={470} y={rows[0] - 20} w={150} h={40} lines={[["Sentiment"]]} strong />

      {/* Paraphrase */}
      {pair(rows[1])}
      <Box x={150} y={rows[1] - 18} w={76} h={36} lines={[["Concat"]]} />
      <Arrow d={`M226 ${rows[1]} H247`} />
      {bar(250, rows[1])}
      <Arrow d={`M260 ${rows[1]} H287`} />
      <Box x={290} y={rows[1] - 18} w={70} h={36} lines={[["ReLU"]]} />
      <Arrow d={`M360 ${rows[1]} H387`} />
      {bar(390, rows[1])}
      <Arrow d={`M400 ${rows[1]} H467`} />
      <Box x={470} y={rows[1] - 20} w={150} h={40} lines={[["Paraphrase"]]} strong />

      {/* Similarity */}
      {pair(rows[2])}
      <Box x={150} y={rows[2] - 18} w={76} h={36} lines={[["Cos sim"]]} />
      <Arrow d={`M226 ${rows[2]} H287`} />
      <Box x={290} y={rows[2] - 18} w={70} h={36} lines={[["ReLU"]]} />
      <Arrow d={`M360 ${rows[2]} H377`} />
      <Box x={380} y={rows[2] - 18} w={40} h={36} lines={[["×5"]]} />
      <Arrow d={`M420 ${rows[2]} H467`} />
      <Box x={470} y={rows[2] - 20} w={150} h={40} lines={[["Similarity"]]} strong />
    </Diagram>
  );
};

/** MinBERT phase 2: single-task pretraining, averaging, multitask tuning. */
export const TrainingPipeline = ({ caption }: { caption?: ReactNode }) => {
  const stage = (x: number, epochs: string, title: string) => (
    <>
      <text x={x + 100} y={22} className="lf-label">{epochs}</text>
      <rect x={x} y={70} width={200} height={120} rx={10} className="lf-box" />
      <text x={x + 100} y={104} className="lf-text lf-text-strong">{title}</text>
      <Line x={x + 100} y={130} runs={[["BERT", "m"], "(STS + SST + Para)"]} className="lf-text lf-text-sm" />
      <text x={x + 100} y={156} className="lf-text lf-text-sm">+ gradient surgery</text>
    </>
  );
  return (
    <Diagram
      viewBox="-2 -2 864 264"
      label="Phase 2 training: three single-task BERT models trained for one epoch are averaged into one model, which is fine-tuned on all three tasks with gradient surgery, unfrozen for three epochs and then frozen for one."
      caption={caption}
    >
      <text x={85} y={22} className="lf-label">1 epoch</text>
      <rect x={0} y={34} width={170} height={222} rx={12} className="lf-group" />
      <Box x={15} y={50} w={140} h={50} lines={[[["BERT", "1"], "(STS)"]]} />
      <Box x={15} y={120} w={140} h={50} lines={[[["BERT", "2"], "(SST)"]]} />
      <Box x={15} y={190} w={140} h={50} lines={[[["BERT", "3"], "(Para)"]]} />
      <Arrow d="M170 130 H197" />
      <rect x={200} y={95} width={190} height={70} rx={10} className="lf-box" />
      <Line x={295} y={120} runs={[["BERT", "m"], "="]} className="lf-text lf-text-strong" />
      <text x={295} y={144} className="lf-text">average of the three</text>
      <Arrow d="M390 130 H417" />
      {stage(420, "3 epochs", "Unfrozen encoder")}
      <Arrow d="M620 130 H657" />
      {stage(660, "1 epoch", "Frozen encoder")}
    </Diagram>
  );
};
