/** A calendar month written as "YYYY-MM", e.g. "2024-10". Validated by `parseYearMonth`. */
export type YearMonth = string;

export interface Fact {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  fullName: string;
  jobTitle: string;
  headline: string;
  /** One sentence under the headline, twelve words at most. */
  intro: string;
  /** Opens the section after the hero. */
  background: string;
  email: string;
  location: string;
  /** Short facts listed beside the About text. */
  tags: string[];
  links: {
    linkedin: string;
    github: string;
    x: string;
  };
}

/** One continuous stretch at a company. */
export interface Stint {
  from: YearMonth;
  /** Omit for the current role. */
  to?: YearMonth;
  kind?: "regular" | "intern";
}

export interface Job {
  company: string;
  /** Role in a word or two, e.g. "Backend" or "Intern, then engineer". */
  role: string;
  /** Role and place, e.g. "Backend, Campinas (remote)". */
  summary: string;
  stints: Stint[];
}

/** One technology in the stack list. */
export interface Tech {
  name: string;
  /** Shorter name, kept for tight spots. */
  shortName?: string;
}

export interface Principle {
  title: string;
  body: string;
}

export interface About {
  paragraphs: string[];
  details: Fact[];
}

export interface Freelance {
  intro: string;
  offers: string[];
}

/** A before-and-after figure a case is about, e.g. 10% to 90%. Only real, measured numbers. */
export interface CaseFigures {
  before: string;
  after: string;
  /** What was measured, e.g. "E2E runs passing". */
  measure: string;
}

export interface WorkCase {
  company: string;
  from: YearMonth;
  to?: YearMonth;
  title: string;
  description: string;
  stack: string[];
  /** Shown large when this case is opened at the top of the list. */
  figures?: CaseFigures;
}
