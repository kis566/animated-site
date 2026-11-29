import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { scrollRevealProps } from "./scrollMotion";

const steps = [
  { number: "01", title: "Understand", description: "Align on the goal, the people it serves, and the constraints." },
  { number: "02", title: "Shape", description: "Map the experience so every screen has a clear purpose." },
  { number: "03", title: "Build", description: "Develop a responsive, reliable product around the brief." },
  { number: "04", title: "Refine", description: "Test key details, polish the rough edges, and prepare to launch." },
];

export default function BuildProcess() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const firstLineY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const secondLineY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section className="process-section section-shell" id="process" ref={sectionRef}>
      <div className="section-heading process-section-heading">
        <div>
          <motion.p className="eyebrow" {...scrollRevealProps()}><span className="section-number">02</span> A CONSIDERED BUILD PROCESS</motion.p>
          <motion.h2 aria-label="From first idea to final detail." {...scrollRevealProps(0.08)}>
            <motion.span className="process-parallax-line" aria-hidden="true" style={{ y: firstLineY }}>From first idea</motion.span>
            <motion.span className="process-parallax-line" aria-hidden="true" style={{ y: secondLineY }}>to final detail.</motion.span>
          </motion.h2>
        </div>
        <motion.p className="section-intro" {...scrollRevealProps(0.12)}>
          A clear goal, thoughtful execution, and careful refinement keep every build focused on the people who use it.
        </motion.p>
      </div>
      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-card" key={step.number}>
            <div className="process-card-top">
              <motion.span className="process-number" {...scrollRevealProps()}>{step.number}</motion.span>
              <span className="process-mark" aria-hidden="true">↗</span>
            </div>
            <motion.h3 {...scrollRevealProps(0.06)}>{step.title}</motion.h3>
            <motion.p {...scrollRevealProps(0.1)}>{step.description}</motion.p>
          </article>
        ))}
      </div>
    </section>
  );
}
