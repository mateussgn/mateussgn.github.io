import type { About, Freelance } from "./types";

export const about: About = {
  paragraphs: [
    "I joined Liferay as an intern in 2020, became a software engineer there and stayed almost four years. Since then I have worked on payments, authentication and analytics products for teams in Brazil, Portugal and the United States.",
    "I like backend work most, and I like passing on what I learn. I mentored about 30 interns at Liferay and two engineers at Sensedia, and presented Liferay Objects’ validation feature at the Dev24 developer event.",
  ],
  details: [
    { label: "Education", value: "B.Sc. in Computer Engineering, UNIFG (2025)" },
    { label: "Certification", value: "Azure Fundamentals (AZ-900)" },
  ],
};

/** Not shown in the current layout; kept so the section can come back. */
export const freelance: Freelance = {
  intro: "Alongside full-time work, I take on a small number of freelance projects in Java and Spring.",
  offers: [
    "Backend services and APIs, from design to deploy",
    "Integrations with third-party APIs and message queues",
    "Modernizing legacy Java backends",
    "Bringing an unreliable test suite back under control",
  ],
};
