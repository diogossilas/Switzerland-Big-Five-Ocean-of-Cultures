import { LanguageCode } from '../../types';

export interface UIStrings {
  // App header
  brandTitle: string;
  brandBadge: string;
  brandSubtitle: string;
  btnArchitecture: string;
  btn5Factors: string;
  btn10Aspects: string;
  btnGlobalBenchmark: string;
  btnGlobalBenchmarkTooltip: string;
  languageSelectLabel: string;

  // Overview Banner
  badgeTranscultural: string;
  btnPipelineTrigger: string;
  mainTitle: string;
  mainSubtitle: string;
  metricConscientiousness: string;
  metricConscientiousnessSub: string;
  metricEmotionalStability: string;
  metricEmotionalStabilitySub: string;
  metricOpenness: string;
  metricOpennessSub: string;
  metricSexDiff: string;
  metricSexDiffSub: string;

  // Radar Studio
  studioTitle: string;
  studioSubtitle5: string;
  studioSubtitle10: string;
  studioModeLabel: string;
  chartMaleTitle: string;
  chartMaleSubtitle: string;
  chartFemaleTitle: string;
  chartFemaleSubtitle: string;
  chartCompTitle: string;
  chartCompSubtitle: string;
  legendFemale: string;
  legendMale: string;
  legendDelta: string;
  legendBenchmark: string;
  btnExportSvg: string;
  btnResetZoom: string;
  tooltipScore: string;
  tooltipDiff: string;
  tooltipDiffFemale: string;
  tooltipDiffMale: string;
  tooltipEqual: string;

  // Trait Inspector
  inspectorBadge: string;
  inspectorTitle: string;
  inspectorSubtitle: string;
  btnExpandAspects: string;
  btnCollapseAspects: string;
  summaryCardBadge: string;
  summaryCardTitle: string;
  summaryCardDesc: string;

  // Comparative Matrix
  matrixTitle: string;
  matrixSubtitle: string;
  matrixItemsCount: string;
  searchPlaceholder: string;
  filterAll: string;
  tableColAspect: string;
  tableColFemale: string;
  tableColMale: string;
  tableColDelta: string;
  tableColContext: string;
  tableNoResults: string;
  tableEqualBadge: string;

  // Cultural Foundations & References
  foundationsBadge: string;
  foundationsTitle: string;
  foundationsSubtitle: string;
  referencesBadge: string;
  referencesTitle: string;
  referencesSubtitle: string;

  // Architecture Modal
  modalBadge: string;
  modalTitle: string;
  modalSubtitle: string;
  modalWorkflowTitle: string;
  phase1Title: string;
  phase1Desc: string;
  phase1Status: string;
  phase2Title: string;
  phase2Desc: string;
  phase2Status: string;
  phase3Title: string;
  phase3Desc: string;
  phase3Status: string;
  phase4Title: string;
  phase4Desc: string;
  phase4Status: string;
  unitsTitle: string;
  unitDomainTitle: string;
  unitDomainDesc: string;
  unitMathTitle: string;
  unitMathDesc: string;
  unitStateTitle: string;
  unitStateDesc: string;
  unitUiTitle: string;
  unitUiDesc: string;
  modalFooterNote: string;
  modalBtnClose: string;

