import { motion } from "framer-motion";
import { scrollRevealProps } from "./scrollMotion";

const projects = [
  {
    number: "01",
    category: "CLIENT WEBSITE · BESPOKE FASHION",
    title: "M.Com Designer Wali",
    description: "A bespoke tailoring website that brings the atelier’s story, signature services, portfolio, and consultation journey together.",
    highlights: ["Atelier story", "Service showcase", "Consultation flow"],
    visual: "mcom",
    url: "https://kis566.github.io/M.Com_Designer_Wali/",
    featured: true,
  },
  {
    number: "02",
    category: "CLIENT WEBSITE · WEB AGENCY",
    title: "Etch & Code",
    description: "A premium agency website presenting web design, development, e-commerce services, client work, and project enquiries.",
    highlights: ["Agency website", "Work gallery", "AI builder"],
    visual: "etch",
    url: "https://kis566.github.io/etch-code/",
  },
  {
    number: "03",
    category: "CLIENT WEBSITE · CODING EDUCATION",
    title: "CodeShalaByKMFL",
    description: "A practical coding-learning platform with courses, browser-based developer tools, student resources, and a community.",
    highlights: ["Coding courses", "Developer tools", "Student portal"],
    visual: "codeshala",
    url: "https://kis566.github.io/CodeShalaByKMFLofficial/",
  },
];

function McomPreview() {
  return (
    <div className="site-preview mcom-preview">
      <div className="mcom-topbar">
        <span className="mcom-wordmark">M.COM<small>DESIGNER WALI</small></span>
        <span>STORY&nbsp;&nbsp; SERVICES&nbsp;&nbsp; GALLERY&nbsp;&nbsp; CONTACT</span>
        <span className="mcom-menu">☰</span>
      </div>
      <div className="mcom-hero">
        <div className="mcom-copy">
          <span className="mcom-kicker">BESPOKE ATELIER · EST. 1998</span>
          <strong>Perfect Stitching,<br /><i>Perfect Style.</i></strong>
          <small>Custom tailoring shaped around you.</small>
          <span className="mcom-button">BEGIN YOUR JOURNEY&nbsp; ↗</span>
        </div>
        <div className="mcom-visual" aria-hidden="true">
          <span className="mcom-sun" />
          <span className="mcom-fabric fabric-one" />
          <span className="mcom-fabric fabric-two" />
          <span className="mcom-thread" />
          <span className="mcom-flower">✿</span>
        </div>
      </div>
      <div className="mcom-footerline"><span>✦ MADE WITH CARE</span><span>BRIDAL · BESPOKE · EVERYDAY</span></div>
    </div>
  );
}

function EtchPreview() {
  return (
    <div className="site-preview etch-preview">
      <div className="etch-topbar">
        <span className="etch-brand"><i>EC</i> Etch &amp; Code</span>
        <span>HOME&nbsp;&nbsp; SERVICES&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span>
        <span className="etch-cta">LET’S TALK ↗</span>
      </div>
      <div className="etch-hero">
        <div>
          <span className="etch-kicker"><i /> PREMIUM WEB AGENCY</span>
          <strong>We Build Websites<br />That <em>Mean Business.</em></strong>
          <small>Luxurious web design &amp; development for ambitious brands.</small>
          <span className="etch-link">VIEW OUR WORK&nbsp; ↗</span>
        </div>
        <div className="etch-code" aria-hidden="true">
          <div className="etch-code-head"><i /><i /><i /><span>agency.config.js</span></div>
          <code><span>const</span> agency = {'{'}<br />&nbsp;&nbsp;name: <i>"Etch &amp; Code"</i>,<br />&nbsp;&nbsp;style: <i>"luxurious"</i>,<br />&nbsp;&nbsp;result: <i>"growth"</i><br />{'}'};</code>
          <span className="etch-code-glow" />
        </div>
      </div>
      <div className="etch-bottomline"><span>DESIGN · DEVELOPMENT · E-COMMERCE</span><span>BUILT TO MAKE AN IMPRESSION</span></div>
    </div>
  );
}

