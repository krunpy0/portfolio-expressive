# krunpy portfolio

The desktop references are the attached 1512 × 982 exports and the matching [Figma file](https://www.figma.com/design/boceZDFarVVq8q1MFSQmHa/Untitled?node-id=0-1). Use frames `230:183` (home), `228:67` (projects), and `239:58` (project detail).

## Visual language

- Set all type in Chivo Mono. Use 128 px for the two desktop mastheads, 64 px for detail headings, 32 px for project titles and the profile name, and 20–24 px for reading and navigation.
- Use a white `#ffffff` canvas, black body text, `#005eff` underlined links, and `#0026ff` accents. The repeated blue letters are bold and decorative. Give each heading a concise accessible name.
- Use one-pixel black dividers, square edges, and the original avatar, collage, web badge, glyphs, and desktop-window artwork from Figma. Give links visible keyboard focus and keep arrows outside the underline.

## Pages

| Route | Composition |
| --- | --- |
| `/` | Full-height collage at the left edge. Masthead, short intro, and verified contact links above a rule. A 237 px profile column sits to the left of the stack and two asymmetrical featured project windows. Feature Moodila and Company Search. |
| `/projects` | Oversized title inset 84 px from the left on desktop. Four project rows with a bordered preview, an underlined title, a summary, and links. The profile and short index note sit in the right column. |
| `/projects/[slug]` | Left-aligned title, asymmetrical preview pair, description, stack, and links. Keep the profile at the right and place Home and Next below the divider. The last project wraps to the first. |
| `/about` | Extend the detail layout with a first-person introduction, the same stack and verified contacts, and the profile at the right. Use the confirmed portfolio content for the biography. |
| Unknown route | Keep the detail-page typography and return links to home and projects. |

## Content and responsive behavior

Use the four repositories supplied by the owner as the project catalog. Prefer repository screenshots where available. Where a screenshot slot has no source image, use a typographic project graphic with the project name, purpose, or stack. Keep summaries in English to match the references.

Scale the desktop masthead to fit its column. On tablet, reduce or remove the decorative side collage as room runs out. On mobile, stack the project previews and content, place profile navigation after the intro on home and below the main content elsewhere, and retain the same colors, rules, and link treatment.
