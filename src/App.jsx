import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import BuildProcess from "./components/BuildProcess";
import ScrollReveal from "./components/ScrollReveal";
import NetworkBackground from "./components/NetworkBackground";

export default function App() {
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
            <p className="eyebrow"><span className="section-number">04</span> HAVE A PROJECT IN MIND?</p>
            <h2>Let’s build<br /><span>something good.</span></h2>
          </div>
          <div className="footer-cta">
            <a className="button button-primary" href="https://github.com/KIS566" target="_blank" rel="noopener noreferrer">
              Find me on GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="footer-top-link" href="#home">BACK TO TOP <span aria-hidden="true">↑</span></a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} KISHAN VERMA</span>
            <span>DESIGNED WITH INTENTION · BUILT WITH CARE</span>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}