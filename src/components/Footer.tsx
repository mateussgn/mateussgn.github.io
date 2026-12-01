import type { Profile } from "@/content/types";
import styles from "./Footer.module.css";

interface FooterProps {
  profile: Profile;
}

/** A colophon on the proof ground: the full name, the place, the profiles. */
export function Footer({ profile }: FooterProps) {
  return (
    <footer className={`proof proof-up ${styles.footer}`}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.name}>{profile.fullName}</p>
        <p className={styles.place}>{profile.location}</p>
        <ul className={styles.links}>
          <li>
            <a href={profile.links.linkedin} rel="me noopener" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.links.github} rel="me noopener" target="_blank">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.links.x} rel="me noopener" target="_blank">
              X
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
