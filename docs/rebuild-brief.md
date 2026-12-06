# Atlas ITCR rebuild

## Brief

A public, independent atlas for students who need to understand the institution and their movement. Start with two choices, then let connected diagrams do the explaining. Spanish and English. Preserve the ME, association and history datasets, including their translations. The institutional dataset represents the December 2025 chart, not a claim that the structure has remained unchanged since then.

## Concepts considered

Scores: originality / subject fit / feasibility / portability (lower portability is better).

| Concept | Anchor and signature | Scores |
| --- | --- | --- |
| Branching atlas | Two distinct governance structures share one institution. Connected routes lead from assemblies through representative and administrative bodies. A large diagram portal opens a navigable graph. | 4 / 5 / 5 / 2 |
| Student assembly | Representative debate is the material of the ME. Bodies sit around a circular chamber and selection brings their responsibilities forward. Less faithful to institutional hierarchy. | 4 / 4 / 3 / 3 |
| Institutional cutaway | Schools and campuses are physical parts of the institution. An architectural section reveals layers of governance. Strong metaphor, but risks inventing spatial relationships. | 4 / 3 / 3 / 3 |

Chosen: branching atlas, because actual relationships produce the composition without inventing institutional meaning.

## Concept card

Idea: understand two structures by following their connections.
Metaphor: an atlas of connected routes.
Signature: two diagram portals become a branch-focused diagram workbench.
Emotion: orientation and agency.
Motion verb: follow. Small path and node responses support selection; no idle motion competing with reading.
Screenshot: a selected branch against a dotted diagram surface, with its relationship and responsibilities visible together.

## Implementation decisions

Keep Next.js static export for the established hosting pipeline. Use a locally hosted Manrope variable font, SVG connections and semantic HTML node buttons. No animation framework, scroll replacement or WebGL: these would add download and interaction costs to an information tool. Native scrolling remains available to touch and keyboard users. Reduced motion removes transitions without hiding content.

Home composition: shared utility header, two large graph portals, nonaffiliation footer. Inner composition: structure switch, branch navigation, diagram, selected-body details. ME directory and history remain real content, with search and campus filtering.

The earlier instruction to delete DESIGN.md is respected; these implementation notes live here instead.

## QA decisions

The first independent critic scored the production evidence 7.03/10. Its main findings drove a single connected government diagram, legible vertically arranged phone diagrams, native route transitions, and corrected association-link accessible names. The home-page brevity and absence of a public sources section are intentional user requirements. Existing dates and punctuation in the preserved history dataset remain unchanged. The association with an unconfirmed name remains explicitly unavailable rather than receiving an invented current name; the official current San Carlos listing does not identify it (https://tec.ac.cr/en/node/49017).

Native React 19.3 ViewTransition supplies route snapshots without a navigation interceptor or extra animation dependency. Unsupported browsers navigate normally. Reduced-motion CSS disables snapshot animations, and client route changes focus the main content. Theme preferences explicitly set the root color-scheme because a stylesheet declaration overrides the metadata hint.

## Visual system

Palette: paper #f0f0ed, ink #20232b, map #171b27, ME route #b6a8ff, institutional route #edbd69, institutional portal #dedfd8. One locally hosted Manrope family provides display and body text. Branches use solid, dashed and dotted connections according to relationship, with accessible HTML node buttons over SVG lines. Restrained 4–8 px radii distinguish controls and surfaces without a generic card grid. Main spacing grows from controls (8–16 px) through diagram gutters (24–40 px) to content sections (75–115 px).

Desktop: two side-by-side graph entrances; inner heading above rail + diagram workspace. Phone: entrances stack, branch navigation scrolls natively, and graph targets become vertical routes. Header language/theme controls remain at least 44 px; the single nonaffiliation line closes the site.

## Final verification

- All 14 automated checks pass, including complete institutional coverage and compact diagram geometry.
- Production interaction checks cover all 89 bodies, 26 schools, ES/EN, theme modes, detail dialogs and Escape, deep links, association filtering, history, 320/390/768/1440px layouts, real 404 status and the legacy route.
- Final desktop, throttled phone, reduced-motion, keyboard and hover captures cover home, ME, institution and 404. All four pages have zero browser errors, zero axe violations, zero page overflow and zero measured CLS. Throttled phone LCP: home636ms, ME728ms, institution700ms, 404760ms.
- The final production audit reports zero failures. Its two warnings are deliberate: the requested two-selector home has little prose, and original history punctuation remains preserved.
- The fresh evidence-only critic scored 7.48/10 (design7.5, usability7.8, creativity7.0, content7.2). Developer areas scored8 except animation7.5. Remaining optional polish: reduce transition overlap and move phone diagrams higher; historical expansion needs new verified material rather than changes to the preserved account.
- The saved mobile layout fix renders both graph geometries on the server and lets container queries select the visible geometry before paint. This removes hydration layout shifts. Hidden variants do not participate in keyboard navigation or the accessibility tree; SVG marker IDs remain unique.
- Manual text contrast checks include the institutional portal labels at4.96:1. The final run used the existing Node24.22.1 runtime because Node was no longer on the shell PATH after the host restart; GitHub Actions continues to use Node22.

No public deployment or push was performed. Browser evidence is in /tmp/atlas-final and the independent report in /tmp/atlas-final-critic.md for this session.

The /atlas-itcr GitHub Pages export passed the same production interaction checks; canonical and OG URLs use that prefix. The GitHub repository is now rgdan/atlas-itcr. The local preview remains at http://127.0.0.1:4173/.
