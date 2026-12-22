import type { WorkCase } from "./types";

/** Newest first; the first case opens with its figures. Client work is under NDA: describe the problem and my part, never internals. */
export const work: WorkCase[] = [
  {
    company: "Savant Labs",
    from: "2025-04",
    title: "An E2E suite that went from 10% to 90% passing",
    description:
      "Cleared long-standing technical debt in the test code of an analytics platform used mostly by finance teams, so a red build points to a real problem again. Also built trial-account permissions that let those teams preview paid features before an annual contract.",
    stack: ["Java", "Spring", "React", "GraphQL"],
    figures: { before: "10%", after: "90%", measure: "E2E runs passing" },
  },
  {
    company: "Sensedia",
    from: "2024-10",
    to: "2025-11",
    title: "A payments product that passed R$120M in transaction-fee revenue",
    description:
      "Contributed to the launch of a product for about 200,000 users, with payment and government-service partners. Designed the REST APIs and microservices for its new financial-management features, documented in C4.",
    stack: ["Java", "Spring Boot", "RabbitMQ", "AWS SQS", "PostgreSQL", "Grafana"],
  },
  {
    company: "Accenture",
    from: "2024-07",
    to: "2024-10",
    title: "An Azure API taken from 36% to 86% test coverage",
    description:
      "Built a partnership API on Azure Functions, integrated it with third-party APIs and launched it within one month. Automated CSV loading into Cosmos DB with a Blob-triggered function.",
    stack: ["Azure Functions", "Azure Cosmos DB"],
  },
  {
    company: "Liferay",
    from: "2021-07",
    to: "2024-01",
    title: "Liferay Objects, a low-code platform launched in six months",
    description:
      "Worked across whole features of the low-code framework, from legacy integration and API endpoints to the React and TypeScript screens.",
    stack: ["Java", "REST APIs", "MySQL", "React", "TypeScript"],
  },
];
