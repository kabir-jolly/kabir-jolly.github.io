# Post design language

A small set of rules and blocks for project and writing posts, so a post reads
as one piece instead of a stack of poster slides. The blocks live in
`src/Components/PostBlocks.tsx`, the styles at the end of `src/index.css`.
`src/Components/projects/Wehab.tsx` is the reference post.

## Colour

| Token | Light | Dark | Means |
|---|---|---|---|
| `--accent` (= `--link`) | `#8c2f2b` rust | `#d9897c` | links, labels, section numbers, figure numbers |
| `--accent-soft` | `#f6ebe8` | `#2a1c19` | the fill behind the post's main point ("In short") |
| `--cool` | `#2f6660` teal | `#8cc0b6` | a result that held up |
| `--cool-soft` | `#e7f0ee` | `#16221f` | its fill |
| `--surface` | `#f6f4f0` | `#1c1b1a` | quiet boxes: facts strip, asides, attachments |
| `--paper` | `#f6f4f0` | `#e6e1d9` | the plate under diagrams and slides |

One colour per meaning. Rust is the only accent; teal appears only for a
result that worked. Everything else is warm neutral. Emphasis is a fill,
never a coloured side stripe or a thick border.

## Type

Body is Source Serif 4 at 17px / 1.7. Small labels (facts, callout labels,
"Fig. 1") are Inter 11px, semibold, uppercase, tracked: the `.label` class.

## Rhythm

- Paragraphs 22px apart; sections (`h2`) 56px above, with a rust two-digit
  number. Opt in with `<article className="post-sections">`.
- Figures sit 36px above and below.
- Prefer prose. Keep a list only for things that really are a list (next
  steps, options). Avoid one-line paragraphs between images.

## Blocks

- **`Facts`**: one strip of 3 or 4 facts at the top (role, where, when, what
  was built). Values short enough to fit on one or two lines.
- **`Callout`**: `tone="accent"` for the one-sentence point of the post (at
  most one per post), `cool` for a result that held up, `neutral` for one that
  didn't or an aside.
- **`Compare`**: two callouts side by side, for two approaches.
- **`Figure`**: one or more images with one caption.
  - `kind="plate"` (default) for diagrams, charts and slides: they sit on the
    paper plate, and their white backgrounds blend into it, so they don't
    glare in dark mode. `kind="photo"` for photographs: bare, rounded.
  - `size`: `full` (column), `medium` (520px, most charts), `small` (340px,
    simple diagrams). Size by how much detail the image holds, not by default.
  - Several images go in one figure, side by side, each with an optional
    short `label`. Don't stack two figures with no text between them.
  - Captions are real text under the figure, numbered automatically. Crop
    any caption baked into an image and write it as the caption instead.
- **`Attachment`**: a poster, paper or slide deck as a small linked card at
  the end, instead of a full-width image.
