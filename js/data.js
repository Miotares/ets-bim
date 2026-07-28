/* ============================================================================
   data.js — Einzige Datenquelle der Seite (Mock-Daten, klar fiktiv).
   Zum Anpassen: einfach Werte hier ändern; app.js rendert daraus die Seite.
   ========================================================================== */

window.SITE = {
  /* Plankopf-Metadaten (Footer / Header-Signet) */
  meta: {
    sheet: 'A-00',
    rev: 'C',
    date: '2026-06',
    scale: '1:100',
    project: 'PORTFOLIO / BIM-MANAGEMENT',
  },

  /* Sektionen — Reihenfolge, Blatt-Codes (Header-Nav) und Achsbuchstaben
     (Scroll-Spy in der linken Margin-Leiste). */
  sections: [
    { id: 'hero',         axis: 'A', code: 'A-01', nav: 'Intro' },
    { id: 'about',        axis: 'B', code: 'A-02', nav: 'Über' },
    { id: 'skills',       axis: 'C', code: 'B-01', nav: 'Skills' },
    { id: 'projects',     axis: 'D', code: 'C-01', nav: 'Projekte' },
    { id: 'publications', axis: 'E', code: 'D-01', nav: 'Publikationen' },
    { id: 'contact',      axis: 'F', code: 'E-01', nav: 'Kontakt' },
  ],

  persona: {
    name: 'Elias ter Schmitten',
    title: 'BIM-Manager / BIM-Gesamtkoordinator (AEC)',
    tagline: 'BIM-Strukturen, die Bauprojekte wirklich tragen — von den AIA bis in die Bauausführung.',
    location: 'Hünxe, Deutschland',
    email: 'mail@elias-ter-schmitten.de',          // Platzhalter — bitte ersetzen
    phone: '+49 151 2208 7463',                     // Platzhalter — bitte ersetzen
    availability: 'Ab Q4 2026 für neue Projekte buchbar — Freelance oder Festanstellung, hybrid (Schwerpunkt DACH).',
    bioLong: [
      'Ich bin BIM-Manager und BIM-Gesamtkoordinator mit rund 5 Jahren Praxis im Hoch- und Bildungsbau. Ich sorge dafür, dass Architektur, Tragwerk und Gebäudetechnik modellbasiert zusammenarbeiten — von der frühen Planung bis auf die Baustelle.',
      'Mein Schwerpunkt ist die BIM-Methodik nach ISO 19650: von den Auftraggeber-Informationsanforderungen (AIA) über den BIM-Abwicklungsplan (BAP) bis zur Modellkoordination. So lassen sich Konflikte lösen, bevor sie auf die Baustelle kommen — mit klaren Strukturen und sauberer Datenqualität statt Buzzwords.',
    ],
    stats: [
      { value: '5', unit: 'Jahre', label: 'Erfahrung im Bauwesen' },
      { value: '3', unit: '', label: 'begleitete Projekte' },
      { value: '1,1', unit: 'Mio m²', label: 'koordinierte BGF' },
      { value: '9', unit: 'Disziplinen', label: 'in der Koordination' },
    ],
    highlights: [
      'BIM-Management & Gesamtkoordination nach ISO 19650',
      'AIA, BAP und CDE-Setup aus einer Hand',
      'Modellkoordination & Kollisionsmanagement',
      'Schulung von Projektteams zu BIM-Standards',
    ],
    languages: [
      { name: 'Deutsch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'Verhandlungssicher (C1)' },
    ],
    socials: [
      { label: 'LinkedIn', handle: 'in/elias-ter-schmitten', href: 'https://www.linkedin.com/in/elias-ter-schmitten' },
    ],
  },

  skills: [
    {
      name: 'Standards & Methodik',
      tag: 'IfcProcess',
      description: 'Normen und Richtlinien, nach denen ich BIM-Projekte aufsetze und steuere — mein Kernbereich.',
      items: [
        { name: 'VDI 2552 (BIM)', level: 4 },
        { name: 'DIN EN ISO 19650', level: 4 },
        { name: 'DIN EN ISO 16739 (IFC)', level: 4 },
      ],
    },
    {
      name: 'Koordination & Modellprüfung',
      tag: 'IfcRelConnects',
      description: 'Kollisionsprüfung, Modellabgleich und Issue-Management über alle Gewerke.',
      items: [
        { name: 'Autodesk Navisworks', level: 3 },
        { name: 'Solibri', level: 3 },
        { name: 'BIMcollab (BCF)', level: 3 },
      ],
    },
    {
      name: 'BIM-Autorensoftware',
      tag: 'IfcApplication',
      description: 'Software zur Erstellung und Pflege der Fachmodelle.',
      items: [
        { name: 'Autodesk Revit', level: 4 },
        { name: 'Graphisoft Archicad', level: 3 },
      ],
    },
    {
      name: 'Management & Soft Skills',
      tag: 'IfcActor',
      description: 'Kommunikation und Steuerung von Menschen und Prozessen im Projektumfeld.',
      items: [
        { name: 'Stakeholder-Management', level: 4 },
        { name: 'Schulung & Wissensvermittlung', level: 4 },
        { name: 'Konfliktmoderation & Kommunikation', level: 4 },
      ],
    },
  ],

  projects: [
    {
      title: 'Neubau Verwaltungs- und Bürocampus „Rheinkontor"',
      client: 'Rheinkontor Immobilien GmbH & Co. KG (fiktiv)',
      role: 'BIM-Gesamtmanagement (Auftraggeberseite)',
      year: '2021–2023',
      location: 'Düsseldorf',
      type: 'Hochbau / Bürogebäude',
      size: 'ca. 38.500 m² BGF',
      status: 'Fertiggestellt',
      summary: 'Siebengeschossiger Bürocampus für rund 2.200 Arbeitsplätze, durchgängig als BIM-Pilot des Bauherrn umgesetzt.',
      contributions: [
        'AIA und Modellierungsrichtlinie für den Bauherrn erstellt',
        'BIM-Abwicklungsplan (BAP) mit den Fachplanern aufgesetzt',
        'Common Data Environment (CDE) eingerichtet und betrieben',
        'Wöchentliche Koordination und Kollisionsprüfung (BCF)',
      ],
      outcomes: [
        'Über 1.400 Kollisionen vor Ausführung modellbasiert gelöst',
        'Nachträge aus Planungsfehlern um ca. 35 % reduziert',
        'As-built-Modell als Grundlage für das Facility Management übergeben',
      ],
      tools: ['Autodesk Revit', 'Navisworks', 'Solibri', 'BIM 360 (CDE)'],
      tags: ['Hochbau', 'Bürogebäude', 'ISO 19650', 'CDE', 'Kollisionsprüfung'],
    },
    {
      title: 'Wohnquartier „Lindenhöfe"',
      client: 'Wohnungsgenossenschaft Aufbau eG (fiktiv)',
      role: 'BIM-Koordinator (Planungsphase)',
      year: '2022–2024',
      location: 'Leipzig',
      type: 'Wohnungsbau / Quartier',
      size: 'ca. 31.000 m² BGF',
      status: 'In Realisierung',
      summary: 'Gemischtes Wohnquartier mit überwiegend seriell vorgefertigten Typengebäuden — BIM zur Steuerung von Varianten und Vorfertigung.',
      contributions: [
        'Typengebäude-Modelle für schnelle Variantenstudien aufgebaut',
        'Schnittstellen Architektur / Tragwerk / Vorfertigung koordiniert',
        'Modellbasierte Mengen für Kostenkennwerte je Wohneinheit',
        'BAP für die ausführenden Fertigteilwerke erstellt',
      ],
      outcomes: [
        'Planungszeit für Variantenstudien um ca. 40 % reduziert',
        'Vorfertigungsgrad der Bäder auf rund 85 % gesteigert',
        'Belastbare Kostenkennwerte je Wohneinheit bereitgestellt',
      ],
      tools: ['Autodesk Revit', 'Solibri', 'BIMcollab', 'Construction Cloud (CDE)'],
      tags: ['Wohnungsbau', 'Serielles Bauen', 'Mengenermittlung', 'BIM-Koordination', 'BAP'],
    },
  ],

  publications: [
    {
      title: 'openBIM in der Praxis: Verlustfreier Modellaustausch über IFC',
      type: 'Fachartikel',
      venue: 'Bauingenieur (VDI Fachmedien)',
      year: '2022',
      coAuthors: [],
      abstract: 'Wie sich Informationsverluste beim IFC-Austausch zwischen Architektur und Tragwerk vermeiden lassen — mit einem praxistauglichen Prüf-Workflow für mehr Datenqualität.',
      href: '#',
      tags: ['openBIM', 'IFC', 'Qualitätssicherung'],
    },
    {
      title: 'Vom Datengrab zum Datenraum: Aufbau einer Common Data Environment',
      type: 'Vortrag',
      venue: 'BIM World MUNICH',
      year: '2023',
      coAuthors: [],
      abstract: 'Praxisbericht zum Aufbau einer Common Data Environment nach ISO 19650 — mit den wichtigsten Lessons Learned zu Rollen, Rechten und Akzeptanz im Team.',
      href: '#',
      tags: ['CDE', 'ISO 19650', 'Informationsmanagement'],
    },
  ],
};
