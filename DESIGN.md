# Design System — Bludylan Cyrus Pizarra Portfolio

Reading this as: personal academic and engineering portfolio for instructors, technical reviewers, and internship recruiters, in an APC Navy & Gold Swiss-editorial style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Brand Identity & Palette

Rooted in Asia Pacific College (APC) academic colors already established in this repository:

- Core Navy: Midnight Navy `#001840`, Royal Navy `#102a71`
- Accent Gold: Rich Gold `#f5c400` (primary action and active-state marker; `#ffdc5f` Soft Gold for dark-surface headings and dark-bar highlights)
- Neutrals (Light default): Canvas `#f8faff`, Surface `#ffffff`, Inset Surface `#eef2fa`, Primary Text `#001840`, Muted Text `#3f517f`, Control Border `#7a90bd`, Divider Border `#c8d4eb`
- Neutrals (Dark mode): Canvas `#050d21`, Surface `#0a193d`, Inset Surface `#102a71`, Primary Text `#fffdf0`, Muted Text `#c2cfe8`, Control Border `#4e72c9`, Divider Border `#254394`
- Semantic Feedback: Error (`#b91c1c` on `#fef2f2` light; `#fca5a5` on `#3b0d14` dark), Success (`#065f46` on `#ecfdf5` light; `#a7f3d0` on `#062e24` dark)

## Typography

- UI & Headings: `IBM Plex Sans`, selected for structured, readable academic-engineering character rather than AI-default Inter/Space Grotesk.
- Technical Metadata: `IBM Plex Mono`, restricted strictly to course codes, repository metadata, and tech tags, never for hero display headings.
- Fluid scale via `clamp()` on page `h1` (`clamp(1.75rem, 1.35rem + 1.8vw, 2.65rem)`).

## Layout, Rhythm & Craft Rules

- **RHYTHM 3 (Asymmetric / Varied)**:
  - Home opens with an asymmetric 7/5 hero pairing the introduction with the APC Academic Credential dossier (`LegacyBadge`), followed by a full-width Featured Lab spotlight (`MOBPROG React W3Schools Lab`), and a structured 2-column project grid below.
  - Projects page provides a dedicated filterable archive with status counts, course tags, and an explicit empty state with reset action.
  - Contact page uses a split dossier-and-form layout pairing direct repository links with an accessible, validated inquiry form.
- **Identity Motif**: Crisp 2px top structural rules in `#f5c400` / `#102a71` paired with square-edged monospace course markers (`rounded-sm`) that contrast with rounded interactive buttons (`rounded-md`).
- **Motion (Dial 1)**: Hover/focus/active color and border transitions only (`150ms`), disabled completely under `prefers-reduced-motion: reduce`.
- **Elevation & Radius**: Flat surfaces bordered by `>= 3:1` structural borders; shadow reserved strictly for the modal dialog overlay (`--shadow-modal`) so the dialog lifts above the backdrop.
