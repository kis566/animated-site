import { motion } from "framer-motion";
import { scrollRevealProps } from "./scrollMotion";

export default function ScrollReveal() {
  return (
    <section className="about-section section-shell" id="about">
      <div className="about-copy">
        <div className="about-intro">
          <div>
            <motion.p className="eyebrow" {...scrollRevealProps()}><span className="section-number">03</span> THE PERSON BEHIND THE PIXELS</motion.p>
            <motion.h2 {...scrollRevealProps(0.08)}>
              Hey, I’m Kishan<span className="about-highlight">.</span>
            </motion.h2>
          </div>
          <motion.p className="about-description" {...scrollRevealProps(0.12)}>
            I’m an app and web developer who enjoys turning a rough idea into a clear, useful product. I care about how it works, how it feels, and the small details people remember.
          </motion.p>
        </div>
        <div className="build-principles">
          <div className="principle-heading">
            <motion.span {...scrollRevealProps()}>WORKING PRINCIPLES</motion.span>
            <motion.span {...scrollRevealProps(0.06)}>CLARITY · QUALITY</motion.span>
          </div>
          <div className="principle-row"><motion.span {...scrollRevealProps()}>01</motion.span><motion.strong {...scrollRevealProps(0.04)}>Start with clarity</motion.strong><motion.span {...scrollRevealProps(0.08)}>Understand what success means.</motion.span><i>↗</i></div>
          <div className="principle-row"><motion.span {...scrollRevealProps()}>02</motion.span><motion.strong {...scrollRevealProps(0.04)}>Make it useful</motion.strong><motion.span {...scrollRevealProps(0.08)}>Keep each screen easy to use.</motion.span><i>↗</i></div>
          <div className="principle-row"><motion.span {...scrollRevealProps()}>03</motion.span><motion.strong {...scrollRevealProps(0.04)}>Finish the details</motion.strong><motion.span {...scrollRevealProps(0.08)}>Test, refine, and polish.</motion.span><i>↗</i></div>
        </div>
      </div>
    </section>
  );
}
