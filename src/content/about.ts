import type { About, Freelance } from "./types";

export const about: About = {
  paragraphs: [
    "I like backend work most: the part where a system has to keep working when traffic, data and teams grow. I have done it on a low-code platform, a payments product and an analytics platform, for teams in Brazil and the United States.",
    "I also build the React screens, so I can take a feature from the API to the page.",
    "What I learn, I pass on. I have mentored interns and engineers over the years.",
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
