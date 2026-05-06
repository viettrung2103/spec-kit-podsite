export default function AboutPage() {
  return (
    <section className="page-section about-page">
      <div className="page-header">
        <p className="eyebrow">About</p>
        <h1>About the podcast</h1>
        <p>
          This podcast is designed for modern creators who want thoughtful,
          actionable storytelling about design, productivity, and creative
          practice.
        </p>
      </div>
      <div className="about-grid">
        <div className="about-card">
          <h2>Our mission</h2>
          <p>
            We explore how creative projects are shaped by intention, clarity,
            and smart design choices.
          </p>
        </div>
        <div className="about-card">
          <h2>The host</h2>
          <p>
            The host is a designer and storyteller passionate about building
            better digital experiences with a human-first perspective.
          </p>
        </div>
        <div className="about-card">
          <h2>What to expect</h2>
          <p>
            Each episode includes practical lessons, thoughtful examples, and a
            clean aesthetic to help the listener stay inspired.
          </p>
        </div>
      </div>
    </section>
  );
}