function CodeShalaPreview() {
  return (
    <div className="site-preview codeshala-preview">
      <div className="codeshala-topbar">
        <span className="codeshala-brand"><i>⌘</i> CodeShala <b>ByKMFL</b></span>
        <span>HOME&nbsp;&nbsp; TOOLS&nbsp;&nbsp; COURSES&nbsp;&nbsp; ABOUT</span>
        <span className="codeshala-portal">STUDENT PORTAL</span>
      </div>
      <div className="codeshala-hero">
        <div className="codeshala-copy">
          <span className="codeshala-kicker">LEARN · BUILD · CREATE</span>
          <strong>CodeShala<span>ByKMFL</span></strong>
          <small>A practical coding ecosystem where you learn by building.</small>
          <span className="codeshala-button">EXPLORE COURSES&nbsp; ↗</span>
        </div>
        <div className="codeshala-code" aria-hidden="true">
          <div><i /><i /><i /><span>main.js — CodeShalaByKMFL</span></div>
          <code><em>// Keep building</em><br /><span>const</span> developer = {'{'}<br />&nbsp;&nbsp;skills: [<i>'HTML'</i>, <i>'CSS'</i>, <i>'JS'</i>],<br />&nbsp;&nbsp;mindset: <i>'Keep Building'</i>,<br />&nbsp;&nbsp;build() {'{'} return <i>'Impact'</i>; {'}'}<br />{'}'};<br /><br /><span>console</span>.log(developer.build());</code>
        </div>
      </div>
      <div className="codeshala-bottomline"><span>LEARN BY MAKING</span><span>TOOLS · COURSES · COMMUNITY</span></div>
    </div>
  );
}

function ProjectPreview({ type }) {
  if (type === "mcom") return <McomPreview />;
  if (type === "etch") return <EtchPreview />;
  return <CodeShalaPreview />;
}

export default function Cards() {
  const handleProjectPointerMove = (event) => {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);
  };

  return (
    <section className="work-section section-shell" id="work">
      <div className="section-heading">
        <div>
          <motion.p className="eyebrow" {...scrollRevealProps()}><span className="section-number">01</span> SELECTED CLIENT WORK</motion.p>
          <motion.h2 {...scrollRevealProps(0.08)}>Built for real<br /><span>people.</span></motion.h2>
        </div>
        <motion.p className="section-intro" {...scrollRevealProps(0.12)}>A few live websites I’ve built for clients—from a bespoke fashion atelier to a web agency and a coding-learning platform.</motion.p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card${project.featured ? " project-card-featured" : ""}`}
            key={project.number}
            onPointerMove={handleProjectPointerMove}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--pointer-x", "50%");
              event.currentTarget.style.setProperty("--pointer-y", "50%");
            }}
            initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
          >
            <span className="project-ghost-number" aria-hidden="true">{project.number}</span>
            <a
              className={`project-preview project-preview-${project.visual}`}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website in a new tab`}
            >
              <ProjectPreview type={project.visual} />
              <motion.span className="preview-index" {...scrollRevealProps()}>{project.number} / LIVE PROJECT</motion.span>
              <motion.span className="preview-open" {...scrollRevealProps(0.06)}>VISIT LIVE SITE ↗</motion.span>
            </a>
            <div className="project-details">
              <div className="project-meta">
                <motion.span {...scrollRevealProps()}>{project.category}</motion.span>
                <span className="project-live"><i /> LIVE</span>
              </div>
              <motion.h3 {...scrollRevealProps(0.06)}>{project.title}</motion.h3>
              <motion.p {...scrollRevealProps(0.1)}>{project.description}</motion.p>
              <div className="project-stack">{project.highlights.map((item, itemIndex) => <motion.span {...scrollRevealProps(itemIndex * 0.05)} key={item}>{item}</motion.span>)}</div>
              <motion.a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" {...scrollRevealProps(0.12)}>
                EXPLORE LIVE WEBSITE <span aria-hidden="true">↗</span>
              </motion.a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
