import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description:
      "Optimized pipelines that cut build times by 10x. Less waiting, more shipping.",
  },
  {
    icon: "🔒",
    title: "Secure by Default",
    description:
      "Enterprise-grade security baked into every layer — zero-trust, end to end.",
  },
  {
    icon: "🧩",
    title: "Pluggable Architecture",
    description:
      "Extend with hundreds of integrations or build your own in minutes.",
  },
  {
    icon: "📊",
    title: "Real-time Analytics",
    description:
      "Live dashboards, smart alerts, and insights that actually help you decide.",
  },
];

export function Features() {
  return (
    <section className={styles.section} id="features">
      <h2 className={styles.sectionTitle}>
        Everything you need to <span className={styles.accent}>scale</span>
      </h2>
      <div className={styles.grid}>
        {FEATURES.map((f) => (
          <article key={f.title} className={styles.card}>
            <span className={styles.icon}>{f.icon}</span>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