  // Footer
  footerSub: string;
  footerMeta: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  'de-CH': {
    brandTitle: 'Die Schweizer Psyche',
    brandBadge: 'SHP • BFAS',
    brandSubtitle: 'Transkulturelle Psychometrie & Big-Five-Aspekte der Schweiz',
    btnArchitecture: 'Modulare Architektur',
    btn5Factors: '5 Faktoren',
    btn10Aspects: '10 Aspekte',
    btnGlobalBenchmark: 'Weltmedian (50)',
    btnGlobalBenchmarkTooltip: 'Globale Referenzlinie des Weltmedians (50) ein- oder ausblenden',
    languageSelectLabel: 'Sprache',

    badgeTranscultural: 'Kulturpsychologie & Psychometrischer Dimorphismus',
    btnPipelineTrigger: 'Brief → Sketch → Studio → Modularisierung',
    mainTitle: 'Die durchschnittliche Schweizer Persönlichkeit in 3 Spinnendiagrammen',
    mainSubtitle: 'Basierend auf kulturvergleichenden Studien von David P. Schmitt, Robert McCrae, dem Schweizer Haushalt-Panel (SHP/FORS) und der 10-Aspekte-Taxonomie des BFAS (DeYoung et al.). Normiert auf eine Skala von 0–100 (wobei 50 der weltweite Median ist).',
    metricConscientiousness: 'Nationale Gewissenhaftigkeit',
    metricConscientiousnessSub: 'Weltweiter Spitzenreiter in Pünktlichkeit & Ordnung',
    metricEmotionalStability: 'Emotionale Stabilität',
    metricEmotionalStabilitySub: 'Hohe Gelassenheit & minimale Ängstlichkeit (N: 40.5)',
    metricOpenness: 'Innovation & Offenheit',
    metricOpennessSub: '69.5 / 100 — Hohe Bildung & alpiner Kunstsinn',
    metricSexDiff: 'Grösste Geschlechterdifferenz',
    metricSexDiffSub: 'Frauen: 76 vs. Männer: 52',

    studioTitle: 'Spinnendiagramme: Männlich, Weiblich & Kombinierter Vergleich',
    studioSubtitle5: 'Dargestellt werden die 5 Hauptfaktoren des Big Five (0 bis 100)',
    studioSubtitle10: 'Dargestellt werden die 10 neurobiologischen Aspekte nach DeYoung, Weisberg & Hirsh (BFAS)',
    studioModeLabel: 'Modus',
    chartMaleTitle: 'Männliches Profil (CH)',
    chartMaleSubtitle: 'Nationale Durchschnittswerte männlicher Befragter',
    chartFemaleTitle: 'Weibliches Profil (CH)',
    chartFemaleSubtitle: 'Nationale Durchschnittswerte weiblicher Befragter',
    chartCompTitle: 'Direkter Vergleich (Beide)',
    chartCompSubtitle: 'Gleichzeitige Überlagerung Weiblich vs. Männlich',
    legendFemale: 'Weiblich (F)',
    legendMale: 'Männlich (M)',
    legendDelta: 'Differenz (Δ)',
    legendBenchmark: 'Weltmedian (50)',
    btnExportSvg: 'SVG exportieren',
    btnResetZoom: 'Fokus zurücksetzen',
    tooltipScore: 'Wert',
    tooltipDiff: 'Unterschied',
    tooltipDiffFemale: 'Höher bei Frauen',
    tooltipDiffMale: 'Höher bei Männern',
    tooltipEqual: 'Gleich',

    inspectorBadge: 'Psychometrische Analyse nach Faktoren',
    inspectorTitle: 'Detaillierung der Faktoren und BFAS-Aspekte',
    inspectorSubtitle: 'Klicken Sie auf eine Karte, um die detaillierten Verhaltens- und Kulturfacetten einzusehen.',
    btnExpandAspects: 'Aspekte anzeigen',
    btnCollapseAspects: 'Aspekte ausblenden',
    summaryCardBadge: 'Gesamtübersicht',
    summaryCardTitle: 'Helvetisches Psychologisches Profil',
    summaryCardDesc: 'Die Schweiz vereint eine extrem hohe Gewissenhaftigkeit (Ordnung & Fleiss), hohe Offenheit (Innovation & Ästhetik) und niedrigen Neurotizismus. Dies begründet hohe Produktivität, gesellschaftliche Stabilität und Verlässlichkeit.',

    matrixTitle: 'Vergleichsmatrix der 10 BFAS-Aspekte',
    matrixSubtitle: 'Präzise Geschlechterdifferenzierung mit normierten Werten und Abweichungen vom weltweiten Median (50).',
    matrixItemsCount: 'Einträge',
    searchPlaceholder: 'Aspekt filtern...',
    filterAll: 'Alle (10)',
    tableColAspect: 'Aspekt & Trait',
    tableColFemale: 'Weiblich (0-100)',
    tableColMale: 'Männlich (0-100)',
    tableColDelta: 'Differenz (Δ W - M)',
    tableColContext: 'Interpretation & Kultureller Kontext',
    tableNoResults: 'Kein Aspekt mit den aktuellen Kriterien gefunden.',
    tableEqualBadge: '0 (Gleich)',

    foundationsBadge: 'Psychologischer & Soziologischer Kontext',
    foundationsTitle: 'Kulturelle Fundamente der Schweizer Persönlichkeit',
    foundationsSubtitle: 'Die psychometrischen Werte spiegeln eine historische Symbiose aus stabilen Institutionen, direkter Konkordanzdemokratie, alpiner Vielsprachigkeit und einer tiefen Qualitäts- und Präzisionskultur wider.',
    referencesBadge: 'Wissenschaftliche Basis & Kulturvergleich',
    referencesTitle: 'Akademische Quellen und Erhebungsmethodik',
    referencesSubtitle: 'Diese psychometrische Analyse integriert anerkannte Forschung des Fünf-Faktoren-Modells (Big Five / BFAS), normiert auf einer Perzentilskala von 0 bis 100 mit Median 50.',

    modalBadge: 'Software-Architektur & Modulares Design',
    modalTitle: 'Separation of Concerns (SoC) & Architektur-Workflow',
    modalSubtitle: 'Konzeptionelles Mapping des Lebenszyklus Brief → Sketch → Studio → Modularisierung.',
    modalWorkflowTitle: 'Engineering- & Design-Pipeline',
    phase1Title: 'Anforderungen & Domäne',
    phase1Desc: 'Definition der Big-Five-Taxonomie, 10 BFAS-Aspekte und transkultureller Schweizer Rohdaten.',
    phase1Status: 'Domäne formalisiert',
    phase2Title: 'Modelle & Polargeometrie',
    phase2Desc: 'Mathematischer Entwurf polarer Koordinatenachsen, radialer Polygone und Typschnittstellen.',
    phase2Status: 'Verträge & Geometrie',
    phase3Title: 'Visuelles Studio & UI',
    phase3Desc: 'Interaktiver Canvas, SVG-Rendering der 3 Spinnendiagramme und dynamische Tabellen.',
    phase3Status: 'Aktives Interface',
    phase4Title: 'SoC-Entkopplung',
    phase4Desc: 'Aufteilung in autonome Einheiten: Typen, Geometrie-Engine, Berechnungen, Hooks und UI-Atome.',
    phase4Status: 'Vollständig Modular',
    unitsTitle: 'Kohärente und Unabhängige Systemeinheiten',
    unitDomainTitle: 'Domänen- & Typenmodul',
    unitDomainDesc: 'Definiert unveränderliche Verträge: BigFiveTrait, AspectScore und RadarDataPoint.',
    unitMathTitle: 'Geometrie- & Rechenmotor',
    unitMathDesc: 'Isolierte mathematische Funktionen für polare Trigonometrie, SVG-Pfade und Δ-Abweichungsberechnung.',
    unitStateTitle: 'Zustandsschicht & Custom Hooks',
    unitStateDesc: 'Dedizierte Hooks (useRadarChart, useAspectMatrix, useTraitSelection) kapseln Interaktionen sauber.',
    unitUiTitle: 'Spezialisierte UI-Komponenten',
    unitUiDesc: 'Atomare Komponenten mit klarer Verantwortung: RadarSvgCanvas, RadarLegend, RadarTooltip etc.',
    modalFooterNote: 'Entkoppelte Architektur • Vorhersehbare Wartung und feingranulare Testbarkeit',
    modalBtnClose: 'Ansicht schliessen',

    footerSub: 'Transkulturelle Persönlichkeitsanalyse der Schweizer Eidgenossenschaft',
    footerMeta: '0–100 (50 = Weltmedian) • Modulares Design (Brief → Sketch → Studio → Modularisierung)'
  },

