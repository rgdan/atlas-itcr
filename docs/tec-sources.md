# TEC institutional structure sources

The website displays the **complete December 2025 chart**, not a reconstructed or reduced tree. `public/diagrams/tec-2025.pdf` is an unchanged copy of the supplied official PDF. `public/diagrams/tec-2025.svg` is a vector conversion of its full page, including all branches, the relationship legend, campus sections, and original credits. The chart retains its official Spanish labels; the surrounding interface and search aliases are bilingual.

`data/tec-chart.json` indexes all 91 organization labels extracted with Poppler `pdftotext -bbox-layout`. The document heading, legend explanations, date, and credits remain in the image but are excluded from unit search. Each index entry stores its original page coordinates so search can highlight the actual label without inventing a reporting relationship. Repeated campus roles include their location in search results.

To replace the source, copy the new PDF, convert the whole page with `pdftocairo -svg`, and regenerate the label coordinates from that same PDF. The image and index must describe the same document. `pnpm test` checks region bounds, bilingual search aliases, and the presence of the complete PDF/SVG assets.

## Supplemental research data

The summary in `data/tec.json` is based on the TEC's institutional organization chart, which states that it was updated in **December 2025**. It is a dated snapshot, not a claim that every unit or reporting relationship has been reverified as of December 2026. The chart is the source for the unit names and their displayed organization. This data includes the principal governance bodies, vice rectorates, selected key offices and units, all 26 legible schools under Docencia, all five legible postgraduate academic areas, and campus/academic-center organization shown in the chart.

The chart distinguishes appointment, external advisory, coordination, functional independence, unit-level dependence, advisory roles, and technical/administrative deconcentration. The node tree captures the clear principal affiliations needed for a readable summary; `relation` records explicit non-hierarchical relationships where useful. Campus and academic-center labels are separate from director roles because the diagram shows them as locations connected through coordination; campus advisory councils are labeled as advisory relationships rather than reporting units. Selected units shown under campus directors are included. Omitted graphical details and small units are not inferred.

## Official sources

- [Organigrama institucional del TEC, actualizado a diciembre de 2025](https://www.tec.ac.cr/sites/default/files/media/doc/organigrama-tec-2025.pdf). Primary source for names, branches, and the chart legend. Local source copy supplied for this task: `/home/dani/Downloads/organigrama-tec-2025.pdf`.
- [Estatuto Orgánico del Instituto Tecnológico de Costa Rica](https://www.tec.ac.cr/estatuto-organico-instituto-tecnologico-costa-rica). Official institutional rules for governance and vice rectorate roles; used as supporting context, not to expand the chart's hierarchy.
- [Funciones del Director del Centro Académico y del Consejo de Centro](https://www.tec.ac.cr/funciones-director-centro-academico-funciones-consejo-centro). Official context for academic-center directors and councils.

Sources checked on 2026-12-06. Translation of Spanish titles into English is descriptive; use the Spanish title as the institution's official name.

## Data integrity check

The JSON contains **88 nodes**: 26 schools and five postgraduate academic areas. Every node ID is unique, every non-null parent reference points to an existing ID, each node has at least one resolvable `sourceIds` entry, and all parent chains terminate without cycles. The four principal branches under Rectoría are the vice rectorates for Administration, Student Life and Academic Services, Academic Affairs (Docencia), and Research and Outreach (Investigación y Extensión). Campus and academic-center directors also appear under Rectoría, coordinating with the separate campus/location entries. This structure and its descendants reflect the diagram's displayed main branches, not a complete inventory of TEC dependencies.
