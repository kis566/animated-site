import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import BuildProcess from "./components/BuildProcess";
import ScrollReveal from "./components/ScrollReveal";
import NetworkBackground from "./components/NetworkBackground";
import { scrollRevealProps } from "./components/scrollMotion";

export default function App() {
  const highlightRef = useRef(null);
  const isHighlightInView = useInView(highlightRef, { once: false, amount: 0.2 });

  return (
    <SmoothScroll>
      <div className="portfolio">
        <NetworkBackground />
        <Navbar />
        <Hero />
        <Cards />
        <BuildProcess />
        <ScrollReveal />
        <footer className="site-footer section-shell" id="contact">
          <div>
            <motion.p className="eyebrow" {...scrollRevealProps()}><span className="section-number">04</span> HAVE A PROJECT IN MIND?</motion.p>
            <motion.h2 aria-label="Let’s build something good." {...scrollRevealProps(0.08)}>
              Let’s build<br />
              <motion.span
                className="footer-highlight"
                ref={highlightRef}
              >
                <span>something good.</span>
                <motion.span
                  className="footer-highlight-bar"
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHighlightInView ? 1 : 0 }}
                  transition={{ duration: 0.55, delay: isHighlightInView ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.span>
            </motion.h2>
          </div>
          <div className="footer-cta">
            <motion.a className="button button-primary" href="https://github.com/KIS566" target="_blank" rel="noopener noreferrer" {...scrollRevealProps(0.12)}>
              Find me on GitHub <span aria-hidden="true">↗</span>
            </motion.a>
            <motion.a className="footer-top-link" href="#home" {...scrollRevealProps(0.16)}>BACK TO TOP <span aria-hidden="true">↑</span></motion.a>
          </div>
          <div className="footer-bottom">
            <motion.span {...scrollRevealProps()}>© {new Date().getFullYear()} KISHAN VERMA</motion.span>
            <motion.span {...scrollRevealProps(0.06)}>DESIGNED WITH INTENTION · BUILT WITH CARE</motion.span>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}