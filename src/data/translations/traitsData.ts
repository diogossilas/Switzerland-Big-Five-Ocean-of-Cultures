import { BigFiveTrait, CulturalFoundation, MethodologicalReference, LanguageCode } from '../../types';

export const MULTILINGUAL_TRAITS: Record<LanguageCode, BigFiveTrait[]> = {
  'de-CH': [
    {
      id: 'conscientiousness',
      name: 'Gewissenhaftigkeit',
      shortName: 'Gewissenhaftigkeit',
      englishName: 'Conscientiousness',
      female: 82,
      male: 80,
      average: 81,
      globalBaseline: 50,
      delta: 2,
      summary: 'Sehr hoch — Die Schweiz belegt weltweit Spitzenplätze in Gewissenhaftigkeit.',
      culturalContext: 'Die Schweizer Kultur ist geprägt von kompromissloser Pünktlichkeit, akribischer Organisation, technischer Präzision (Uhrmacherei, Präzisionsmechanik, Finanzwesen) und einer tief verankerten protestantischen und bürgerlichen Arbeitsethik.',
      aspects: [
        {
          id: 'industriousness',
          name: 'Fleiss & Beharrlichkeit',
          female: 80,
          male: 82,
          description: 'Fähigkeit zu kontinuierlicher harter Arbeit, disziplinierte Aufgabenerfüllung und methodische Ausdauer.',
          culturalNote: 'Beide Geschlechter weisen herausragende Werte auf, mit leichtem männlichem Vorsprung bei technischer und beruflicher Aufgabenorientierung.'
        },
        {
          id: 'orderliness',
          name: 'Ordnungsliebe',
          female: 84,
          male: 78,
          description: 'Abneigung gegen Chaos, strikte Regeltreue, penible Termineinhaltung und systematische Strukturierung.',
          culturalNote: 'Landesweit aussergewöhnlich hoch: Pünktlicher öffentlicher Verkehr (SBB), makellose Sauberkeit und minutiöse Haushaltsplanung.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F59E0B',
        bgLight: '#1E1B16'
      }
    },
    {
      id: 'agreeableness',
      name: 'Verträglichkeit',
      shortName: 'Verträglichkeit',
      englishName: 'Agreeableness',
      female: 72,
      male: 58,
      average: 65,
      globalBaseline: 50,
      delta: 14,
      summary: 'Moderat bis Hoch — Fokus auf zivilen Anstand, Respekt und Konsenskultur.',
      culturalContext: 'Hohe Wertschätzung für Mässigung, Rücksichtnahme auf Mitmenschen und politische Kompromissfindung (Konkordanzdemokratie). Öffentliche Interaktionen sind von formeller Höflichkeit geprägt.',
      aspects: [
        {
          id: 'compassion',
          name: 'Mitgefühl & Empathie',
          female: 76,
          male: 52,
          description: 'Warme Zwischenmenschlichkeit, humanitäre Anteilnahme und soziales Engagement.',
          culturalNote: 'Schweizer Frauen erzielen deutlich höhere Werte, was sich in starkem Engagement im Gemeinwesen zeigt. Männer liegen nahe dem weltweiten Median.'
        },
        {
          id: 'politeness',
          name: 'Höflichkeit & Zivilität',
          female: 68,
          male: 64,
          description: 'Respekt vor gesellschaftlichen Umgangsformen, Einhaltung von Ruhezeiten und Rücksicht auf die Privatsphäre anderer.',
          culturalNote: 'Beide Geschlechter weisen hohe Werte auf, bedingt durch Schweizer Ruhezeiten (Ruhezeit/Nachtruhe) und diskreten Umgangston.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#10B981',
        bgLight: '#06281E'
      }
    },
    {
      id: 'openness',
      name: 'Offenheit für Erfahrungen',
      shortName: 'Offenheit',
      englishName: 'Openness to Experience',
      female: 70,
      male: 69,
      average: 69.5,
      globalBaseline: 50,
      delta: 1,
      summary: 'Hoch — Führend in Innovation, Mehrsprachigkeit und alpiner Ästhetik.',
      culturalContext: 'Das Land führt den Global Innovation Index an, ist viersprachig (Deutsch, Französisch, Italienisch, Rätoromanisch), besitzt exzellente Hochschulen (ETH Zürich, EPFL) und schätzt funktionales Schweizer Design.',
      aspects: [
        {
          id: 'intellect',
          name: 'Intellekt & Neugier',
          female: 66,
          male: 73,
          description: 'Wissenschaftliche Neugier, logisch-analytisches Denken und Interesse an komplexen abstrakten Systemen.',
          culturalNote: 'Schweizer Männer zeigen eine ausgeprägte Affinität zu Ingenieurwissenschaften, Naturwissenschaften, Technologie und Ökonomie.'
        },
        {
          id: 'aesthetics',
          name: 'Ästhetik & Kunstsinn',
          female: 74,
          male: 65,
          description: 'Künstlerische Sensibilität, architektonisches Gespür und harmonische Verbundenheit mit der Bergwelt.',
          culturalNote: 'Frauen punkten stark im Bereich bildende Künste, klares minimalistisches Design und Wertschätzung der alpinen Naturlandschaft.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#8B5CF6',
        bgLight: '#1E1528'
      }
    },
    {
      id: 'extraversion',
      name: 'Extraversion',
      shortName: 'Extraversion',
      englishName: 'Extraversion',
      female: 48,
      male: 46,
      average: 47,
      globalBaseline: 50,
      delta: 2,
      summary: 'Moderat-Niedrig — Zurückhaltend, diskret und bedacht auf Privatsphäre.',
      culturalContext: 'In der Schweizer Gesellschaft zählen Diskretion, persönliche Zurückhaltung und Besonnenheit im öffentlichen Raum. Lautes oder theatralisches Auftreten wird vermieden.',
      aspects: [
        {
          id: 'enthusiasm',
          name: 'Enthusiasmus & Geselligkeit',
          female: 54,
          male: 40,
          description: 'Ausdruck positiver Emotionen, offene Herzlichkeit und Lebhaftigkeit in sozialen Gruppen.',
          culturalNote: 'Frauen zeigen mehr relationale Wärme im engen Kreis; Männer pflegen oft eine stoisch-nüchterne und bedächtige Haltung.'
        },
        {
          id: 'assertiveness',
          name: 'Durchsetzungsstärke',
          female: 42,
          male: 52,
          description: 'Wettbewerbsorientierte Führungsbereitschaft, Entscheidungsfreude und soziale Bestimmtheit.',
          culturalNote: 'Bei Männern zeigt sich dies in sachlicher Führung; bei Frauen erfolgt Einflussnahme bevorzugt kooperativ und konsensorientiert.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F97316',
        bgLight: '#26150B'
      }
    },
    {
      id: 'neuroticism',
      name: 'Neurotizismus',
      shortName: 'Neurotizismus',
      englishName: 'Neuroticism (Emotionale Labilität)',
      female: 46,
      male: 35,
      average: 40.5,
      globalBaseline: 50,
      delta: 11,
      summary: 'Niedrig — Ausgeprägte emotionale Stabilität und existenzielle Sicherheit.',
      culturalContext: 'Dank hoher wirtschaftlicher Sicherheit, solider Institutionen, hervorragendem Gesundheitssystem und hoher Lebensqualität sind chronischer Stress und emotionale Unruhe gering ausgeprägt.',
      aspects: [
        {
          id: 'withdrawal',
          name: 'Rückzug & Ängstlichkeit',
          female: 48,
          male: 36,
          description: 'Anfälligkeit für antizipatorische Sorgen, Vorsicht vor Ungewissheit und Abwehrtendenzen.',
          culturalNote: 'Beide Geschlechter liegen unter dem Weltmedian (50); Frauen berichten von etwas höherer Sensibilität für Risikovorsorge.'
        },
        {
          id: 'volatility',
          name: 'Emotionale Volatilität',
          female: 44,
          male: 34,
          description: 'Neigung zu plötzlicher Reizbarkeit, Stimmungsschwankungen und impulsiven Reaktionen.',
          culturalNote: 'Schweizer Männer weisen mit 34 Punkten einen bemerkenswert niedrigen Wert auf – Ausdruck hoher Selbstbeherrschung und Gelassenheit.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#06B6D4',
        bgLight: '#08232C'
      }
    }
  ],
  'pt-BR': [
    {
      id: 'conscientiousness',
      name: 'Consciência',
      shortName: 'Consciência',
      englishName: 'Conscientiousness',
      female: 82,
      male: 80,
      average: 81,
      globalBaseline: 50,
      delta: 2,
      summary: 'Muito Alta — A Suíça lidera recorrentemente rankings mundiais de Consciência.',
      culturalContext: 'A cultura helvética é marcada por pontualidade rigorosa, organização meticulosa, precisão técnica (relojoaria, engenharia de alta precisão, finanças) e forte ética de trabalho protestante e cívica.',
      aspects: [
        {
          id: 'industriousness',
          name: 'Diligência',
          female: 80,
          male: 82,
          description: 'Capacidade de trabalho sustentado, disciplina para conclusão de tarefas e persistência técnica.',
          culturalNote: 'Ambos os sexos apresentam notas excepcionais, com leve prevalência masculina no foco estrito de carreira e tarefa técnica.'
        },
        {
          id: 'orderliness',
          name: 'Organização',
          female: 84,
          male: 78,
          description: 'Aversão ao caos, cumprimento sistemático de regras, horários e arrumação sistemática.',
          culturalNote: 'Altíssima em toda a nação. Cumprimento rígido de prazos, limpeza urbana impecável e planejamento orçamentário meticuloso.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F59E0B',
        bgLight: '#1E1B16'
      }
    },
    {
      id: 'agreeableness',
      name: 'Agradabilidade',
      shortName: 'Agradabilidade',
      englishName: 'Agreeableness',
      female: 72,
      male: 58,
      average: 65,
      globalBaseline: 50,
      delta: 14,
      summary: 'Moderada a Alta — Foco em Cortesia Cívica e Consenso.',
      culturalContext: 'A sociedade valoriza a moderação, o respeito ao espaço alheio e o consenso político (democracia semidireta e cultura do compromisso). As interações públicas primam pela cortesia formal e respeito mútuo.',
      aspects: [
        {
          id: 'compassion',
          name: 'Compaixão',
          female: 76,
          male: 52,
          description: 'Empatia calorosa, preocupação humanitária e suporte comunitário.',
          culturalNote: 'Mulheres suíças pontuam consideravelmente mais alto, refletindo maior engajamento em causas humanitárias e comunitárias. Nos homens, situa-se próximo à média global, pautado por pragmatismo.'
        },
        {
          id: 'politeness',
          name: 'Cortesia',
          female: 68,
          male: 64,
          description: 'Respeito a normas de etiqueta, respeito à tranquilidade alheia e deferência civil.',
          culturalNote: 'Ambos os sexos mantêm níveis elevados devido às rígidas normas cívicas suíças de convivência pacífica, horários de silêncio residencial (Ruhezeit) e respeito pelo protocolo social.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#10B981',
        bgLight: '#06281E'
      }
    },
    {
      id: 'openness',
      name: 'Abertura à Experiência',
      shortName: 'Abertura',
      englishName: 'Openness to Experience',
      female: 70,
      male: 69,
      average: 69.5,
      globalBaseline: 50,
      delta: 1,
      summary: 'Alta — Vanguarda em Inovação, Multilinguismo e Apreço Estético Alpino.',
      culturalContext: 'O país lidera o Global Innovation Index, é naturalmente poliglota (4 línguas nacionais: alemão, francês, italiano e romanche), possui alto nível educacional universitário (ETH Zurich, EPFL) e profundo apreço estético pelas artes e design funcional.',
      aspects: [
        {
          id: 'intellect',
          name: 'Intelecto',
          female: 66,
          male: 73,
          description: 'Curiosidade científica, raciocínio lógico-analítico, interesse por sistemas abstratos e inovação técnica.',
          culturalNote: 'Homens suíços mostram inclinação expressiva para aspectos técnicos, científicos, analíticos e de engenharia/economia.'
        },
        {
          id: 'aesthetics',
          name: 'Estética',
          female: 74,
          male: 65,
          description: 'Sensibilidade artística, apreciação arquitetônica e conexão harmoniosa com a natureza.',
          culturalNote: 'Mulheres pontuam fortemente no apreço às artes, arquitetura, design funcional limpo e integração harmoniosa com a natureza alpina.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#8B5CF6',
        bgLight: '#1E1528'
      }
    },
    {
      id: 'extraversion',
      name: 'Extroversão',
      shortName: 'Extroversão',
      englishName: 'Extraversion',
      female: 48,
      male: 46,
      average: 47,
      globalBaseline: 50,
      delta: 2,
      summary: 'Moderada-Baixa — Perfil Reservado, Discreto e Focado na Privacidade.',
      culturalContext: 'Os suíços tendem a prezar pela discrição, privacidade individual e moderação emocional em público. Não há forte valorização da extroversão ruidosa ou teatral; prefere-se a sobriedade.',
      aspects: [
        {
          id: 'enthusiasm',
          name: 'Entusiasmo',
          female: 54,
          male: 40,
          description: 'Expressão de afeto positivo, sociabilidade calorosa e expressividade em público.',
          culturalNote: 'Mulheres demonstram maior calor interpessoal e afeto positivo em círculos sociais próximos, enquanto os homens adotam postura contida e estoica.'
        },
        {
          id: 'assertiveness',
          name: 'Assertividade',
          female: 42,
          male: 52,
          description: 'Iniciativa competitiva, liderança direta e firmeza de comando social.',
          culturalNote: 'Nos homens, reflete-se na tomada de decisão pragmática e liderança técnica; nas mulheres, expressa-se de forma mais diplomática e orientada ao consenso.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F97316',
        bgLight: '#26150B'
      }
    },
    {
      id: 'neuroticism',
      name: 'Neuroticismo',
      shortName: 'Neuroticismo',
      englishName: 'Neuroticism (Instabilidade Emocional)',
      female: 46,
      male: 35,
      average: 40.5,
      globalBaseline: 50,
      delta: 11,
      summary: 'Baixo — Altíssima Estabilidade Emocional e Segurança Existencial.',
      culturalContext: 'Graças aos altíssimos índices de segurança econômica, solidez institucional, infraestrutura de ponta, saúde de classe mundial e qualidade de vida (Subjective Well-Being), a população apresenta baixos níveis de estresse e volatilidade emocional crônica.',
      aspects: [
        {
          id: 'withdrawal',
          name: 'Retraimento',
          female: 48,
          male: 36,
          description: 'Vulnerabilidade à ansiedade antecipatória, preocupação com incertezas e timidez defensiva.',
          culturalNote: 'Em ambos os sexos está abaixo da média mundial (50), mas mulheres reportam níveis ligeiramente maiores de sensibilidade à preocupação.'
        },
        {
          id: 'volatility',
          name: 'Volatilidade Emocional',
          female: 44,
          male: 34,
          description: 'Tendência à irritabilidade súbita, flutuações de humor e impulsividade emocional.',
          culturalNote: 'Homens suíços atingem índice notavelmente baixo (34), refletindo autocontrole rigoroso e estabilidade comportamental pública.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#06B6D4',
        bgLight: '#08232C'
      }
    }
  ],
  'en': [
    {
      id: 'conscientiousness',
      name: 'Conscientiousness',
      shortName: 'Conscientiousness',
      englishName: 'Conscientiousness',
      female: 82,
      male: 80,
      average: 81,
      globalBaseline: 50,
      delta: 2,
      summary: 'Very High — Switzerland consistently ranks among global leaders in Conscientiousness.',
      culturalContext: 'Swiss culture is defined by rigorous punctuality, meticulous organization, engineering precision (watchmaking, high-tech manufacturing, banking), and a strong Protestant and civic work ethic.',
      aspects: [
        {
          id: 'industriousness',
          name: 'Industriousness',
          female: 80,
          male: 82,
          description: 'Capacity for sustained work, goal-directed discipline, and technical persistence.',
          culturalNote: 'Both genders score exceptionally high, with a slight male edge in task and career dedication.'
        },
        {
          id: 'orderliness',
          name: 'Orderliness',
          female: 84,
          male: 78,
          description: 'Aversion to chaos, systematic adherence to rules, schedules, and structural neatness.',
          culturalNote: 'Extremely high nationwide: strict train punctuality (SBB), spotless public cleanliness, and careful budgeting.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F59E0B',
        bgLight: '#1E1B16'
      }
    },
    {
      id: 'agreeableness',
      name: 'Agreeableness',
      shortName: 'Agreeableness',
      englishName: 'Agreeableness',
      female: 72,
      male: 58,
      average: 65,
      globalBaseline: 50,
      delta: 14,
      summary: 'Moderate to High — Centered on Civic Politeness and Compromise.',
      culturalContext: 'Swiss society places high value on restraint, respect for personal boundaries, and consensus democracy (Konkordanz). Public interactions favor formal civility and mutual deference.',
      aspects: [
        {
          id: 'compassion',
          name: 'Compassion',
          female: 76,
          male: 52,
          description: 'Warm empathy, humanitarian concern, and community caregiving.',
          culturalNote: 'Swiss women score significantly higher, reflecting community and humanitarian engagement. Men hover near the world median.'
        },
        {
          id: 'politeness',
          name: 'Politeness',
          female: 68,
          male: 64,
          description: 'Respect for manners, deference to neighbors peace, and adherence to social protocol.',
          culturalNote: 'Both genders score high due to established Swiss residential quiet hours (Ruhezeit) and civic norms.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#10B981',
        bgLight: '#06281E'
      }
    },
    {
      id: 'openness',
      name: 'Openness to Experience',
      shortName: 'Openness',
      englishName: 'Openness to Experience',
      female: 70,
      male: 69,
      average: 69.5,
      globalBaseline: 50,
      delta: 1,
      summary: 'High — Vanguard in Global Innovation, Multilingualism, and Alpine Aesthetics.',
      culturalContext: 'Switzerland leads the Global Innovation Index, boasts 4 national languages, hosts top research institutions (ETH Zurich, EPFL), and cherishes functional minimalist design.',
      aspects: [
        {
          id: 'intellect',
          name: 'Intellect',
          female: 66,
          male: 73,
          description: 'Scientific curiosity, analytical reasoning, and interest in complex abstract concepts.',
          culturalNote: 'Swiss men show a distinct orientation toward technical, engineering, and macroeconomic problem-solving.'
        },
        {
          id: 'aesthetics',
          name: 'Aesthetics',
          female: 74,
          male: 65,
          description: 'Artistic sensitivity, architectural refinement, and harmonious connection to alpine nature.',
          culturalNote: 'Women score higher in appreciation of fine arts, graphic typography, and nature integration.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#8B5CF6',
        bgLight: '#1E1528'
      }
    },
    {
      id: 'extraversion',
      name: 'Extraversion',
      shortName: 'Extraversion',
      englishName: 'Extraversion',
      female: 48,
      male: 46,
      average: 47,
      globalBaseline: 50,
      delta: 2,
      summary: 'Moderate-Low — Reserved, Discreet, and Dedicated to Personal Privacy.',
      culturalContext: 'Swiss culture values modesty, discretion, and emotional restraint in public life over loud or theatrical self-promotion.',
      aspects: [
        {
          id: 'enthusiasm',
          name: 'Enthusiasm',
          female: 54,
          male: 40,
          description: 'Positive emotionality, social warmth, and expressiveness in close groups.',
          culturalNote: 'Women express greater warmth within close circles, while men tend toward a measured, stoic demeanor.'
        },
        {
          id: 'assertiveness',
          name: 'Assertiveness',
          female: 42,
          male: 52,
          description: 'Competitive drive, direct leadership, and confident social decisiveness.',
          culturalNote: 'In men, this manifests as technical authority and leadership; in women, it leans toward collaborative facilitation.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#F97316',
        bgLight: '#26150B'
      }
    },
    {
      id: 'neuroticism',
      name: 'Neuroticism',
      shortName: 'Neuroticism',
      englishName: 'Neuroticism (Emotional Instability)',
      female: 46,
      male: 35,
      average: 40.5,
      globalBaseline: 50,
      delta: 11,
      summary: 'Low — Remarkable Emotional Stability and Existential Security.',
      culturalContext: 'Supported by exceptional financial stability, top-tier healthcare, reliable infrastructure, and high subjective well-being, baseline anxiety and volatility remain low.',
      aspects: [
        {
          id: 'withdrawal',
          name: 'Withdrawal',
          female: 48,
          male: 36,
          description: 'Susceptibility to anticipatory worry, defensive caution, and uncertainty anxiety.',
          culturalNote: 'Both genders are well below the global median (50); women report slightly higher preparedness sensitivity.'
        },
        {
          id: 'volatility',
          name: 'Volatility',
          female: 44,
          male: 34,
          description: 'Proneness to sudden irritability, mood swings, and emotional impulsivity.',
          culturalNote: 'Swiss men register a remarkably low 34 points, mirroring high public emotional self-regulation.'
        }
      ],
      color: {
        female: '#F43F5E',
        male: '#38BDF8',
        accent: '#06B6D4',
        bgLight: '#08232C'
      }
    }
  ]
};

export const MULTILINGUAL_FOUNDATIONS: Record<LanguageCode, CulturalFoundation[]> = {
  'de-CH': [
    {
      id: 'conscientiousness-fund',
      title: '1. Rigorose Gewissenhaftigkeit (Sehr Hoch)',
      trait: 'Gewissenhaftigkeit (80 M / 82 F)',
      scoreSummary: 'Gewissenhaftigkeit: 81 (Global: 50)',
      description: 'Die Schweiz nimmt weltweit Spitzenplätze in Gewissenhaftigkeit ein. Es ist der zentrale Pfeiler der helvetischen Gesellschaft.',
      bulletPoints: [
        'Strikte Pünktlichkeit: Verspätungen im Bahnverkehr (SBB CFF FFS) und bei Terminen gelten als schwerwiegender Fauxpas.',
        'Renommierte Präzision: Schweizer Uhrenindustrie, Medizintechnik, Pharmabranche und diskretes Bankwesen.',
        'Bürgerliche und protestantische Arbeitsethik mit kompromisslosen Qualitätsstandards.'
      ],
      iconName: 'ClockCheck'
    },
    {
      id: 'agreeableness-fund',
      title: '2. Zivile Höflichkeit & Konkordanz (Moderat bis Hoch)',
      trait: 'Verträglichkeit (58 M / 72 F)',
      scoreSummary: 'Verträglichkeit: 65 (Global: 50)',
      description: 'Das Zusammenleben gründet auf formellem Respekt, Lärmvermeidung und der ständigen Suche nach tragfähigen Kompromissen.',
      bulletPoints: [
        'Halbdirekte Demokratie: Volksabstimmungen und breit abgestützte Konsensfindung (Konkordanzdemokratie).',
        'Ruhezeit: Sorgfältige Wahrung der Nacht- und Mittagsruhe in Wohnquartieren.',
        'Klare Unterscheidung zwischen formeller Höflichkeit im Alltag und enger privater Freundschaft.'
      ],
      iconName: 'Scale'
    },
    {
      id: 'extraversion-fund',
      title: '3. Diskretion & Vorbehalt (Moderat-Niedrig)',
      trait: 'Extraversion (46 M / 48 F)',
      scoreSummary: 'Extraversion: 47 (Global: 50)',
      description: 'Kultur der persönlichen Zurückhaltung und des Respekts vor der Privatsphäre. Protziges Auftreten wird abgelehnt.',
      bulletPoints: [
        'Kultur des "Understatements": Bescheidenheit und Abneigung gegen Zurschaustellung von Wohlstand.',
        'Privatsphäre als hohes Gut: Geringe Einmischung in das Leben anderer bei sachlicher Kommunikation.',
        'Stabile Freundschaften, die mit Geduld und Bedacht wachsen.'
      ],
      iconName: 'ShieldCheck'
    },
    {
      id: 'neuroticism-fund',
      title: '4. Hohe Emotionale Stabilität (Niedriger Neurotizismus)',
      trait: 'Neurotizismus (35 M / 46 F)',
      scoreSummary: 'Neurotizismus: 40.5 (Global: 50)',
      description: 'Eine der geringsten emotionalen Labilitäten der westlichen Welt dank hoher Lebenssicherheit und Verlässlichkeit.',
      bulletPoints: [
        'Starke institutionelle Verlässlichkeit: Starker Schweizer Franken (CHF), Spitzeninfrastruktur und Sicherheit.',
        'Niedriger existentieller Stress: Geringe Kriminalitätsrate und hohes Vertrauen in Verwaltung und Justiz.',
        'Resilienz und Besonnenheit: Hochschätzung von Gelassenheit und Selbstkontrolle.'
      ],
      iconName: 'HeartPulse'
    },
    {
      id: 'openness-fund',
      title: '5. Innovationskraft & Ästhetik (Hoch)',
      trait: 'Offenheit (69 M / 70 F)',
      scoreSummary: 'Offenheit: 69.5 (Global: 50)',
      description: 'Kulturell anspruchsvolle Gesellschaft, weltweiter Innovationsführer und gelebte Vielsprachigkeit.',
      bulletPoints: [
        'Innovationsführerschaft: Spitzenforschung an ETH Zürich, EPFL und CERN.',
        'Gelebte Mehrsprachigkeit: Alltäglicher Austausch zwischen Deutsch, Französisch, Italienisch und Rätoromanisch.',
        'Alpine Ästhetik & Funktionalismus: Klares Schweizer Grafikdesign (Helvetica) und puristische Architektur.'
      ],
      iconName: 'Sparkles'
    },
    {
      id: 'gender-paradox',
      title: '6. Das Geschlechter-Paradoxon (Gender Equality Paradox)',
      trait: 'BFAS Aspektdifferenzierung',
      scoreSummary: 'Schmitt et al. / Costa et al.',
      description: 'In wohlhabenden, egalitären Ländern wie der Schweiz treten Persönlichkeitsunterschiede zwischen den Geschlechtern deutlicher hervor.',
      bulletPoints: [
        'Hohe individuelle Wahlfreiheit erlaubt die ungehinderte Entfaltung intrinsischer Neigungen.',
        'Frauen: Signifikant höhere Werte in Mitgefühl (76 vs 52), Höflichkeit (68 vs 64) und Ästhetik (74 vs 65).',
        'Männer: Höhere Werte in analytischem Intellekt (73 vs 66) und Durchsetzungsvermögen (52 vs 42).'
      ],
      iconName: 'Users'
    }
  ],
  'pt-BR': [
    {
      id: 'conscientiousness-fund',
      title: '1. Consciência Rigorosa (Muito Alta)',
      trait: 'Consciência (80 M / 82 F)',
      scoreSummary: 'Consciência: 81 (Global: 50)',
      description: 'A Suíça figura consistentemente nas posições cimeiras mundiais em Consciência. Trata-se do pilar psicológico central da sociedade helvética.',
      bulletPoints: [
        'Pontualidade estrita: Atrasos em trens (SBB CFF FFS) e reuniões são considerados quebras éticas graves.',
        'Precisão técnica de renome: Relojoaria suíça, maquinário de precisão, farmacêutica e alta finança.',
        'Ética de trabalho protestante e cívica aliada a padrões rigorosos de entrega.'
      ],
      iconName: 'ClockCheck'
    },
    {
      id: 'agreeableness-fund',
      title: '2. Cortesia Cívica e Compromisso (Moderada a Alta)',
      trait: 'Agradabilidade (58 M / 72 F)',
      scoreSummary: 'Agradabilidade: 65 (Global: 50)',
      description: 'A convivência helvética baseia-se na civilidade formal, contenção de ruídos e na busca sistemática por compromisso mútuo.',
      bulletPoints: [
        'Democracia Semidireta: Decisões públicas tomadas por plebiscitos e busca de consenso amplo (Konkordanzdemokratie).',
        'Ruhezeit (Horários de Silêncio): Rigorosa observância da tranquilidade nos edifícios residenciais.',
        'Distinção clara entre cortesia formal no espaço público e intimidade reservada a amigos próximos.'
      ],
      iconName: 'Scale'
    },
    {
      id: 'extraversion-fund',
      title: '3. Sobriedade e Discrição (Moderada-Baixa)',
      trait: 'Extroversão (46 M / 48 F)',
      scoreSummary: 'Extroversão: 47 (Global: 50)',
      description: 'Cultura da reserva pessoal e respeito irrestrito ao espaço individual. Evitam-se ostentação e ruído desnecessário.',
      bulletPoints: [
        'Prevalência do "Understatement": Modéstia e aversão ao exibicionismo de riqueza ou status.',
        'Privacidade como direito sagrado: Baixa intromissão na vida alheia e comunicação direta porém discreta.',
        'Círculos sociais sólidos porém formados com lentidão e cautela.'
      ],
      iconName: 'ShieldCheck'
    },
    {
      id: 'neuroticism-fund',
      title: '4. Alta Estabilidade Emocional (Neuroticismo Baixo)',
      trait: 'Neuroticismo (35 M / 46 F)',
      scoreSummary: 'Neuroticismo: 40.5 (Global: 50)',
      description: 'Um dos índices de instabilidade emocional mais baixos do mundo ocidental, impulsionado pela alta previsibilidade e bem-estar.',
      bulletPoints: [
        'Segurança institucional inabalável: Moeda forte (CHF), previdência, saneamento e transporte impecáveis.',
        'Baixo estresse existencial: Baixíssimos índices de criminalidade e alta confiança nas instituições públicas.',
        'Resiliência e autocontrole: Valorização da compostura e da serenidade perante conflitos.'
      ],
      iconName: 'HeartPulse'
    },
    {
      id: 'openness-fund',
      title: '5. Inovação e Sensibilidade Estética (Alta)',
      trait: 'Abertura (69 M / 70 F)',
      scoreSummary: 'Abertura: 69.5 (Global: 50)',
      description: 'Sociedade de alta sofisticação cultural, líder contínua do Global Innovation Index e dotada de multilinguismo nato.',
      bulletPoints: [
        'Liderança em Inovação: Presença de centros de pesquisa de elite (ETH Zurich, EPFL, CERN).',
        'Poliglotismo natural: Convivência cotidiana entre alemão, francês, italiano e romanche.',
        'Estética alpina & funcionalismo: Arquitetura minimalista, design suíço tipográfico e preservação da natureza.'
      ],
      iconName: 'Sparkles'
    },
    {
      id: 'gender-paradox',
      title: '6. O Paradoxo da Igualdade de Gênero',
      trait: 'Diferenciação por Aspectos BFAS',
      scoreSummary: 'Schmitt et al. / Costa et al.',
      description: 'Em países altamente desenvolvidos, prósperos e igualitários como a Suíça, as diferenças médias de personalidade entre os sexos tendem a ser mais acentuadas.',
      bulletPoints: [
        'Ambiente com liberdade de escolha individual permite que predisposições intrínsecas se manifestem plenamente.',
        'Mulheres: Escores significativamente maiores em Compaixão (76 vs 52), Cortesia (68 vs 64) e Estética (74 vs 65).',
        'Homens: Escores superiores em Intelecto analítico (73 vs 66) e Assertividade (52 vs 42).'
      ],
      iconName: 'Users'
    }
  ],
  'en': [
    {
      id: 'conscientiousness-fund',
      title: '1. Rigorous Conscientiousness (Very High)',
      trait: 'Conscientiousness (80 M / 82 F)',
      scoreSummary: 'Conscientiousness: 81 (Global: 50)',
      description: 'Switzerland consistently achieves world-leading ranks in Conscientiousness, representing the core psychological pillar of Swiss society.',
      bulletPoints: [
        'Strict punctuality: Train delays (SBB CFF FFS) and meeting tardiness are seen as severe social breaches.',
        'Renowned technical precision: Swiss watchmaking, micro-engineering, pharma, and private banking.',
        'Civic and Protestant work ethic combined with exacting delivery standards.'
      ],
      iconName: 'ClockCheck'
    },
    {
      id: 'agreeableness-fund',
      title: '2. Civic Courtesy & Concordance (Moderate to High)',
      trait: 'Agreeableness (58 M / 72 F)',
      scoreSummary: 'Agreeableness: 65 (Global: 50)',
      description: 'Swiss community living is grounded in formal civil respect, quiet preservation, and systematic compromise.',
      bulletPoints: [
        'Semi-direct democracy: Citizen referendums and broad consensus governance (Konkordanzdemokratie).',
        'Ruhezeit (Quiet Hours): Diligent respect for residential quiet and tranquility protocols.',
        'Clear distinction between polite public formality and close private friendship circles.'
      ],
      iconName: 'Scale'
    },
    {
      id: 'extraversion-fund',
      title: '3. Sobriety & Discretion (Moderate-Low)',
      trait: 'Extraversion (46 M / 48 F)',
      scoreSummary: 'Extraversion: 47 (Global: 50)',
      description: 'Culture of personal reserve and uncompromising respect for individual privacy, rejecting ostentation.',
      bulletPoints: [
        'Understatement norm: Modesty and aversion to flashy displays of wealth or prestige.',
        'Privacy as a sacred right: Low intrusion into others lives paired with straightforward yet discreet communication.',
        'Solid, long-lasting friendships formed with care and patience.'
      ],
      iconName: 'ShieldCheck'
    },
    {
      id: 'neuroticism-fund',
      title: '4. High Emotional Stability (Low Neuroticism)',
      trait: 'Neuroticism (35 M / 46 F)',
      scoreSummary: 'Neuroticism: 40.5 (Global: 50)',
      description: 'One of the lowest rates of emotional instability in the Western world, fostered by predictability and well-being.',
      bulletPoints: [
        'Steadfast institutional reliability: Strong currency (CHF), healthcare excellence, and impeccable infrastructure.',
        'Low existential stress: Extremely low crime rates and high institutional trust.',
        'Resilience & composure: High social value on calmness and emotional self-mastery.'
      ],
      iconName: 'HeartPulse'
    },
    {
      id: 'openness-fund',
      title: '5. Innovation & Aesthetic Sensibility (High)',
      trait: 'Openness (69 M / 70 F)',
      scoreSummary: 'Openness: 69.5 (Global: 50)',
      description: 'Culturally sophisticated nation, perennial leader of the Global Innovation Index, and natively multilingual.',
      bulletPoints: [
        'Innovation leadership: Groundbreaking academic research at ETH Zurich, EPFL, and CERN.',
        'Living multilingualism: Everyday coexistence of German, French, Italian, and Romansh.',
        'Alpine aesthetics & functionalism: Minimalist Swiss design (Helvetica), clean architecture, and nature conservation.'
      ],
      iconName: 'Sparkles'
    },
    {
      id: 'gender-paradox',
      title: '6. The Gender Equality Paradox',
      trait: 'BFAS Aspect Differentiation',
      scoreSummary: 'Schmitt et al. / Costa et al.',
      description: 'In highly developed, prosperous, and egalitarian nations like Switzerland, sex differences in personality traits are more pronounced.',
      bulletPoints: [
        'Free individual choice allows intrinsic biological and psychological inclinations to flourish without constraint.',
        'Women: Notably higher scores in Compassion (76 vs 52), Politeness (68 vs 64), and Aesthetics (74 vs 65).',
        'Men: Higher scores in analytical Intellect (73 vs 66) and Assertiveness (52 vs 42).'
      ],
      iconName: 'Users'
    }
  ]
};

export const MULTILINGUAL_REFERENCES: Record<LanguageCode, MethodologicalReference[]> = {
  'de-CH': [
    {
      title: 'David P. Schmitt et al. (2007, 2008)',
      desc: 'The Geographic Distribution of Big Five Personality Traits across 56 Nations / Why Can\'t a Man Be More Like a Woman? Sex Differences in Big Five Personality Traits Across 55 Cultures.'
    },
    {
      title: 'DeYoung, Weisberg & Hirsh (2007/2011)',
      desc: 'Between Facets and Domains: 10 Aspects of the Big Five (BFAS) — Unterteilung jedes Primärfaktors in zwei distinkte neurobiologische und verhaltensbezogene Aspekte.'
    },
    {
      title: 'Schweizer Haushalt-Panel (SHP / FORS)',
      desc: 'Repräsentative Längsschnittstudie der Schweizer Wohnbevölkerung am FORS-Kompetenzzentrum der Universität Lausanne.'
    },
    {
      title: 'Robert R. McCrae & Terracciano et al.',
      desc: 'Personality Profiles of Cultures: Aggregate Personality Traits in 51 Cultures und Auswertungen des California Adult Q-Set (Universität Genf).'
    },
    {
      title: 'Geert Hofstede Cultural Dimensions',
      desc: 'Kulturdimensionen der Schweiz (Individualismus, Unsicherheitsvermeidung, Langzeitorientierung) in Korrelation zu den Big Five.'
    }
  ],
  'pt-BR': [
    {
      title: 'David P. Schmitt et al. (2007, 2008)',
      desc: 'The Geographic Distribution of Big Five Personality Traits across 56 Nations / Why Can\'t a Man Be More Like a Woman? Sex Differences in Big Five Personality Traits Across 55 Cultures.'
    },
    {
      title: 'DeYoung, Weisberg & Hirsh (2007/2011)',
      desc: 'Between Facets and Domains: 10 Aspects of the Big Five (BFAS), dividindo cada fator primário em dois aspectos neurobiológicos e comportamentais distintos.'
    },
    {
      title: 'Swiss Household Panel (SHP / FORS)',
      desc: 'Painel longitudinal representativo da população suíça conduzido pelo centro de competência em ciências sociais FORS na Universidade de Lausanne.'
    },
    {
      title: 'Robert R. McCrae & Terracciano et al.',
      desc: 'Personality Profiles of Cultures: Aggregate Personality Traits in 51 Cultures e avaliações do California Adult Q-Set (Universidade de Genebra).'
    },
    {
      title: 'Geert Hofstede Cultural Dimensions',
      desc: 'Métricas de Individualismo, Evitação da Incerteza e Orientação a Longo Prazo da Suíça em correlação com os traços do Big Five.'
    }
  ],
  'en': [
    {
      title: 'David P. Schmitt et al. (2007, 2008)',
      desc: 'The Geographic Distribution of Big Five Personality Traits across 56 Nations / Why Can\'t a Man Be More Like a Woman? Sex Differences in Big Five Personality Traits Across 55 Cultures.'
    },
    {
      title: 'DeYoung, Weisberg & Hirsh (2007/2011)',
      desc: 'Between Facets and Domains: 10 Aspects of the Big Five (BFAS) — Dividing each primary domain into two distinct neurobiological and behavioral aspects.'
    },
    {
      title: 'Swiss Household Panel (SHP / FORS)',
      desc: 'Nationally representative longitudinal survey of Swiss households conducted by FORS at the University of Lausanne.'
    },
    {
      title: 'Robert R. McCrae & Terracciano et al.',
      desc: 'Personality Profiles of Cultures: Aggregate Personality Traits in 51 Cultures and California Adult Q-Set evaluations (University of Geneva).'
    },
    {
      title: 'Geert Hofstede Cultural Dimensions',
      desc: 'Swiss cultural dimensions (Individualism, Uncertainty Avoidance, Long-Term Orientation) correlated with Big Five dimensions.'
    }
  ]
};
