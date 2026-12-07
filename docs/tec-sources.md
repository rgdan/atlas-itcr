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

## Institutional abbreviations

Checked on 2026-12-06 against official ITCR pages and documents. These codes appear alongside the full names and are searchable in Spanish and English. Spanish institutional codes are retained in both languages. Each `shortSource` records the supporting URL; absent codes have not been guessed. The dated chart hierarchy is unchanged. AIR belongs to the Asamblea Institucional Representativa, not the broader Asamblea Institucional; CIE belongs to the Consejo de Investigación y Extensión, not its separate vice rectorate council.

| Code | Body and official evidence |
| --- | --- |
| CI | [Consejo Institucional](https://www.tec.ac.cr/admision-restringida) |
| TIE | [Tribunal Institucional Electoral](https://tec.ac.cr/tribunal-institucional-electoral) |
| OPI | [Oficina de Planificación Institucional](https://www.tec.ac.cr/oficina-planificacion-institucional-opi-0) |
| OCM | [Oficina de Comunicación y Mercadeo](https://www.tec.ac.cr/oficina-comunicacion-mercadeo/quienes-somos) |
| VIESA | [Vicerrectoría de Vida Estudiantil y Servicios Académicos](https://www.tec.ac.cr/vicerrectoria-vida-estudiantil-servicios-academicos) |
| VIE | [Vicerrectoría de Investigación y Extensión](https://www.tec.ac.cr/organizacion-vicerrectoria-investigacion-extension) |
| CIE | [Consejo de Investigación y Extensión](https://www.tec.ac.cr/reglamento-programas-investigacion-extension-instituto-tecnologico-costa-rica) |
| DAR | [Departamento de Admisión y Registro](https://www.tec.ac.cr/sites/default/files/media/doc/manual-documentos-de-primer-ingreso-2027.pdf#page=1) |
| DBGS | [Departamento de Becas y Gestión Social](https://www.tec.ac.cr/retiro-justificado-especial) |
| CEDA | [Centro de Desarrollo Académico](https://www.tec.ac.cr/centro-desarrollo-academico-ceda) |
| VAD | [Vicerrectoría de Administración](https://www.tec.ac.cr/sites/default/files/media/doc/eval-pao-junio-25.pdf#page=34) |
| ViDa | [Vicerrectoría de Docencia](https://tecdigital.tec.ac.cr/servicios/ViDa-R-002-2025.pdf#page=1) |
| DOP | [Departamento de Orientación y Psicología](https://tec.ac.cr/departamento-orientacion-psicologia-dop) |
| CAIS | [Departamento Clínica de Atención Integral en Salud](https://tec.ac.cr/clinica-tec-ofrece-atencion-accesible-comunidad-institucional?page=145) |
| DATIC | [Departamento de Administración de Tecnologías de Información y Comunicaciones](https://www.tec.ac.cr/departamento-administracion-tecnologias-informacion-comunicaciones-datic) |
| DFC | [Departamento Financiero Contable](https://www.tec.ac.cr/sites/default/files/media/doc/s3434-art-11-creacion-plazas-2026-fees-sci-1038-2025.pdf#page=18) |
| GTH | [Departamento de Gestión del Talento Humano](https://tec.ac.cr/hoyeneltec/2025/06/02/tec-celebra-50-anos-su-departamento-gestion-talento-humano) |
| GASEL | [Unidad de Gestión Ambiental y Seguridad Laboral](https://www.tec.ac.cr/reglamento-administracion-bienes-instituto-tecnologico-costa-rica-1) |
| UNECAL | [Unidad Especializada de Investigación contra el Acoso Laboral](https://www.tec.ac.cr/unecal) |
| DCAI | [Dirección de Cooperación y Asuntos Internacionales](https://www.tec.ac.cr/convocatoria-programa-cooperacion-triangular-agencia-espanola-cooperacion-internacional-desarrollo) |
| OEG | [Oficina de Equidad de Género](https://www.tec.ac.cr/oficina-equidad-genero-celebra-25-anos-construyendo-igualdad) |
