// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Kaveh Daneshvar',
  credential: 'Ph.D.',
  role: 'Venture Originator at Flagship Pioneering',
  location: 'Cambridge, Massachusetts',
  lede:
    'Scientist and company builder working on RNA medicine and machine-learning-guided protein engineering.',
  links: [
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/scholar?q=%22K+Daneshvar%22+RNA',
    },
    // Add LinkedIn or others here, for example:
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
  ],
};

export const about = [
  'Kaveh Daneshvar is a scientist and entrepreneur working where RNA biology, protein engineering and machine learning meet. He is a Venture Originator at Flagship Pioneering, where he shapes new companies from early scientific ideas.',
  'Before Flagship, he co-founded WayBio, led precision editing research at Arbor Biotechnologies, and was the third hire at Tome Biosciences, where he helped build the platform and data package behind its Series A and Series B.',
  'He trained in RNA biology at Harvard Medical School and Massachusetts General Hospital, where he discovered long noncoding RNAs that control stem cell fate and drive liver fibrosis. He has taught RNA biology and therapeutics at Harvard and advises on technical diligence for early-stage investments.',
];

export const experience = [
  {
    org: 'Flagship Pioneering',
    role: 'Venture Originator',
    start: 'Sep 2026',
    end: 'Present',
    summary: 'Originating new companies from early scientific hypotheses.',
    details: [],
  },
  {
    org: 'WayBio',
    role: 'Co-founder, Head of Platform',
    start: 'Sep 2024',
    end: '2026',
    summary: 'Took the company from thesis to revenue.',
    details: [
      'Led a pre-seed raise, lab buildout, team assembly and development of the platform technologies.',
      'Built a high-throughput, automation-first DNA assembly platform, combining a novel artificial restriction enzyme with a licensed assembly technology, to support clients running ML-guided protein and RNA engineering.',
    ],
  },
  {
    org: 'Arbor Biotechnologies',
    role: 'Senior Director, Head of Precision Editing',
    start: 'Jan 2024',
    end: 'Sep 2024',
    summary: 'Led a 14-person R&D organization across four teams.',
    details: [
      'Engineered a new class of compact genome editing enzymes that enabled cardiovascular and CNS partnerships.',
      'Moved protein engineering from rational design to AI-guided workflows, cutting iteration cycle time by 30%.',
      'Represented Arbor with biopharma partners and investors, and led scientific diligence on two acquisition targets.',
    ],
  },
  {
    org: 'Tome Biosciences',
    role: 'Director of Platform Innovations',
    note: 'Principal Scientist, 2021 to 2022',
    start: 'Jun 2021',
    end: 'Jan 2024',
    summary: 'Third hire. Built R&D from the ground up.',
    details: [
      'Delivered the data and IP package that secured Series A and Series B funding.',
      'Led RNA and protein design optimization using rational and machine-learning-guided approaches.',
      'Directed a five-scientist team through a 12-month evaluation of a licensed RNA/LNP gene-insertion platform, including in vivo CAR-T proof of concept, and delivered the go/no-go recommendation.',
    ],
  },
  {
    org: 'Flagship Pioneering',
    role: 'Senior Scientist, Venture Lab 59',
    start: 'Apr 2020',
    end: 'Jun 2021',
    summary: 'Worked on an RNA-targeting platform.',
    details: [
      'Built and tested prototypes of bifunctional RNA-targeting ASO and small-molecule conjugates.',
      'Built an RNA-targeting CRISPR system to identify targetable RNA domains.',
    ],
  },
  {
    org: 'Harvard Medical School and MGH',
    role: 'Instructor in Medicine',
    note: 'Postdoctoral Research Fellow before that',
    start: 'Oct 2012',
    end: 'Apr 2020',
    summary: 'Discovered RNAs that govern development and disease.',
    details: [
      'Discovered the lncRNA TILAM as an epigenetic driver of hepatic fibrosis and built the data package positioning it as a therapeutic target.',
      'Built the target validation toolkit: a TILAM knockout mouse, iPSC-derived human stellate cells, and CRISPR, RNAi and ASO reagents.',
      'Discovered previously unknown lncRNAs and RNA modifications governing mammalian development.',
      'Mentored three trainees, gave more than ten invited and selected talks, and started industry collaborations.',
    ],
  },
];

export const topics = ['Noncoding RNA', 'RNA modification', 'Genome editing', 'Other'];