  'pt-BR': {
    brandTitle: 'A Psique Helvética',
    brandBadge: 'SHP • BFAS',
    brandSubtitle: 'Psicometria Transcultural e Aspectos Big Five da Suíça',
    btnArchitecture: 'Arquitetura Modular',
    btn5Factors: '5 Fatores',
    btn10Aspects: '10 Aspectos',
    btnGlobalBenchmark: 'Mediana Global (50)',
    btnGlobalBenchmarkTooltip: 'Exibir ou ocultar linha de referência da mediana mundial (50)',
    languageSelectLabel: 'Idioma',

    badgeTranscultural: 'Psicologia Transcultural & Dimorfismo Psicométrico',
    btnPipelineTrigger: 'Brief → Sketch → Studio → Modularização',
    mainTitle: 'A Personalidade Média da Suíça em 3 Gráficos Radar',
    mainSubtitle: 'Baseado em pesquisas transculturais de David P. Schmitt, Robert McCrae, no painel Swiss Household Panel (SHP/FORS) e na taxonomia dos 10 aspectos do BFAS (DeYoung et al.). Valores normalizados em escala 0–100 (onde 50 é a mediana mundial).',
    metricConscientiousness: 'Consciência Nacional',
    metricConscientiousnessSub: 'Líder global em ordem e pontualidade',
    metricEmotionalStability: 'Estabilidade Emocional',
    metricEmotionalStabilitySub: 'Baixa ansiedade e alta serenidade (N: 40.5)',
    metricOpenness: 'Inovação & Abertura',
    metricOpennessSub: '69.5 / 100 — Alta erudição e apreço estético',
    metricSexDiff: 'Maior Diferença Sexual',
    metricSexDiffSub: 'Feminino: 76 vs Masc: 52',

    studioTitle: 'Spider Charts: Masculino, Feminino e Comparativo',
    studioSubtitle5: 'Exibindo os 5 fatores fundamentais do Big Five (0 a 100)',
    studioSubtitle10: 'Exibindo os 10 aspectos detalhados de DeYoung, Weisberg & Hirsh (BFAS)',
    studioModeLabel: 'Modo',
    chartMaleTitle: 'Perfil Masculino (CH)',
    chartMaleSubtitle: 'Escores médios nacionais do sexo masculino',
    chartFemaleTitle: 'Perfil Feminino (CH)',
    chartFemaleSubtitle: 'Escores médios nacionais do sexo feminino',
    chartCompTitle: 'Comparativo (Ambos)',
    chartCompSubtitle: 'Sobreposição direta Feminino vs Masculino',
    legendFemale: 'Feminino (F)',
    legendMale: 'Masculino (M)',
    legendDelta: 'Diferença (Δ)',
    legendBenchmark: 'Mediana Global (50)',
    btnExportSvg: 'Exportar SVG',
    btnResetZoom: 'Resetar Zoom',
    tooltipScore: 'Escore',
    tooltipDiff: 'Diferença',
    tooltipDiffFemale: 'Maior no Feminino',
    tooltipDiffMale: 'Maior no Masculino',
    tooltipEqual: 'Igual',

    inspectorBadge: 'Análise Psicométrica Traço a Traço',
    inspectorTitle: 'Detalhamento dos Fatores e Aspectos BFAS',
    inspectorSubtitle: 'Clique em qualquer card para expandir a justificativa dos aspectos comportamentais e culturais.',
    btnExpandAspects: 'Expandir Aspectos',
    btnCollapseAspects: 'Recolher Aspectos',
    summaryCardBadge: 'Resumo Geral',
    summaryCardTitle: 'Padrão Psicológico Helvético',
    summaryCardDesc: 'A Suíça exibe uma combinação rara de altíssima Consciência (ordem e diligência), alta Abertura (intelecto e estética) e baixo Neuroticismo, configurando um ambiente de extraordinária produtividade, estabilidade social e moderação cívica.',

    matrixTitle: 'Matriz Comparativa dos 10 Aspectos BFAS',
    matrixSubtitle: 'Diferenciação precisa entre sexos com escores normalizados e desvios em relação à mediana global (50).',
    matrixItemsCount: 'itens',
    searchPlaceholder: 'Filtrar aspecto...',
    filterAll: 'Todos (10)',
    tableColAspect: 'Aspecto & Traço',
    tableColFemale: 'Feminino (0-100)',
    tableColMale: 'Masculino (0-100)',
    tableColDelta: 'Diferença (Δ F - M)',
    tableColContext: 'Interpretação e Contexto',
    tableNoResults: 'Nenhum aspecto encontrado com o filtro selecionado.',
    tableEqualBadge: '0 (Igual)',

    foundationsBadge: 'Contexto Psicológico & Sociológico',
    foundationsTitle: 'Fundamentos Culturais da Personalidade Helvética',
    foundationsSubtitle: 'Os escores psicométricos do perfil suíço refletem uma síntese histórica entre instituições estáveis, democracia direta de consenso, multilinguismo alpino e uma profunda ética de precisão e civilidade.',
    referencesBadge: 'Base Científica & Amostragem Transcultural',
    referencesTitle: 'Fontes Acadêmicas e Metodologia de Medição',
    referencesSubtitle: 'Esta análise psicométrica integra pesquisas do Modelo dos Cinco Grandes Fatores (Big Five / BFAS), normalizados em escala percentílica (0 a 100 com mediana 50).',

    modalBadge: 'Arquitetura de Software & Design Modular',
    modalTitle: 'Separação de Responsabilidades (SoC) & Fluxo Arquitetural',
    modalSubtitle: 'Mapeamento conceitual do ciclo Brief → Sketch → Studio → Modularização.',
    modalWorkflowTitle: 'Pipeline de Engenharia & Design',
    phase1Title: 'Requisitos & Escopo',
    phase1Desc: 'Definição da taxonomia Big Five, 10 aspectos BFAS e escores transculturais suíços.',
    phase1Status: 'Domínio Definido',
    phase2Title: 'Modelos & Geometria',
    phase2Desc: 'Rascunho matemático dos eixos polares, polígonos radiais e contratos de tipos.',
    phase2Status: 'Contratos & Tipos',
    phase3Title: 'Render Visual & UI',
    phase3Desc: 'Canvas interativo, renderização SVG dos 3 spider charts e tabelas comparativas.',
    phase3Status: 'Interface Ativa',
    phase4Title: 'Desacoplamento SoC',
    phase4Desc: 'Quebra em unidades coesas e independentes: tipos, geometria, cálculo, hooks e UI.',
    phase4Status: 'Totalmente Modular',
    unitsTitle: 'Unidades Coesas e Independentes do Sistema',
    unitDomainTitle: 'Módulo de Domínio & Tipos',
    unitDomainDesc: 'Define contratos imutáveis: BigFiveTrait, AspectScore e RadarDataPoint.',
    unitMathTitle: 'Motor de Geometria & Cálculo',
    unitMathDesc: 'Funções puras isoladas para trigonometria polar, caminhos poligonais SVG e cálculo de desvios Δ F - M.',
    unitStateTitle: 'Camada de Estado & Custom Hooks',
    unitStateDesc: 'Hooks dedicados (useRadarChart, useAspectMatrix, useTraitSelection) que encapsulam interação sem poluir componentes.',
    unitUiTitle: 'Componentes Especializados de UI',
    unitUiDesc: 'Componentes atômicos com responsabilidade única: RadarSvgCanvas, RadarLegend, RadarTooltip e MatrixTableHeader.',
    modalFooterNote: 'Arquitetura desacoplada • Manutenção previsível e testabilidade granular',
    modalBtnClose: 'Concluir Visualização',

    footerSub: 'Análise psicométrica transcultural da Confederação Helvética',
    footerMeta: '0–100 (50 = Mediana Global) • Design Modular (Brief → Sketch → Studio → Modularização)'
  },

