# ITCR institutional structure

The institutional page uses native node diagrams. Government is a single connected six-body graph; the other branches use the same relationship diagrams as the student movement. Phone diagrams stack readable nodes vertically. It does not display a PDF or an image of the source. All labels and relationships are transcribed from the December 2025 chart; this is a dated structure, not a claim of December 2026 currency.

`data/tec.json` contains 89 distinct bodies and seven diagram views: government, rectorate, administration, student life, academic affairs, research/outreach, and campuses/centers. All 26 schools, five postgraduate areas, offices, councils, campus units and academic centers shown in the source are represented. Coordination, advisory and functional independence relationships are labeled separately from reporting links.

`data/tec-chart.json` is the source-label inventory extracted from the PDF. Every one of its 91 labels maps to a node through `sourceLabels`; the San Carlos and San José director roles each appear twice in the source and once in the data. Tests check complete coverage, valid graph references, and connector routes that avoid other nodes. The original source PDF remains an external reference, with no PDF/SVG copy shipped in the website.

The interface and node names support Spanish and English. Official names such as TEC Digital remain unchanged; site branding uses ITCR.

## Official sources

- [Organigrama institucional del TEC, actualizado a diciembre de 2025](https://www.tec.ac.cr/sites/default/files/media/doc/organigrama-tec-2025.pdf). Primary source for names, branches, and the chart legend. Local source copy supplied for this task: `/home/dani/Downloads/organigrama-tec-2025.pdf`.
- [Estatuto Orgánico del Instituto Tecnológico de Costa Rica](https://www.tec.ac.cr/estatuto-organico-instituto-tecnologico-costa-rica). Official institutional rules for governance and vice rectorate roles; used as supporting context, not to expand the chart's hierarchy.
- [Funciones del Director del Centro Académico y del Consejo de Centro](https://www.tec.ac.cr/funciones-director-centro-academico-funciones-consejo-centro). Official context for academic-center directors and councils.

Sources checked on 2026-12-06. Translation of Spanish titles into English is descriptive; use the Spanish title as the institution's official name.
