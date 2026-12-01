import type { WorkCase } from "@/content/types";
import { formatRange } from "@/lib/dates";
import styles from "./KeyProjects.module.css";

interface KeyProjectsProps {
  cases: WorkCase[];
}

/** The work as rows under an ink rule; the first case is opened, with its before-and-after figures set large. */
export function KeyProjects({ cases }: KeyProjectsProps) {
  const [lead, ...others] = cases;
  return (
    <section id="projects" className={`section ${styles.section}`} aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">Key projects</h2>
          <p className="lead">Client work is under NDA, so these describe the problem and my part in it, not the code.</p>
        </div>

        <ol className={`set ${styles.list}`}>
          {lead && (
            <li className={styles.opened}>
              <article className={styles.case}>
                <div className={styles.caseText}>
                  <p className={styles.meta}>
                    {lead.company}, <time>{formatRange(lead.from, lead.to)}</time>
                  </p>
                  <h3 className={styles.leadTitle}>{lead.title}</h3>
                  <p className={styles.description}>{lead.description}</p>
                  <p className={styles.stack}>
                    <span className="visually-hidden">Stack: </span>
                    {lead.stack.join(", ")}
                  </p>
                </div>
                {lead.figures && (
                  <figure className={styles.figures}>
                    <dl className={styles.pair}>
                      <div>
                        <dt>Before</dt>
                        <dd className="figure">{lead.figures.before}</dd>
                      </div>
                      <div>
                        <dt>After</dt>
                        <dd className="figure">{lead.figures.after}</dd>
                      </div>
                    </dl>
                    <figcaption>{lead.figures.measure}</figcaption>
                  </figure>
                )}
              </article>
            </li>
          )}
          {others.map((item) => (
            <li key={`${item.company}-${item.from}`}>
              <article className={styles.row}>
                <p className={styles.meta}>
                  {item.company}
                  <br />
                  <time>{formatRange(item.from, item.to)}</time>
                </p>
                <h3 className={styles.title}>{item.title}</h3>
                <div className={styles.rowText}>
                  <p className={styles.description}>{item.description}</p>
                  <p className={styles.stack}>
                    <span className="visually-hidden">Stack: </span>
                    {item.stack.join(", ")}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
