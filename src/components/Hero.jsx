import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import portrait from "../assets/kishan-verma.png";

const titleVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.22,
      staggerChildren: 0.16,
    },
  },
};

const lineVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: "110%", rotateX: -45 },
  visible: {
    opacity: 1,
    y: "0%",
    rotateX: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const stageRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-100, 100], [8, -8]), {
    stiffness: 110,
    damping: 16,
  });
  const rotateY = useSpring(useTransform(cardX, [-100, 100], [-12, 12]), {
    stiffness: 110,
    damping: 16,
  });
  const rotateZ = useSpring(useTransform(cardX, [-100, 100], [13, -13]), {
    stiffness: 90,
    damping: 18,
  });
  const leftStrapPath = useTransform([cardX, cardY], ([x, y]) => {
    const endX = 105 + x;
    const endY = 184 + y;
    const middleY = endY * 0.62;

    return `M 37 -4 C 42 ${middleY * 0.48} ${endX - 38} ${middleY} ${endX - 18} ${endY} L ${endX + 18} ${endY} C ${endX + 14} ${middleY} 72 ${middleY * 0.48} 78 -4 Z`;
  });
  const rightStrapPath = useTransform([cardX, cardY], ([x, y]) => {
    const endX = 105 + x;
    const endY = 184 + y;
    const middleY = endY * 0.62;

    return `M 132 -4 C 137 ${middleY * 0.48} ${endX + 38} ${middleY} ${endX + 18} ${endY} L ${endX - 18} ${endY} C ${endX - 14} ${middleY} 138 ${middleY * 0.48} 173 -4 Z`;
  });

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="status-dot" />
          KISHAN VERMA <span className="eyebrow-divider">/</span> APP &amp; WEB DEVELOPER
        </motion.p>
        <motion.h1
          className="hero-title"
          aria-label="I build digital experiences."
          variants={titleVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.span className="title-line" variants={lineVariants} aria-hidden="true">
            <motion.span className="title-word" variants={wordVariants}>I</motion.span>{" "}
            <motion.span className="title-word" variants={wordVariants}>build</motion.span>
          </motion.span>
          <motion.span className="title-line hero-title-accent" variants={lineVariants} aria-hidden="true">
            <motion.span className="title-word" variants={wordVariants}>digital</motion.span>
          </motion.span>
          <motion.span className="title-line" variants={lineVariants} aria-hidden="true">
            <motion.span className="title-word" variants={wordVariants}>experiences.</motion.span>
          </motion.span>
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          I build polished, responsive apps and websites with clear interfaces, reliable functionality, and careful attention to detail.
        </motion.p>
        <motion.div
          className="hero-code-line"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
        >
          <span className="code-prompt">PORTFOLIO STACK</span>
          <code>React · Vite · Framer Motion</code>
        </motion.div>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a className="button button-primary" href="#work">
            View selected work <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#about">
            About me <span aria-hidden="true">↓</span>
          </a>
        </motion.div>
        <div className="hero-index">
          <span>03 LIVE CLIENT PROJECTS</span>
          <span>APP &amp; WEB DEVELOPMENT</span>
        </div>
      </div>

      <div className="hero-visual" ref={stageRef} aria-label="Interactive ID card portrait">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-glow" />
        <motion.div
          className="hanging-badge"
          initial={{ opacity: 0, y: -34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg className="lanyard" viewBox="0 0 210 184" aria-hidden="true">
            <defs>
              <linearGradient id="lanyard-sheen" x1="0" x2="1">
                <stop offset="0" stopColor="rgba(215, 255, 112, 0.1)" />
                <stop offset="1" stopColor="rgba(215, 255, 112, 0.015)" />
              </linearGradient>
            </defs>
            <motion.path
              d={leftStrapPath}
              fill="url(#lanyard-sheen)"
              stroke="rgba(233, 235, 222, 0.56)"
              strokeWidth="0.8"
            />
            <motion.path
              d={rightStrapPath}
              fill="url(#lanyard-sheen)"
              stroke="rgba(233, 235, 222, 0.56)"
              strokeWidth="0.8"
            />
          </svg>
          <motion.article
            className="id-card"
            drag
            dragConstraints={stageRef}
            dragElastic={0.12}
            dragMomentum={false}
            dragSnapToOrigin
            whileDrag={{ scale: 1.035 }}
            style={{
              x: cardX,
              y: cardY,
              rotateX,
              rotateY,
              rotateZ,
              transformPerspective: 900,
            }}
            aria-label="Grab and drag to pull the ID card"
          >
            <div className="badge-clip">
              <span />
            </div>
            <div className="id-card-topline">
              <span className="id-brand"><i /> K.V / DIGITAL</span>
              <span className="id-edition">PORTFOLIO · 2026</span>
            </div>
            <div className="portrait-frame">
              <img src={portrait} alt="Kishan Verma" />
              <span className="portrait-label">01 / CREATOR</span>
            </div>
            <div className="id-card-info">
              <p className="id-caption">HELLO, I’M</p>
              <h2>Kishan<br />Verma<span>.</span></h2>
              <p className="id-role">APP &amp; WEB DEVELOPER</p>
            </div>
            <div className="id-card-bottom">
              <span>DESIGN MINDS.<br />BUILD WITH PURPOSE.</span>
              <div className="id-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </motion.article>
        </motion.div>
        <div className="badge-hint"><span>↖</span> GRAB &amp; PULL TO MOVE</div>
        <div className="visual-coordinate">IDEA&nbsp; → &nbsp;INTERFACE&nbsp; → &nbsp;IMPACT</div>
      </div>

      <a className="scroll-cue" href="#work">
        <span className="scroll-cue-line" />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}
