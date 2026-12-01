import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

interface HeaderProps {
  name: string;
  githubUrl: string;
}

/** A masthead: page links on the left, the name centred, GitHub and the theme switch on the right. */
export function Header({ name, githubUrl }: HeaderProps) {
  return (
    <header className={`proof proof-flat ${styles.header}`}>
      <div className={`container ${styles.bar}`}>
        <a href="/" className={styles.wordmark} aria-label={`${name}, home`}>
          {name}
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className={styles.actions}>
          <a href={githubUrl} className={styles.github} rel="me noopener" target="_blank">
            GitHub
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
