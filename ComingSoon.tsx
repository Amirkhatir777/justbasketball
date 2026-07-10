export default function ComingSoon({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section style={{ paddingTop: 56 }}>
      <div className="hero-panel" style={{ textAlign: "center", padding: "80px 32px" }}>
        <div className="eyebrow" style={{ justifyContent: "center", position: "relative", zIndex: 2 }}>
          <span className="slash" />
          {eyebrow}
        </div>
        <h2 style={{ position: "relative", zIndex: 2, fontSize: "2rem", marginBottom: 12 }}>
          {title}
        </h2>
        <p style={{ position: "relative", zIndex: 2, color: "var(--muted)", maxWidth: 480, margin: "0 auto" }}>
          {description}
        </p>
      </div>
    </section>
  );
}
