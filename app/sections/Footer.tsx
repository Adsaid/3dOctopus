import styles from "./Footer.module.css";

const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Discord", href: "#" },
];

export function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <p className={styles.brand}>OctopusAI</p>

        <div className={styles.links}>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className={styles.link}
              target="_blank"
              rel="noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} OctopusAI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
