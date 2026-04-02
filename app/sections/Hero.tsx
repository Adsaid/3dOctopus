import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.content}>
        <h1 className={styles.heading}>
          Build smarter.<br />
          <span className={styles.gradient}>Ship faster.</span>
        </h1>
        <p className={styles.subheading}>
          An AI-powered platform that helps your team move from idea to
          production in record time — beautifully and reliably.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.primaryCta}>
            Start for Free
          </a>
          <a href="#features" className={styles.secondaryCta}>
            See Features
          </a>
        </div>
      </div>
    </section>
  );
}
