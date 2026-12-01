import type { Tech } from "@/content/types";
import styles from "./TechStack.module.css";

interface TechStackProps {
  items: Tech[];
  /** One line on where the experience comes from, set as the section's lead. */
  background: string;
}

/** The stack as a plain spec list in columns, beside the one line that opens the page's argument. */
export function TechStack({ items, background }: TechStackProps) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="stack-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.head}>
          <h2 id="stack-title">What I work with</h2>
          <p className="lead">{background}</p>
        </div>
        <ul className={`set ${styles.list}`} aria-label="Technologies">
          {items.map((tech) => (
            <li key={tech.name}>{tech.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
