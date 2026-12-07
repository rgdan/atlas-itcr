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

## Institutional roles

Research checked on 2026-12-06.

Los campos `role` de [tec.json](../data/tec.json) resumen funciones en español e inglés; `roleSource` enlaza a la fuente principal por nodo. Las relaciones estructurales y los nombres se conservan según el organigrama institucional de diciembre de 2025.

### Fuentes institucionales consultadas

- [Estatuto Orgánico del ITCR](https://www.tec.ac.cr/estatuto-organico-instituto-tecnologico-costa-rica): artículos 1–3 (fines y misión académica integrada), artículo 5 (máxima autoridad y asambleas), artículo 18 (Consejo Institucional), artículos 23–26 (Rectoría), artículos 32–34 (vicerrectorías), artículos 38 y siguientes (consejos), artículo 40 (Consejo de Docencia), artículos 38 y 44–48 (consejos de Vicerrectoría), artículo 49 (áreas académicas), artículo 51 (funciones de departamentos académicos y de apoyo), artículo 70 bis 2 (Consejo de Posgrado), y artículos 77 bis y 81 (dirección y consejo asesor de Campus Local). Es la fuente de respaldo para los órganos colegiados y académicos sin una ficha funcional individual citada.
- [Funciones de la Asamblea Institucional Representativa](https://www.tec.ac.cr/funciones-asamblea-institucional-representativa): políticas generales, reforma e interpretación del Estatuto y fiscalización. El Estatuto reconoce tanto la Asamblea Institucional Plebiscitaria como la Representativa; no se atribuyen las funciones exclusivas de la AIR a la Asamblea Institucional como un todo.
- [Consejo Institucional](https://tec.ac.cr/consejo-institucional): directrices, fiscalización de políticas, aprobación de planes y presupuesto, y competencias regulatorias y académicas.
- [Organigrama institucional](https://www.tec.ac.cr/organigrama): estructura oficial actualizada a diciembre de 2025; respalda la pertenencia y el nivel de las dependencias, pero por sí solo no prueba funciones operativas.
- [Escuelas](https://tec.ac.cr/escuelas): fichas de presentación y áreas de algunas escuelas. Los roles de las escuelas se basan en el artículo 51 del Estatuto (responsabilidad de ofrecer enseñanza, investigación y extensión) y delimitan el campo por el nombre de cada escuela; no afirman competencias exclusivas ni especialidades no corroboradas.
- [Vicerrectoría de Docencia](https://www.tec.ac.cr/vicerrectoria-docencia): coordinación de actividades docentes, desarrollo curricular y mejoramiento de enseñanza-aprendizaje.
- [Vicerrectoría de Vida Estudiantil y Servicios Académicos](https://www.tec.ac.cr/vicerrectoria-vida-estudiantil-servicios-academicos): desarrollo integral, servicios y beneficios para favorecer bienestar, permanencia y graduación.
- [DEVESA](https://www.tec.ac.cr/departamento-vida-estudiantil-servicios-academicos-devesa): servicios y programas para la comunidad estudiantil del Campus San Carlos, incluidos admisión, becas, orientación, salud y biblioteca.
- [TEC Digital](https://www.tec.ac.cr/tec-digital): soporte, asistencia, capacitación y recursos educativos para el proceso de enseñanza-aprendizaje.
- [Clínica de Atención Integral en Salud](https://www.tec.ac.cr/en/clinica-atencion-integral-salud): atención directa y preventiva en salud para estudiantes y funcionarios.
- [Gestión Ambiental y Seguridad Laboral](https://www.tec.ac.cr/unidad-institucional-gestion-ambiental-seguridad-laboral-gasel): programas de gestión ambiental, seguridad laboral y regencia química.
- [Departamento de Administración de Mantenimiento](https://www.tec.ac.cr/departamento-administracion-mantenimiento): mantenimiento de infraestructura en los recintos que atiende.
- [Servicios SIBITEC](https://www.tec.ac.cr/servicios-sibitec): recursos de información, formación informacional y apoyo a la investigación.
- [Departamento Administrativo de San Carlos](https://revistas.tec.ac.cr/index.php/ventana/article/view/4724): servicios administrativos y operativos para esa comunidad.
- [Unidad de Gestión Administrativa de San José](https://www.tec.ac.cr/sites/default/files/media/doc/acta-aprobada-3461.pdf#page=23): procesos administrativos que se encontraban concentrados en la Unidad, según propuesta de reorganización de 2026.
- [Cultura y Deporte](https://www.tec.ac.cr/sites/default/files/2026-05/oferta-academica-2026-2027.pdf#page=14): docencia, investigación, extensión y acción social, además de actividades culturales y deportivas.
- [Reglamento de funciones de la Dirección de Extensión](https://tec.ac.cr/reglamento-funciones-especificas-direccion-extension): asesoría, seguimiento y evaluación de proyectos de extensión.
- [Reglamento del CEDA](https://www.tec.ac.cr/reglamentos/reglamento-funcionamiento-centro-desarrollo-academico-ceda-0): capacitación docente y planificación académica.
- [Consejo de Posgrado](https://www.tec.ac.cr/estatuto-organico-instituto-tecnologico-costa-rica): artículo 70 bis 2, funciones académicas, administrativas y de aprobación de planes de estudio de posgrado.
- [Vicerrectoría de Investigación y Extensión](https://tec.ac.cr/en/vicerrectoria-investigacion-extension): impulso y apoyo a investigación, extensión e innovación.
- [Organización de la Vicerrectoría de Investigación y Extensión](https://www.tec.ac.cr/organizacion-vicerrectoria-investigacion-extension): estructura y funciones publicadas de dependencias de VIE, incluyendo Dirección de Posgrados, Editorial Tecnológica y Centro de Vinculación. Las descripciones se circunscriben a funciones que aparecen expresamente en la página o al mandato estatutario.
- [Funciones del director y consejo de Centro Académico](https://www.tec.ac.cr/funciones-director-centro-academico-funciones-consejo-centro): coordinación de actividades, enlace institucional, asesoría, planificación y evaluación de metas del centro.
- [Reglamento de funciones de Dirección y Consejo del Centro Académico de Alajuela](https://tec.ac.cr/reglamento-funciones-persona-ejerce-direccion-centro-consejo-centro-academico-alajuela): funciones propias del Centro Académico de Alajuela.
- [Área Académica Agroforestal](https://tec.ac.cr/area-academica-agroforestal), [acuerdo de creación del Área Académica de Analítica de Negocio](https://www.tec.ac.cr/sites/default/files/media/doc/s3430-art-10-creacion-area-academica-analitica-negocio-sci-937-2025.pdf), [Doctorado Académico en Ingeniería](https://www.tec.ac.cr/doctorado-academico-ingenieria), [programa DOCINADE](https://www.tec.ac.cr/sites/default/files/media/doc/itcr-una-uned-docinade_postgrados2019-08-22-090822%20%281%29.pdf#page=2) y [Maestría en Gerencia de Proyectos](https://www.tec.ac.cr/reglamento-admision-maestria-gerencia-proyectos-area-academica-gerencia-proyectos): actividades, colaboración interuniversitaria y propósito de estas ofertas académicas.
- [Auditoría Interna](https://www.tec.ac.cr/reglamento-organizacion-funcionamiento-auditoria-interna-instituto-tecnologico-costa-rica), [Oficina de Ingeniería](https://www.tec.ac.cr/oficina-ingenieria), [Oficina de Equidad de Género](https://www.tec.ac.cr/oficina-equidad-genero), [Departamento de Aprovisionamiento](https://www.tec.ac.cr/departamento-aprovisionamiento), [Servicios Generales](https://www.tec.ac.cr/departamento-servicios-generales), [Gestión del Talento Humano](https://www.tec.ac.cr/departamento-gestion-talento-humano), [Departamento Financiero Contable](https://www.tec.ac.cr/departamento-financiero-contable) y [Departamento de Orientación y Psicología](https://www.tec.ac.cr/departamento-orientacion-psicologia-dop): funciones y descripciones operativas de esas unidades.

### Alcance y límites

Algunas dependencias aparecen en el organigrama sin una ficha pública de funciones identificable. En esos casos, el rol se limita a la función general que se desprende de su tipo y ubicación estatutaria, o a prestar apoyo administrativo/operativo indicado por el nombre; se evita atribuirles potestades de decisión o servicios no corroborados. El organigrama de 2025 no confirma cambios de estructura posteriores ni sustituye la normativa específica de cada órgano.
