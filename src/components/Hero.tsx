import type { Profile } from "@/content/types";
import { DownloadIcon, MailIcon } from "./icons";
import styles from "./Hero.module.css";

interface HeroProps {
  profile: Profile;
  cvHref?: string;
}

/*
 * The headline sits on its own construction lines. Each marker is an empty
 * inline-block on the first line, aligned by the browser to the font's real
 * ascent, cap height, x-height, baseline and descent, so the guides are true
 * to whatever face renders.
 */
const GUIDES = [
  { kind: "ascender", label: "Ascender" },
  { kind: "cap", label: "Cap height" },
  { kind: "xheight", label: "x-height" },
  { kind: "baseline", label: "Baseline" },
  { kind: "descender", label: "Descender" },
] as const;

export function Hero({ profile, cvHref }: HeroProps) {
  return (
    <section className={`proof ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.guides} aria-hidden="true">
            {GUIDES.map((guide, index) => (
              <span key={guide.kind} className={`${styles.marker} ${styles[guide.kind]}`}>
                <span className={styles.guide} data-label={guide.label} style={{ "--i": index } as React.CSSProperties} />
              </span>
            ))}
          </span>
          {profile.headline}
        </h1>
        <p className={`lead ${styles.lead}`}>{profile.intro}</p>
        <div className={styles.actions}>
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <MailIcon />
            {profile.email}
          </a>
          {cvHref ? (
            <a href={cvHref} className="btn" download>
              <DownloadIcon />
              Download CV
            </a>
          ) : (
            <a href={profile.links.linkedin} className="btn" rel="me noopener" target="_blank">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
