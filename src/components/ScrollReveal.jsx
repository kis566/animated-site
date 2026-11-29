import { motion } from "framer-motion";

export default function ScrollReveal() {
  return (
    <section className="about-section section-shell" id="about">
      <motion.div
        className="about-copy"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="about-intro">
          <div>
            <p className="eyebrow"><span className="section-number">03</span> THE PERSON BEHIND THE PIXELS</p>
            <h2>
              Hey, I’m Kishan<span className="about-highlight">.</span>
            </h2>
          </div>
          <p className="about-description">
            I’m an app and web developer who enjoys turning a rough idea into a clear, useful product. I care about how it works, how it feels, and the small details people remember.
          </p>
        </div>
        <div className="build-principles">
          <div className="principle-heading">
            <span>WORKING PRINCIPLES</span>
            <span>CLARITY · QUALITY</span>
          </div>
          <div className="principle-row"><span>01</span><strong>Start with clarity</strong><span>Understand what success means.</span><i>↗</i></div>
          <div className="principle-row"><span>02</span><strong>Make it useful</strong><span>Keep each screen easy to use.</span><i>↗</i></div>
          <div className="principle-row"><span>03</span><strong>Finish the details</strong><span>Test, refine, and polish.</span><i>↗</i></div>
        </div>
      </motion.div>
    </section>
  );
}
