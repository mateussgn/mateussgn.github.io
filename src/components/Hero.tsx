import type { Profile } from "@/content/types";
import { DownloadIcon, MailIcon } from "./icons";
import styles from "./Hero.module.css";

interface HeroProps {
  profile: Profile;
  cvHref?: string;
}

export function Hero({ profile, cvHref }: HeroProps) {
  return (
    <section className={`proof ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <h1 id="hero-title" className={styles.title}>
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
