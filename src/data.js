// All site content lives here. Edit this file to update the site.

export const profile = {
  name: 'Kaveh Daneshvar',
  credential: 'Ph.D.',
  role: 'Venture Originator at Flagship Pioneering',
  lede:
    'Scientist and company builder, with deep roots in RNA and protein science, biotech R&D leadership and new venture creation.',
  // Paste your LinkedIn profile address between the quotes. It appears at the top and bottom of the page.
  linkedin: '',
  scholar: 'https://scholar.google.com/citations?user=bRRmrVMAAAAJ&hl=en',
};

// The three lanes of the timeline at the top of the page.
export const lanes = [
  { id: 'science', label: 'Science' },
  { id: 'leadership', label: 'Biotech leadership' },
  { id: 'venture', label: 'Venture creation' },
];

export const range = { from: 2007, to: 2027 };

// from / to are decimal years (2021.5 is mid-2021). "target" is the section the bar jumps to.
export const spans = [
  { lane: 'science', from: 2007, to: 2012.6, short: 'Ph.D.', name: 'Ph.D. in molecular genetics, UNC Charlotte', dates: '2007 to 2012', target: 'background' },
  { lane: 'science', from: 2012.75, to: 2020.25, short: 'Harvard and MGH', name: 'Harvard Medical School and MGH, RNA biology', dates: '2012 to 2020', target: 'science' },
  { lane: 'leadership', from: 2021.45, to: 2024.0, short: 'Tome', name: 'Tome Biosciences, Director of Platform Innovations', dates: '2021 to 2024', target: 'tome' },
  { lane: 'leadership', from: 2024.0, to: 2024.67, short: 'Arbor', name: 'Arbor Biotechnologies, Head of Precision Editing', dates: '2024', target: 'arbor' },
  { lane: 'venture', from: 2020.25, to: 2021.45, short: 'VL59', name: 'Flagship Pioneering, Venture Lab 59', dates: '2020 to 2021', target: 'background' },
  { lane: 'venture', from: 2024.67, to: 2026.67, short: 'WayBio', name: 'WayBio, Co-founder', dates: '2024 to 2026', target: 'waybio' },
  { lane: 'venture', from: 2026.67, to: 2027, short: 'Flagship', name: 'Flagship Pioneering, Venture Originator', dates: 'Since September 2026', target: 'flagship' },
];

export const record = [
  {
    id: 'flagship',
    lane: 'venture',
    org: 'Flagship Pioneering',
    role: 'Venture Originator',
    dates: 'Sep 2026 to present',
    outcome: 'Creating new biotechnology companies.',
    details: [],
  },
  {
    id: 'waybio',
    lane: 'venture',
    org: 'WayBio',
    role: 'Co-founder, Head of Platform',
    dates: '2024 to 2026',
    outcome: 'Co-founded the company and took it from thesis to revenue.',
    details: [
      'Led a pre-seed raise, lab buildout, team assembly and platform development.',
      'Built a high-throughput, automation-first DNA assembly platform supporting clients in ML-guided protein and RNA engineering.',
    ],
  },
  {
    id: 'arbor',
    lane: 'leadership',
    org: 'Arbor Biotechnologies',
    role: 'Senior Director, Head of Precision Editing',
    dates: '2024',
    outcome: 'Led a 14-person R&D organization whose work enabled cardiovascular and CNS partnerships.',
    details: [
      'Engineered a new class of compact genome editing enzymes.',
      'Moved protein engineering from rational design to AI-guided workflows, cutting iteration cycle time by 30%.',
      'Represented Arbor in discussions with biopharma partners and investors.',
    ],
  },
  {
    id: 'tome',
    lane: 'leadership',
    org: 'Tome Biosciences',
    role: 'Director of Platform Innovations, previously Principal Scientist',
    dates: '2021 to 2024',
    outcome: 'Third hire. Delivered the data and IP package that secured Series A and Series B funding.',
    details: [
      'Built the R&D infrastructure from the ground up.',
      'Led RNA and protein design optimization using rational and machine-learning-guided approaches.',
    ],
  },
];

export const discoveries = [
  {
    name: 'TILAM',
    title: 'A long noncoding RNA that drives liver fibrosis',
    text: 'Identified TILAM as an epigenetic driver of hepatic fibrosis and built the data package positioning it as a therapeutic target.',
    source: 'Hepatology, 2025 (co-first author)',
    query: 'Conserved long noncoding RNA TILAM promotes liver fibrosis through interaction with PML in hepatic stellate cells',
  },
  {
    name: 'DIGIT',
    title: 'How an RNA helps decide cell fate',
    text: 'Showed that the long noncoding RNA DIGIT and the protein BRD3 form condensates that regulate endoderm differentiation.',
    source: 'Nature Cell Biology, 2020 (first author)',
    query: 'lncRNA DIGIT and BRD3 protein form phase-separated condensates to regulate endoderm differentiation',
  },
  {
    name: 'T-PGI',
    title: 'Programmable genome integration',
    text: 'An engineered STITCHR system for scarless, programmable integration of DNA into the genome.',
    source: 'bioRxiv preprint, 2025 (first author)',
    query: 'T-PGI: an engineered STITCHR system for scarless, programmable genome integration',
  },
];

// Titles shown before "Show all publications" is pressed (matched on the start of the title).
export const selected = [
  'Conserved long noncoding RNA TILAM',
  'T-PGI',
  'Durotaxis',
  'lncRNA DIGIT and BRD3',
  'DIGIT is a conserved',
  'm6A RNA modification controls',
];

export const earlier = [
  { dates: '2020 to 2021', role: 'Senior Scientist, RNA targeting platform', org: 'Flagship Pioneering, Venture Lab 59' },
  { dates: '2012 to 2020', role: 'Postdoctoral Research Fellow, then Instructor in Medicine', org: 'Harvard Medical School and Massachusetts General Hospital' },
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
