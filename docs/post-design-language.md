# Post design language

A small set of rules and blocks for project and writing posts, so a post reads
as one piece instead of a stack of poster slides. The blocks live in
`src/Components/PostBlocks.tsx`, the styles at the end of `src/index.css`.
`src/Components/projects/Wehab.tsx` is the reference post.

## Colour

| Token | Light | Dark | Means |
|---|---|---|---|
| `--accent` (= `--link`) | `#8c2f2b` rust | `#d9897c` | links, list dashes, flowchart arrows and result |
| `--accent-soft` | `#f6ebe8` | `#2a1c19` | flowchart step fill, attachment hover |
| `--surface` | `#f6f4f0` | `#1c1b1a` | quiet boxes: facts strip, attachments |
| `--paper` | `#f6f4f0` | `#e6e1d9` | the plate under diagrams and charts |

Rust is the only accent; everything else is warm neutral. Emphasis is a fill,
never a coloured side stripe or a thick border.

## Type

Body is Source Serif 4 at 17px / 1.7. Image labels and flowchart steps are
Inter, 12.5–14px. The facts strip uses the `.label` class (Inter 11px,
uppercase, tracked).

## Rhythm and restraint

- Opt in with `<article className="post-sections">`: rust-dash lists, more
  space above `h2`, headings clear any floated figure.
- No section numbers, no "Fig. N", no summary or result callout boxes.
- Prefer prose. Keep a list only for things that really are a list (next
  steps). Avoid one-line paragraphs between images.
- No text inside images: crop baked-in captions and labels, and write them as
  real captions or image labels. Rebuild simple diagrams (flowcharts) natively.

## Blocks

- **`Facts`**: one strip of 3 or 4 short facts at the top (role, where, when,
  what was built).
- **`Figure`**: one or more images with one caption.
  - `kind="plate"` (default) for diagrams and charts: they sit on the paper
    plate and their white backgrounds blend into it, so they don't glare in
    dark mode. `kind="photo"` for photographs: bare, rounded.
  - `size`: `full` (column), `medium` (520px), `small` (340px). Size by how
    much detail the image holds.
  - Several images go side by side in one figure, each with an optional short
    `label`; give each a `weight` (its width at a shared height) when their
    shapes differ, so they line up.
  - `float="right"` lets the text wrap beside a small figure on wide screens
    (it stacks on phones). Use it for one or two figures per post at most.
- **`StepsFigure`**: the same pair of plots at each stage of processing, with
  column heads and a stage name above each row.
- **`Flow`**: a process as boxes joined by arrows; the last box is the result.
  Stacks vertically on phones.
- **`Attachment`**: a poster, paper or slide deck as a small linked card at
  the end, instead of a full-width image.
