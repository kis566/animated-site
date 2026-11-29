const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <nav className="navbar section-shell" aria-label="Main navigation">
      <a className="wordmark" href="#home" aria-label="Kishan Verma, home">
        K<span>V</span><i>.</i>
      </a>
      <div className="nav-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
  );
}
