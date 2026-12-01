import type { About, Job, Profile } from "@/content/types";
import { currentMonthIndex, formatRange, parseYearMonth, positionBetween } from "@/lib/dates";
import { Avatar } from "./Avatar";
import styles from "./ClosingSections.module.css";

interface ClosingSectionsProps {
  about: About;
  jobs: Job[];
  profile: Profile;
  cvHref?: string;
  photoSrc?: string;
}

/** Experience, About and Contact, in that order: the record, the person, then how to reach him. */
export function ClosingSections({ about, jobs, profile, cvHref, photoSrc }: ClosingSectionsProps) {
  return (
    <>
      <Experience jobs={jobs} />
      <AboutSection about={about} profile={profile} photoSrc={photoSrc} />
      <Contact profile={profile} cvHref={cvHref} />
    </>
  );
}

/**
 * A table with a timeline column drawn to scale, January of the first year to
 * the month the site was built, so jobs that ran at the same time (Sensedia
 * and DefensePoint, Sensedia and Savant Labs) read as parallel, not as a typo.
 */
function Experience({ jobs }: { jobs: Job[] }) {
  const firstYear = Math.min(...jobs.flatMap((job) => job.stints.map((stint) => Math.floor(parseYearMonth(stint.from) / 12))));
  const start = firstYear * 12;
  const end = currentMonthIndex();
  const years = Array.from({ length: Math.floor(end / 12) - firstYear + 1 }, (_, index) => firstYear + index);
  const at = (fraction: number) => `${(fraction * 100).toFixed(2)}%`;

  return (
    <section id="experience" className={`section ${styles.experience}`} aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head">
          <h2 id="experience-title">Experience</h2>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Company</th>
              <th scope="col">Role</th>
              <th scope="col">When</th>
              <th scope="col" className={styles.trackHead}>
                <span className="visually-hidden">Timeline, {firstYear} to now</span>
                <span className={styles.ticks} aria-hidden="true">
                  {years.map((year) => (
                    <span key={year} style={{ insetInlineStart: at((year * 12 - start) / (end - start)) }}>
                      {year}
                    </span>
                  ))}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => {
              const first = job.stints[0];
              const last = job.stints[job.stints.length - 1];
              return (
                <tr key={job.company}>
                  <th scope="row">{job.company}</th>
                  <td>{job.summary}</td>
                  <td className="num">{formatRange(first.from, last.to)}</td>
                  <td className={styles.track} aria-hidden="true">
                    {years.map((year) => (
                      <span key={year} className={styles.yearLine} style={{ insetInlineStart: at((year * 12 - start) / (end - start)) }} />
                    ))}
                    {job.stints.map((stint) => {
                      const from = positionBetween(stint.from, start, end);
                      const to = positionBetween(stint.to, start, end);
                      return (
                        <span
                          key={stint.from}
                          className={stint.kind === "intern" ? `${styles.bar} ${styles.intern}` : styles.bar}
                          style={{ insetInlineStart: at(from), inlineSize: at(Math.max(to - from, 0.006)) }}
                        />
                      );
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className={styles.key} aria-hidden="true">
          <span className={`${styles.swatch} ${styles.intern}`} /> Internship
        </p>
      </div>
    </section>
  );
}

function AboutSection({ about, profile, photoSrc }: { about: About; profile: Profile; photoSrc?: string }) {
  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={`container ${styles.aboutGrid}`}>
        <h2 id="about-title" className={styles.aboutTitle}>
          About
        </h2>
        <div className={styles.prose}>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.facts}>
          {photoSrc && <Avatar name={profile.name} photoSrc={photoSrc} className={`crop ${styles.photo}`} />}
          <dl className="set">
            {about.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
          <ul className={`set ${styles.tags}`} aria-label="In short">
            {profile.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact({ profile, cvHref }: { profile: Profile; cvHref?: string }) {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.contactGrid}`}>
        <div className={styles.contactHead}>
          <h2 id="contact-title">Let&apos;s build something reliable.</h2>
          <p className="lead">Open to remote roles, full-time or contract, and to freelance projects in Java and Spring.</p>
        </div>
        <div className={styles.reach}>
          <a href={`mailto:${profile.email}`} className={styles.email}>
            {profile.email}
          </a>
          <ul className={styles.links}>
            <li>
              <a href={profile.links.linkedin} rel="me noopener" target="_blank">
                LinkedIn
                <span aria-hidden="true">in/mateussgn</span>
              </a>
            </li>
            <li>
              <a href={profile.links.github} rel="me noopener" target="_blank">
                GitHub
                <span aria-hidden="true">mateussgn</span>
              </a>
            </li>
            {cvHref && (
              <li>
                <a href={cvHref} download>
                  Download CV
                  <span aria-hidden="true">PDF</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