export const publications = [
  {
    year: 2026,
    authors: 'Radfar, P., Burt, D., Daneshvar, K.',
    title: 'Biotech IP ownership and commercialization: navigating startup interactions with universities',
    venue: 'Trends in Biotechnology (accepted)',
    topic: 'Other',
    lead: false,
  },
  {
    year: 2025,
    authors: 'Daneshvar, K., et al.',
    title: 'T-PGI: an engineered STITCHR system for scarless, programmable genome integration',
    venue: 'bioRxiv',
    topic: 'Genome editing',
    lead: true,
  },
  {
    year: 2025,
    authors: 'Sun, C.*, Zhou, C.*, Daneshvar, K.*, et al.',
    title: 'Conserved long noncoding RNA TILAM promotes liver fibrosis through interaction with PML in hepatic stellate cells',
    venue: 'Hepatology',
    topic: 'Noncoding RNA',
    lead: true,
    note: 'Equal contribution',
  },
  {
    year: 2025,
    authors: 'Al-Hilal, T., …, Daneshvar, K., et al.',
    title: 'Durotaxis is a driver and potential therapeutic target in lung fibrosis and metastatic pancreatic cancer',
    venue: 'Nature Cell Biology',
    topic: 'Other',
    lead: false,
  },
  {
    year: 2025,
    authors: 'Li, R., Daneshvar, K., et al.',
    title: 'Suppression of HIV-1 transcription and latency reversal via ectopic expression of the viral antisense transcript AST',
    venue: 'Science Advances',
    topic: 'Noncoding RNA',
    lead: false,
  },
  {
    year: 2022,
    authors: 'Estevez, M., Li, R., Paul, B., Daneshvar, K., et al.',
    title: 'Identification and mapping of post-transcriptional modifications on the HIV-1 antisense transcript in human cells',
    venue: 'RNA 28, 697–710',
    topic: 'RNA modification',
    lead: false,
  },
  {
    year: 2020,
    authors: 'Daneshvar, K., et al.',
    title: 'lncRNA DIGIT and BRD3 protein form phase-separated condensates to regulate endoderm differentiation',
    venue: 'Nature Cell Biology 22, 1211–1222',
    topic: 'Noncoding RNA',
    lead: true,
  },
  {
    year: 2017,
    authors: 'Zhou, C., Molinie, B., Daneshvar, K., et al.',
    title: 'Genome-wide maps of m6A circRNAs identify widespread and cell-type-specific methylation patterns that are distinct from mRNAs',
    venue: 'Cell Reports 20, 2262–2276',
    topic: 'RNA modification',
    lead: false,
  },
  {
    year: 2016,
    authors: 'Molinie, B., Wang, J., Lim, K.S., …, Daneshvar, K., et al.',
    title: 'm6A-LAIC-seq reveals the census and complexity of the m6A epitranscriptome',
    venue: 'Nature Methods 13, 692–698',
    topic: 'RNA modification',
    lead: false,
  },
  {
    year: 2016,
    authors: 'Daneshvar, K., et al.',
    title: 'DIGIT is a conserved long noncoding RNA that regulates GSC expression to control definitive endoderm differentiation of embryonic stem cells',
    venue: 'Cell Reports 17, 353–365',
    topic: 'Noncoding RNA',
    lead: true,
  },
  {
    year: 2015,
    authors: 'Daneshvar, K.',
    title: 'CRISPR-Cas9 in gene therapy: much control on breaking, little control on repairing',
    venue: 'PeerJ Preprints',
    topic: 'Genome editing',
    lead: true,
  },
  {
    year: 2014,
    authors: 'Batista, P.J., Molinie, B., Wang, J., …, Daneshvar, K., et al.',
    title: 'm6A RNA modification controls cell fate transition in mammalian embryonic stem cells',
    venue: 'Cell Stem Cell 15, 707–719',
    topic: 'RNA modification',
    lead: false,
  },
  {
    year: 2013,
    authors: 'Nath, S., Daneshvar, K., et al.',
    title: 'MUC1 induces drug resistance in pancreatic cancer cells via upregulation of multidrug resistance genes',
    venue: 'Oncogenesis 2, e51',
    topic: 'Other',
    lead: false,
  },
  {
    year: 2013,
    authors: 'Daneshvar, K., et al.',
    title: 'MicroRNA miR-308 regulates dMyc through a negative feedback loop in Drosophila',
    venue: 'Biology Open 2, 1–9',
    topic: 'Noncoding RNA',
    lead: true,
  },
  {
    year: 2011,
    authors: 'Daneshvar, K., et al.',
    title: 'Myc localizes to histone locus bodies during replication in Drosophila',
    venue: 'PLoS One 6, e23928',
    topic: 'Other',
    lead: true,
  },
];

export const talks = [
  { year: 2020, title: 'Biomolecular condensates', place: 'KU Leuven, Belgium', invited: true },
  { year: 2019, title: 'Keystone Symposia: Long Noncoding RNAs', place: 'Whistler, Canada' },
  { year: 2017, title: 'International Society for Stem Cell Research', place: 'Boston, MA' },
  { year: 2017, title: 'Keystone Symposia: Noncoding RNAs', place: 'Banff, Canada' },
  { year: 2015, title: 'Keystone Symposia: Endoderm Lineages in Development and Disease', place: 'Keystone, CO' },
];

export const patents = [
  { title: 'Small reverse transcriptases and gene editing systems comprising such', org: 'Arbor Biotechnologies' },
  { title: 'Programmable gene insertion compositions', org: 'Tome Biosciences' },
  { title: 'Bifunctional molecules and methods of using thereof', org: 'Flagship Pioneering' },
];

export const service = [
  {
    title: 'Technical Advisor, Cancer Fund',
    years: '2023 to present',
    text: 'Member of the technical diligence team assessing early-stage investments in gene therapy, AI-driven synthetic biology and cancer therapeutics.',
  },
  {
    title: 'Course Instructor, Harvard University',
    years: '2021 to 2023',
    text: 'Designed and taught RNA Biology and Therapeutics for biotechnology students, entrepreneurs and investors.',
  },
];

export const education = [
  { degree: 'Ph.D., Biology', field: 'Molecular genetics', school: 'University of North Carolina at Charlotte', years: '2007 to 2012' },
  { degree: 'M.Sc., Biochemistry', field: 'Protein biochemistry', school: 'Razi University, Iran', years: '2004 to 2007' },
  { degree: 'B.Sc., Biology', field: 'Animal physiology', school: 'University of Tehran, Iran', years: '1999 to 2004' },
];
