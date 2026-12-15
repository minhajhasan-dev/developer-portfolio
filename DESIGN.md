---
name: Minhajul Hasan Portfolio
description: Halftone night, a near-black ink portfolio where dotted imagery resolves to colour under a tight display serif.
colors:
  ink-night: "#0b0a14"
  ink-night-raise: "#14122a"
  bone: "#ece7dc"
  dusk-grey: "#aaa6ba"
  hot-pink: "#ff3d94"
  paper: "#f4efe6"
  paper-raise: "#e9e2d4"
  paper-ink: "#17141f"
  paper-ink-dim: "#55506a"
  deep-pink: "#c20061"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  hero:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.3rem, 8.2vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  project-title:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1
  small:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  lede:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  frame: "10px"
  menu: "16px"
  pill: "999px"
spacing:
  pill-y: "0.5rem"
  pill-x: "1.4rem"
  gutter-mobile: "1.25rem"
  gutter-desktop: "2.5rem"
  work-gap: "7rem"
components:
  pill-primary:
    backgroundColor: "{colors.hot-pink}"
    textColor: "{colors.ink-night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.4rem"
    height: "2.75rem"
  pill-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.hot-pink}"
  pill-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.4rem"
    height: "2.75rem"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
  case-frame:
    backgroundColor: "{colors.ink-night-raise}"
    rounded: "{rounded.frame}"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    padding: "0.75rem 0"
  mobile-menu:
    backgroundColor: "{colors.ink-night}"
    rounded: "{rounded.menu}"
    padding: "1rem"
---

# Design System: Minhajul Hasan Portfolio

## Overview

**Creative North Star: "Halftone Night"**

A near-black ink ground with imagery printed as dots. Every picture starts as a halftone screen, a field of bone-coloured dots, and resolves to full colour when the visitor hovers, focuses, or scrolls it to the middle of the viewport. The type is a tight, heavy display serif with exactly one pink word per headline, set against a quiet grotesque body. Controls are pills. The result reads as an agency showcase scaled down to one developer: confident, dark, a little theatrical, and legible.

The theme follows the visitor. Dark is the default; the OS preference or a saved choice switches it to a warm paper theme where the dots turn to ink and pink deepens to hold contrast. The two themes share one structure and differ only in tokens and in which dot mask is shown.

**Key Characteristics:**
- Halftone dots as the imagery language, in two polarities (bone on night, ink on paper), always a positive image.
- One display serif (Gloock) carrying names, headlines, and list items; one grotesque (Hanken Grotesk) for everything else.
- One coloured word per headline, in the accent pink. Never two.
- Pill-shaped controls; hairline rules and borders; no shadows, no card grids, no icon tiles, no kickers.
- A single authored entrance on the hero (rise and fade), removed under reduced motion.

## Colors

A two-theme palette of one ink, one paper, one pink. Neutrals carry the page; pink is reserved for the primary action, the single headline word, focus, selection, and the active nav underline.

