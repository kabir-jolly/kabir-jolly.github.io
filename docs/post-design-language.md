# Post design language

A small set of rules and blocks for project and writing posts, so a post reads
as one piece instead of a stack of poster slides. The blocks live in
`src/Components/PostBlocks.tsx`, the styles at the end of `src/index.css`.
`src/Components/projects/Wehab.tsx` is the reference post.

## Colour

| Token | Light | Dark | Means |
|---|---|---|---|
| `--accent` (= `--link`) | `#8c2f2b` rust | `#d9897c` | links, list dashes, flowchart arrows |

Rust is the only accent; everything else is warm neutral. Emphasis is a fill,
never a coloured side stripe or a thick border.

## Type

Body is Source Serif 4 at 17px / 1.7. Captions and image labels are the same
serif at 15px in the muted colour. Inter only for chart keys (the steps
figure's column heads and stage names) and flowchart steps.

## Rhythm and restraint

- Opt in with `<article className="post-sections">`: rust-dash lists, and
  headings clear any floated figure.
- Open with the story, not a summary panel. No section numbers, no "Fig. N",
  no summary or result callout boxes, no backing plates behind figures.
- Prefer prose. Keep a list only for things that really are a list (next
  steps). Avoid one-line paragraphs between images.
- No text inside images: crop baked-in captions and labels, and write them as
  real captions or image labels. Rebuild simple diagrams (flowcharts) natively.

## Blocks

- **`Figure`**: one or more images with one caption.
  - `kind="plate"` (default) for diagrams and charts: small corner radius,
    dimmed slightly in dark mode. `kind="photo"` for photographs: rounded.
  - `size`: `full` (column), `medium` (520px), `small` (340px). Size by how
    much detail the image holds.
  - Several images go side by side in one figure, each with an optional short
    `label`; give each a `weight` (its width at a shared height) when their
    shapes differ, so they line up.
  - `float="right"` lets the text wrap beside a small figure on wide screens
    (it stacks on phones). Use it for one or two figures per post at most.
- **`StepsFigure`**: the same pair of plots at each stage of processing, with
  column heads and a stage name above each row.
- **`Flow`**: a process as plain text steps joined by rust arrows; the last
  step (the result) is semibold. Wraps on narrow screens.
- **`LoudnessFlow`**: the wehab pipeline drawn as inline SVG in the original
  poster's two-row zigzag (rust-outlined boxes, filled result). Copy its
  pattern when a post's diagram has a real layout to preserve.
- **`Steps`**: a short numbered sequence (2–4 steps) as tinted cards side by
  side; stacks on phones. Use it for a "how it works" slide.
- **`Table`**: real tables (architectures, results) as text, never a
  screenshot. `align` per column, `fit` for small tables; bold the best value.
- **`Diagrams.tsx`**: per-post SVG diagrams in the same rust box style
  (`MultitaskHeads`, `TrainingPipeline`). Wide ones scroll sideways on phones.
- A poster, paper or deck is an ordinary link at the end ("CURIS symposium
  poster ↗"), not a full-width image.
