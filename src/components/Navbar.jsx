import { motion } from "framer-motion";

const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <nav className="navbar section-shell" aria-label="Main navigation">
      <motion.a className="wordmark" href="#home" aria-label="Kishan Verma, home" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        K<span>V</span><i>.</i>
      </motion.a>
      <div className="nav-links">
        {links.map((link, index) => (
          <motion.a key={link.href} href={link.href} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.06 * (index + 1) }}>
            {link.label}
          </motion.a>
        ))}
        <motion.a className="nav-contact" href="#contact" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.24 }}>Let’s talk <span aria-hidden="true">↗</span></motion.a>
      </div>
    </nav>
  );
}