  'en': {
    brandTitle: 'The Swiss Psyche',
    brandBadge: 'SHP • BFAS',
    brandSubtitle: 'Cross-Cultural Psychometrics & Big Five Aspects of Switzerland',
    btnArchitecture: 'Modular Architecture',
    btn5Factors: '5 Factors',
    btn10Aspects: '10 Aspects',
    btnGlobalBenchmark: 'World Median (50)',
    btnGlobalBenchmarkTooltip: 'Toggle global reference baseline median (50)',
    languageSelectLabel: 'Language',

    badgeTranscultural: 'Cross-Cultural Psychology & Psychometric Dimorphism',
    btnPipelineTrigger: 'Brief → Sketch → Studio → Modularization',
    mainTitle: 'The Average Swiss Personality in 3 Spider Charts',
    mainSubtitle: 'Based on cross-cultural research by David P. Schmitt, Robert McCrae, the Swiss Household Panel (SHP/FORS), and the 10-aspect BFAS taxonomy (DeYoung et al.). Normalized on a 0–100 scale (where 50 is the global median).',
    metricConscientiousness: 'National Conscientiousness',
    metricConscientiousnessSub: 'Global leader in punctuality & structural neatness',
    metricEmotionalStability: 'Emotional Stability',
    metricEmotionalStabilitySub: 'High composure & minimal anxiety (N: 40.5)',
    metricOpenness: 'Innovation & Openness',
    metricOpennessSub: '69.5 / 100 — Academic excellence & alpine aesthetics',
    metricSexDiff: 'Largest Sex Difference',
    metricSexDiffSub: 'Female: 76 vs. Male: 52',

    studioTitle: 'Spider Charts: Male, Female & Comparative Overlay',
    studioSubtitle5: 'Displaying the 5 core Big Five dimensions (0 to 100)',
    studioSubtitle10: 'Displaying the 10 detailed BFAS neurobiological aspects (DeYoung et al.)',
    studioModeLabel: 'Mode',
    chartMaleTitle: 'Male Profile (CH)',
    chartMaleSubtitle: 'National mean scores for Swiss males',
    chartFemaleTitle: 'Female Profile (CH)',
    chartFemaleSubtitle: 'National mean scores for Swiss females',
    chartCompTitle: 'Comparative Overlay (Both)',
    chartCompSubtitle: 'Direct simultaneous overlay Female vs. Male',
    legendFemale: 'Female (F)',
    legendMale: 'Male (M)',
    legendDelta: 'Difference (Δ)',
    legendBenchmark: 'World Median (50)',
    btnExportSvg: 'Export SVG',
    btnResetZoom: 'Reset Zoom',
    tooltipScore: 'Score',
    tooltipDiff: 'Difference',
    tooltipDiffFemale: 'Higher in Females',
    tooltipDiffMale: 'Higher in Males',
    tooltipEqual: 'Equal',

    inspectorBadge: 'Trait-by-Trait Psychometric Analysis',
    inspectorTitle: 'Big Five Domains & 10 BFAS Aspects',
    inspectorSubtitle: 'Click any card to expand behavioral and cultural explanations.',
    btnExpandAspects: 'Expand Aspects',
    btnCollapseAspects: 'Collapse Aspects',
    summaryCardBadge: 'General Summary',
    summaryCardTitle: 'Helvetic Psychological Archetype',
    summaryCardDesc: 'Switzerland demonstrates an uncommon pairing of ultra-high Conscientiousness, high Openness, and low Neuroticism—driving extreme productivity, civic order, and social cohesion.',

    matrixTitle: 'Comparative Matrix of 10 BFAS Aspects',
    matrixSubtitle: 'Precise sex differentiation with normalized scores and deviations from the world median (50).',
    matrixItemsCount: 'items',
    searchPlaceholder: 'Filter aspect...',
    filterAll: 'All (10)',
    tableColAspect: 'Aspect & Domain',
    tableColFemale: 'Female (0-100)',
    tableColMale: 'Male (0-100)',
    tableColDelta: 'Difference (Δ F - M)',
    tableColContext: 'Interpretation & Cultural Context',
    tableNoResults: 'No aspect matched the selected filter.',
    tableEqualBadge: '0 (Equal)',

    foundationsBadge: 'Psychological & Sociological Foundations',
    foundationsTitle: 'Cultural Pillars of Swiss Personality',
    foundationsSubtitle: 'Swiss psychometric scores reflect historical consensus institutions, direct democracy, alpine multilingualism, and a deep ethic of craftsmanship and civility.',
    referencesBadge: 'Scientific Basis & Cross-Cultural Sampling',
    referencesTitle: 'Academic Citations & Measurement Methodology',
    referencesSubtitle: 'This psychometric model compiles research from the Five-Factor Model (Big Five / BFAS), normalized on a percentile scale from 0 to 100 with median 50.',

    modalBadge: 'Software Architecture & Modular Design',
    modalTitle: 'Separation of Concerns (SoC) & Architectural Workflow',
    modalSubtitle: 'Conceptual mapping of the Brief → Sketch → Studio → Modularization cycle.',
    modalWorkflowTitle: 'Engineering & Design Pipeline',
    phase1Title: 'Requirements & Domain',
    phase1Desc: 'Definition of Big Five taxonomy, 10 BFAS aspects, and Swiss cross-cultural data.',
    phase1Status: 'Domain Formalized',
    phase2Title: 'Models & Polar Geometry',
    phase2Desc: 'Mathematical design of polar axes, radial polygons, and type contracts.',
    phase2Status: 'Contracts & Types',
    phase3Title: 'Visual Studio & UI',
    phase3Desc: 'Interactive canvas, SVG rendering of 3 spider charts, and dynamic comparative tables.',
    phase3Status: 'Active Interface',
    phase4Title: 'SoC Decoupling',
    phase4Desc: 'Decomposition into autonomous units: types, geometry math, state hooks, and UI atoms.',
    phase4Status: 'Fully Modular',
    unitsTitle: 'Cohesive and Independent System Units',
    unitDomainTitle: 'Domain & Types Module',
    unitDomainDesc: 'Defines immutable contracts: BigFiveTrait, AspectScore, and RadarDataPoint.',
    unitMathTitle: 'Geometry & Calculation Engine',
    unitMathDesc: 'Isolated pure functions for polar trigonometry, SVG paths, and Δ F - M deviation metrics.',
    unitStateTitle: 'State Layer & Custom Hooks',
    unitStateDesc: 'Dedicated hooks (useRadarChart, useAspectMatrix, useTraitSelection) encapsulating interaction logic.',
    unitUiTitle: 'Specialized UI Components',
    unitUiDesc: 'Single-responsibility atomic components: RadarSvgCanvas, RadarLegend, RadarTooltip, etc.',
    modalFooterNote: 'Decoupled architecture • Predictable maintenance and granular testability',
    modalBtnClose: 'Close Overview',

    footerSub: 'Cross-cultural psychometric analysis of the Swiss Confederation',
    footerMeta: '0–100 (50 = World Median) • Modular Design (Brief → Sketch → Studio → Modularization)'
  }
};
