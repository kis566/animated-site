const steps = [
  { number: "01", title: "Understand", description: "Align on the goal, the people it serves, and the constraints." },
  { number: "02", title: "Shape", description: "Map the experience so every screen has a clear purpose." },
  { number: "03", title: "Build", description: "Develop a responsive, reliable product around the brief." },
  { number: "04", title: "Refine", description: "Test key details, polish the rough edges, and prepare to launch." },
];

export default function BuildProcess() {
  return (
    <section className="process-section section-shell" id="process">
      <div className="section-heading process-section-heading">
        <div>
          <p className="eyebrow"><span className="section-number">02</span> A CONSIDERED BUILD PROCESS</p>
          <h2>From first idea<br /><span>to final detail.</span></h2>
        </div>
        <p className="section-intro">
          A clear goal, thoughtful execution, and careful refinement keep every build focused on the people who use it.
        </p>
      </div>
      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-card" key={step.number}>
            <div className="process-card-top">
              <span className="process-number">{step.number}</span>
              <span className="process-mark" aria-hidden="true">↗</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
