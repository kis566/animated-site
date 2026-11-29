import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import portrait from "../assets/kishan-verma.png";
import { scrollRevealProps } from "./scrollMotion";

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
      staggerChildren: 0.12,
    },
  },
};

const wordVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: "110%", rotateX: -45 },
  visible: {
    opacity: 1,
    y: "0%",
    rotateX: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

function CascadeWord({ text }) {
  return (
    <motion.span className="title-word" variants={wordVariants}>
      {Array.from(text).map((letter, index) => (
        <motion.span className="title-letter" variants={letterVariants} key={`${letter}-${index}`}>
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const stageRef = useRef(null);
  const hasInteracted = useRef(false);
  const autoPullAnimations = useRef([]);
  const reduceMotion = useReducedMotion();
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const visualX = useMotionValue(0);
  const visualY = useMotionValue(0);
  const rotateZ = useSpring(useTransform(cardX, [-100, 100], [8, -8]), {
    stiffness: 90,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(visualY, [-1, 1], [7, -7]), {
    stiffness: 110,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(visualX, [-1, 1], [-8, 8]), {
    stiffness: 110,
    damping: 20,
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
  const leftStrapTextPath = useTransform([cardX, cardY], ([x, y]) => {
    const endY = 184 + y;

    return `M 57 -4 C 66 ${endY * 0.3} ${89 + x * 0.55} ${endY * 0.7} ${96 + x * 0.7} ${endY}`;
  });

  useEffect(() => {
    if (reduceMotion) return undefined;

    const timeoutId = window.setTimeout(() => {
      if (hasInteracted.current) return;

      autoPullAnimations.current = [
        animate(cardX, [0, 18, -7, 0], {
          duration: 1.6,
          ease: "easeInOut",
          times: [0, 0.34, 0.7, 1],
        }),
        animate(cardY, [0, 42, 12, 0], {
          duration: 1.6,
          ease: "easeInOut",
          times: [0, 0.34, 0.7, 1],
        }),
      ];
    }, 1300);

    return () => {
      window.clearTimeout(timeoutId);
      autoPullAnimations.current.forEach((animation) => animation.stop());
      autoPullAnimations.current = [];
    };
  }, [cardX, cardY, reduceMotion]);

  const handleDragStart = () => {
    hasInteracted.current = true;
    autoPullAnimations.current.forEach((animation) => animation.stop());
    autoPullAnimations.current = [];
  };

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    visualX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    visualY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    visualX.set(0);
    visualY.set(0);
  };

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          {...scrollRevealProps()}
        >
          <span className="status-dot" />
          KISHAN VERMA <span className="eyebrow-divider">/</span> APP &amp; WEB DEVELOPER
        </motion.p>
        <motion.h1
          className="hero-title"
          aria-label="I build digital experiences."
          variants={titleVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.span className="title-line" variants={lineVariants} aria-hidden="true">
            <CascadeWord text="I" /> <CascadeWord text="build" />
          </motion.span>
          <motion.span className="title-line hero-title-accent" variants={lineVariants} aria-hidden="true">
            <CascadeWord text="digital" />
          </motion.span>
          <motion.span className="title-line" variants={lineVariants} aria-hidden="true">
            <CascadeWord text="experiences." />
          </motion.span>
        </motion.h1>
        <motion.p
          className="hero-description"
          {...scrollRevealProps(0.08)}
        >
          I build polished, responsive apps and websites with clear interfaces, reliable functionality, and careful attention to detail.
        </motion.p>
        <motion.div
          className="hero-code-line"
          {...scrollRevealProps(0.12)}
        >
          <span className="code-prompt">PORTFOLIO STACK</span>
          <code>React · Vite · Framer Motion</code>
        </motion.div>
        <motion.div
          className="hero-actions"
          {...scrollRevealProps(0.16)}
        >
          <a className="button button-primary" href="#work">
            View selected work <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#about">
            About me <span aria-hidden="true">↓</span>
          </a>
        </motion.div>
        <motion.div className="hero-index" {...scrollRevealProps(0.2)}>
          <motion.span {...scrollRevealProps()}>03 LIVE CLIENT PROJECTS</motion.span>
          <motion.span {...scrollRevealProps(0.08)}>APP &amp; WEB DEVELOPMENT</motion.span>
        </motion.div>
      </div>

      <div
        className="hero-visual"
        ref={stageRef}
        aria-label="Interactive ID card portrait"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-glow" />
        <motion.div className="visual-signal visual-signal-top" {...scrollRevealProps(0.08)}>
          <span className="signal-pulse" />
          AVAILABLE FOR WORK
        </motion.div>
        <motion.div className="floating-pill floating-pill-react" {...scrollRevealProps(0.12)}>
          <span>REACT</span>
        </motion.div>
        <motion.div className="floating-pill floating-pill-ui" {...scrollRevealProps(0.16)}>
          <span>UI / UX</span>
        </motion.div>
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
            <motion.path id="lanyard-text-guide" d={leftStrapTextPath} fill="none" />
            <text className="lanyard-text" aria-hidden="true">
              <textPath href="#lanyard-text-guide" startOffset="9%" textLength="112" lengthAdjust="spacingAndGlyphs">
                CodeShalaByKMFL
              </textPath>
            </text>
          </svg>
          <motion.article
            className="id-card"
            drag
            dragConstraints={stageRef}
            dragElastic={0.25}
            dragMomentum={false}
            dragSnapToOrigin
            onDragStart={handleDragStart}
            whileDrag={{ scale: 1.035 }}
            style={{
              x: cardX,
              y: cardY,
              rotateZ,
              rotateX,
              rotateY,
            }}
            aria-label="Grab and drag to pull the ID card"
          >
            <div className="badge-clip">
              <span />
            </div>
            <motion.div className="id-card-topline" {...scrollRevealProps()}>
              <span className="id-brand"><i /> K.V / DIGITAL</span>
              <span className="id-edition">PORTFOLIO · 2026</span>
            </motion.div>
            <div className="portrait-frame">
              <img src={portrait} alt="Kishan Verma" />
              <motion.span className="portrait-label" {...scrollRevealProps(0.04)}>01 / CREATOR</motion.span>
            </div>
            <div className="id-card-info">
              <motion.p className="id-caption" {...scrollRevealProps()}>HELLO, I’M</motion.p>
              <motion.h2 {...scrollRevealProps(0.04)}>Kishan<br />Verma<span>.</span></motion.h2>
              <motion.p className="id-role" {...scrollRevealProps(0.08)}>APP &amp; WEB DEVELOPER</motion.p>
            </div>
            <motion.div className="id-card-bottom" {...scrollRevealProps(0.08)}>
              <span>DESIGN MINDS.<br />BUILD WITH PURPOSE.</span>
              <div className="id-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </motion.div>
          </motion.article>
        </motion.div>
        <motion.div className="visual-coordinate" {...scrollRevealProps(0.12)}>IDEA&nbsp; → &nbsp;INTERFACE&nbsp; → &nbsp;IMPACT</motion.div>
      </div>

      <motion.a className="scroll-cue" href="#work" {...scrollRevealProps(0.12)}>
        <span className="scroll-cue-line" />
        SCROLL TO EXPLORE
      </motion.a>
    </section>
  );
}
