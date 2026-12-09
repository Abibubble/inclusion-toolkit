/**
 * Every abbreviation used on the site, with its expansion. The Abbr component only accepts these,
 * and the Glossary page lists them (WCAG 3.1.4)
 */
export const ABBREVIATIONS = {
  ADHD: 'attention deficit hyperactivity disorder',
  AI: 'artificial intelligence',
  AMOLED: 'active-matrix organic light-emitting diode',
  AQR: 'Accessible QR',
  ARIA: 'Accessible Rich Internet Applications',
  ASCII: 'American Standard Code for Information Interchange',
  AT: 'assistive technology',
  CBT: 'cognitive behavioural therapy',
  Cmd: 'Command',
  CSS: 'Cascading Style Sheets',
  CT: 'computed tomography',
  Ctrl: 'Control',
  DLD: 'developmental language disorder',
  GP: 'general practitioner',
  HMRC: 'His Majesty’s Revenue and Customs',
  HTML: 'HyperText Markup Language',
  IQ: 'intelligence quotient',
  KB: 'kilobytes',
  LESS: 'Leaner Style Sheets',
  MB: 'megabytes',
  MDN: 'Mozilla Developer Network',
  MRI: 'magnetic resonance imaging',
  MS: 'multiple sclerosis',
  NFC: 'near-field communication',
  NHS: 'National Health Service',
  NZ: 'New Zealand',
  OCD: 'obsessive-compulsive disorder',
  OLED: 'organic light-emitting diode',
  PAC: 'PDF Accessibility Checker',
  PDA: 'pathological demand avoidance',
  PDF: 'Portable Document Format',
  PIN: 'personal identification number',
  pt: 'points, a unit of font size',
  px: 'pixels',
  QR: 'Quick Response',
  RNIB: 'Royal National Institute of Blind People',
  SASS: 'Syntactically Awesome Style Sheets',
  SC: 'success criterion',
  SEO: 'search engine optimisation',
  TV: 'television',
  UK: 'United Kingdom',
  URL: 'uniform resource locator',
  W3C: 'World Wide Web Consortium',
  WAI: 'Web Accessibility Initiative',
  WCAG: 'Web Content Accessibility Guidelines',
} as const;

export type Abbreviation = keyof typeof ABBREVIATIONS;

/**
 * Abbreviations most people know. Writing them out would make the text harder to read. They're
 * still marked up with their full form, and listed on the Glossary page
 */
export const ALWAYS_SHORT: readonly Abbreviation[] = [
  'ADHD',
  'AI',
  'ASCII',
  'CBT',
  'CSS',
  'CT',
  'GP',
  'HTML',
  'KB',
  'MB',
  'MRI',
  'NHS',
  'OCD',
  'PDF',
  'pt',
  'px',
  'QR',
  'TV',
  'UK',
];

const NAMES_LONGEST_FIRST = (Object.keys(ABBREVIATIONS) as Abbreviation[]).sort(
  (a, b) => b.length - a.length,
);

// Each abbreviation as a whole word, with an optional plural "s", as in "APIs"
export const ABBREVIATION_PATTERN = new RegExp(
  `(?<![A-Za-z])(${NAMES_LONGEST_FIRST.join('|')})(s?)(?![A-Za-z])`,
  'g',
);