### Primary
- **Hot Pink** (#ff3d94): The dark-theme accent. Primary pill fill, the one coloured headline word, focus outline, text selection, caret, active-nav underline, link underline, and the hero dot-field lattice.
- **Deep Pink** (#c20061): The light-theme accent, darkened so pink text and white pill labels hold contrast on paper.

### Neutral
- **Ink Night** (#0b0a14): Dark page ground and the label colour on pink pills.
- **Ink Night Raise** (#14122a): Dark raised surface, behind project frames.
- **Bone** (#ece7dc): Dark-theme text and the dark-theme dot colour (drawn at 0.78 alpha).
- **Dusk Grey** (#aaa6ba): Dark-theme secondary text, scrollbar, and the dot-rule.
- **Paper** (#f4efe6): Light page ground.
- **Paper Raise** (#e9e2d4): Light raised surface.
- **Paper Ink** (#17141f): Light-theme text and dot colour (0.82 alpha).
- **Paper Ink Dim** (#55506a): Light-theme secondary text.

Hairlines (`--line`) are the text colour at 16% (dark) or 18% (light) opacity: rgb(236 231 220 / 0.16) and rgb(23 20 31 / 0.18).

### Named Rules
**The One Word Rule.** Each headline carries at most one accent-coloured word (`.accent`), chosen for meaning. A second coloured word dilutes the first.

**The Positive Dot Rule.** Dots are masks, not overlays: each theme has its own mask set (`-dots.webp` for dark, `-dots-ink.webp` for light) so the picture is always a positive image. Never invert a mask with a filter.

## Typography

**Display Font:** Gloock (400, self-hosted, Georgia fallback). A high-contrast, tight serif used with negative tracking.
**Body Font:** Hanken Grotesk (variable 100 to 900, self-hosted, system sans fallback). Neutral and open so the serif holds the personality.
**Code Font:** the system monospace stack (ui-monospace, SFMono-Regular, Menlo, Consolas, monospace), not self-hosted. Used only for code samples and inline code in articles (`.post`).

### Hierarchy
- **Hero** (Gloock 400, clamp(2.3rem, 8.2vw, 6rem), 0.98, -0.025em): The home headline only, centred, two lines, balanced wrap.
- **Page Title** (Gloock, 3.75rem mobile / 6rem from md): The H1 of Projects, About and Skills, each with one accent word. The error page steps down to 3rem / 4.5rem.
- **Section Title** (Gloock, 2.25rem / 3.75rem): Section headings such as "Recent work" and the stack statement; the footer prompt steps up to 3rem / 4.5rem.
- **Project Title** (Gloock, 2.25rem / 3rem): Project names; list items in the stack run at 1.875rem / 3rem in Gloock.
- **Body** (Hanken Grotesk 400, 1.0625rem, 1.6): Running text, capped at 62ch (`.measure`). Secondary copy uses `.dim`.
- **Label** (Hanken Grotesk 600, 0.95rem, line-height 1): Pill text. Nav links are 500 weight in dim ink.
- **Small** (0.875rem): dates, tech lists, form and calculator labels (600 weight), and notes.
- **Lede** (1.125rem, 1.25rem from md): the paragraph under a page or article title, and calculator results.

Paragraphs and list items wrap with `text-wrap: pretty`; display headings use `balance`.

Display is 400 only; hierarchy comes from size and the single accent word, not weight.

## Layout

Content sits in a 84rem (1344px) centred container with 1.25rem side padding, 2.5rem from the md breakpoint. Pages use a 12-column grid from lg: project text and image split 7 / 5 with alternating sides; About runs 8 / 4 with the portrait on the right; Skills and the stack section use 3 / 9 and 5 / 7. Vertical rhythm is generous and uneven by intent: 7rem between project cases, 10rem before the stack section, 8rem above the footer. Sections are separated by hairline rules or a dotted rule, not boxes. The hero is centred, at least 80svh minus 5rem tall, with a portrait ghosted at one edge and a dot-field lattice behind. Default Tailwind breakpoints (sm 640, md 768, lg 1024) apply; the nav collapses to a Menu pill below md, and its links sit 1.25rem apart until lg (2rem) so it fits a portrait tablet. The open menu closes on Escape (focus returns to Menu) or a tap outside. Standalone text links use `.tap` for a 44px-tall hit area without moving the layout.

## Elevation & Depth

Flat. There are no box-shadows anywhere. Depth comes from tonal layering (page ground, raised frame colour), 1px hairline borders, and the dot masks fading in and out. The portrait dissolves with gradient masks instead of a drop edge.

### Named Rules
**The No Shadow Rule.** Separation is a hairline or a tonal step, never a shadow.

## Shapes

Two shapes only: full pills (999px) for controls and round icon buttons, and small rounded frames (10px) for project imagery. The mobile menu panel uses a 16px radius (rounded-2xl). Form fields are not boxes: transparent with a bottom hairline and 0 radius. Project frames are 1200 : 700; the portrait is 490 : 509 and is edge-masked, not framed.

## Components

### Buttons
- **Primary pill:** Accent fill and border, label in the accent ink, 44px minimum height, 0.5rem x 1.4rem padding, 600 weight. Hover inverts to transparent with accent text; active scales to 0.97. Trailing arrow glyph is allowed on external links.
- **Quiet pill:** Transparent, 1px hairline border, bone text; hover raises the border to full ink. Used for the mobile Menu toggle.
- **Icon button:** 44px circle with a hairline border; hover moves the border to ink (theme toggle) or to accent with accent glyph (social links).
- **Text link:** Ink text with a 2px accent underline offset 0.3em; hover turns the text accent.

### Navigation
Wordmark in Gloock on the left, five nav links (Projects, Services, Writing, About, Skills) centred-right, theme toggle and a Contact pill on the right. Current page is marked by a 2px accent underline and full-ink text; others sit in dim ink. A skip link appears on focus.

### Project case (signature)
An article of a 7-column frame and a 5-column text block. The frame shows a halftone mask first and the colour image sits at 0 opacity, scaled 1.03. On hover, focus-within, or when the case reaches the viewport middle (`data-inview`), the image fades to 1 and settles to scale 1 while the dots fade to 0. Text block: tech list in dim small text joined by middle dots, Project Title, dim description, primary pill plus a text link to source. Dot masks are only loaded once the case is near the viewport.

### Portrait
Greyscale, slightly contrasted photo fading out at the bottom, with a pink dot mask behind it that carries the shoulders; the edges dissolve horizontally. On the About page (`data-resolve`) it resolves to colour on hover or when scrolled into the middle.

### Inputs
Underline-only fields: transparent, bottom hairline, 0.75rem vertical padding. Hover darkens the line to dim ink; focus turns it accent (the line replaces the outline). Labels are small, 600 weight, above the field. Status message sits beside the submit pill; errors use the accent colour.

### Article (`/writing/<slug>`)
Dim byline and date line, then the title as a Page Title stepped down (2.25rem / 3rem / 3.75rem) with one accent word, a lede at 1.125–1.25rem, and the body under a hairline. Body text follows the Body style capped at 62ch; h2 is Gloock 400 at clamp(1.75rem, 3.2vw, 2.5rem); links use the text-link underline; unordered lists use the accent dot from the feature list. A calculator in an article (`.calc`, e.g. the delivery commission one) uses the same raised surface, hairline and 10px radius at up to 48rem, with underline fields in two columns from sm and its results under a hairline, updated live. Code blocks sit on the raised surface (`--bg-raise`) with a 1px hairline and the 10px frame radius, no shadow, scroll sideways and are keyboard-focusable. The article ends with a hairline and two links: the related project and the next article.

### Pitch video (home `#pitch`, `/services#pitch`)
The 30-second pitch film. On the home page it sits centred directly under the hero at up to 60rem wide, with no heading of its own (the hero introduces it), so its poster is what rises into the bottom of the first viewport; "Recent work" follows 7rem below. On Services it sits in the page grid (heading and one dim line in 3 columns, the film in 9). It reuses the project case frame: before playing, its poster (a frame of the film's opening) is a halftone mask that resolves to colour on hover, focus or mid-viewport, exactly like a project image. The frame is 16:9 from md and 9:16 below, held to 80svh tall and centred; each shape has its own poster and mask pair. A primary pill, "Play the pitch" with a play glyph, sits in the bottom-left corner; over the picture it stays solid on hover and the glyph nudges instead. Nothing downloads before the film is reached or pressed.

When 60% of the frame is on screen the film starts on its own, silently (browsers allow sound only after a click), as a preview: the poster fades out, captions are drawn by the page in the text face on a dark band (`--film-ink` on `--film-ground`, the same in both themes because they sit on the film) just above a control row, and a 2px accent line along the bottom shows progress. The control row, bottom-left, is a "Play with sound" primary pill and a 44px round pause/resume button on the page ground; clicking the film itself also plays with sound. The preview pauses below 25% visible or when the tab is hidden and resumes on return, unless the visitor paused it. It never starts under `prefers-reduced-motion` or Save-Data, or where the browser refuses autoplay; those visitors get the press-to-play poster. "Play with sound" and "Watch again" all restart the film from the beginning with sound and the browser's own controls (captions there are the browser's, in the text face, colours left to the visitor's caption settings), and move focus to the player. At the end a solid raised panel replaces the film's own end card with the real actions: "Have something to **build**?" in display type, a "Chat on WhatsApp" primary pill (which takes focus if the player had it) and a "Watch again" quiet pill. If no source plays, a note on a 90% ground strip points to the transcript. Below the frame, "Read the transcript" is a text link with a chevron that opens the voiceover as body text at 62ch.

### Halftone devices
`.dot-field` is a pure-CSS 45-degree lattice of accent dots (14px pitch) masked to an ellipse. `.dot-rule` is an 8px strip of dim dots (10px pitch) used as a section divider.

## Do's and Don'ts

### Do:
- **Do** colour exactly one word per headline with `.accent`.
- **Do** keep imagery halftone-first, and resolve it to colour on hover, focus, and mid-viewport.
- **Do** supply both mask polarities (`-dots.webp`, `-dots-ink.webp`) for any new halftone image.
- **Do** use pill shapes (999px) for every button and 44px minimum targets.
- **Do** set Gloock at weight 400 with -0.025em tracking and 0.98 line-height, and cap running text at 62ch.
- **Do** separate sections with 1px hairlines (`--line`) or the dot rule.
- **Do** keep the hero entrance (`rise`, 0.9s on cubic-bezier(0.16, 1, 0.3, 1)) and remove it under `prefers-reduced-motion`.
- **Do** read all colours from the CSS variables, never literals.

### Don't:
- **Don't** add kickers, eyebrows, icon tiles, or card grids.
- **Don't** use box-shadows or glow; the old pink-glow look is gone.
- **Don't** invert a dot mask with a filter for the other theme.
- **Don't** use a second accent colour or more than one coloured word per headline.
- **Don't** set display type in bold or in the body face, or body copy in Gloock.
- **Don't** add scroll-triggered entrance animation beyond the hero. (The pitch video's silent autoplay is content, not an entrance, and is the one owner-requested exception: muted, pausable, off under reduced motion.)
