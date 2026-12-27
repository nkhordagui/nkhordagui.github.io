// Content for the About, Awards and Continuing education pages.

export const bio = [
  'I am a Senior Economist (PhD) at the US Department of Transportation Office of Inspector General, with expertise in applied microeconomics, predictive modeling, policy analysis, causal inference and empirical IO. My work is data-driven, combining econometrics, spatial analysis and machine learning to deliver insights that inform senior leadership and stakeholders.',
  'I am interested in interdisciplinary research, applied statistical work, and opportunities to connect rigorous economics with meaningful data-driven decisions.',
];

export const experience = [
  {
    org: 'US Department of Transportation – Office of Inspector General',
    dates: '2019 – Present',
    roles: 'Senior Economist (2022 – Present) · Economist (2019 – 2022)',
    bullets: [
      'Led end-to-end empirical analysis of potentially anticompetitive bidding in federal highway procurement using unsupervised machine learning; associated findings identified over $1 billion in funds put to better use and were recognized with multiple awards, including the Antitrust Division Award of Distinction (DOJ, 2024).',
      'Evaluated sensitivity analyses of financial projections to external factors for FAA’s NextGen aviation modernization program.',
      'Identified opportunities to apply quantitative methods, machine learning and automation to improve workflow efficiency and strengthen fraud detection; designed the workflow and implemented the model estimation tools.',
      'Translated highly technical econometric and machine learning findings into clear reports and visualizations for non-technical decision-makers, senior agency leadership and the public.',
      'Collaborated in cross-disciplinary teams of economists, statisticians, auditors and subject-matter experts; contributed to agency-wide working groups on AI and machine learning adoption.',
      'Prepared briefs, maps and geospatial visualizations to communicate findings to internal teams and external stakeholders.',
      'Performed spatial analysis and visualizations to uncover structures at risk of flooding.',
    ],
  },
  {
    org: 'University of California, Irvine',
    dates: '2014 – 2019',
    roles: 'Teaching Assistant, Department of Economics',
    bullets: [],
  },
];

export const education = [
  { degree: 'PhD, Economics', school: 'University of California, Irvine', note: 'Dissertation: Commute Mode Choice, Parking Policies, and Social Influence' },
  { degree: 'MA, Economics', school: 'University of California, Irvine' },
  { degree: 'MA, Financial Economics', school: 'American University of Beirut' },
  { degree: 'BA, Economics, High Distinction', school: 'American University of Beirut', note: 'Minor in Computer Science' },
];

// Add `description` text (e.g. copied from LinkedIn) and it appears on the Awards page.
export const awards = [
  {
    year: '2025',
    name: 'Award for Excellence (Audit)',
    org: 'Council of the Inspectors General on Integrity and Efficiency (CIGIE)',
    description:
      'Awarded to DOT OIG’s Assessing Competition in Highway Procurement Audit Team “in recognition of exemplary efforts to identify potential anticompetitive bidding in Federal aid highway projects.”',
    link: { label: '2025 CIGIE awards booklet →', url: 'https://www.ignet.gov/sites/default/files/files/2025-CIGIE-Awards-FINAL.pdf' },
  },
  {
    year: '2024',
    name: 'Antitrust Division Award of Distinction',
    org: 'US Department of Justice',
    description:
      'Recognized for the empirical analysis of potentially anticompetitive bidding in federal highway procurement.',
  },
  {
    year: '2022',
    name: 'Exemplary Achievement Award',
    org: 'US Department of Transportation – Office of Inspector General',
    description: 'In recognition of leadership and technical skill in developing a machine learning approach for OIG's audit of anti-competitive practices in State highway procurement.',
  },
];

export const continuingEducation = [
  { course: 'AWS Generative AI Applications', provider: 'AWS', year: '2026' },
  { course: 'Explainable AI', provider: 'Duke University', year: '2026' },
  { course: 'Machine Learning in Production', provider: 'DeepLearning.AI', year: '2026' },
  { course: 'A Practical Approach to Time Series Forecasting Using Python', provider: 'Coursera', year: '2025' },
  { course: 'Database Structures & Management with MySQL', provider: 'Meta', year: '2025' },
  { course: 'Difference-in-Differences Methods (Jeffrey Wooldridge)', provider: 'Georgetown University training course', year: '2024' },
  { course: 'Deep Learning Specialization', provider: 'DeepLearning.AI', year: '2023' },
];
