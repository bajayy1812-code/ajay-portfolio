import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Education', href: '#education' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggle.current?.focus();
    };

    document.body.classList.add('menu-open');
    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('menu-open');
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-warm-gray/50 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="font-display font-bold text-lg text-text-primary tracking-tight hover:text-accent transition-colors duration-200"
          >
            AJAY B<span className="text-accent">.</span>
          </a>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
                className={`nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={personalInfo.resume}
              download={personalInfo.resumeFilename}
              className="btn-secondary text-xs px-4 py-2"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="btn-primary text-xs px-4 py-2"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cream-dark transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuToggle}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!menuOpen}
        className={`fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center gap-6 sm:gap-8 px-6 transition-all duration-300 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
            className={`text-2xl font-display font-semibold transition-colors ${
              activeSection === link.href.replace('#', '')
                ? 'text-accent'
                : 'text-text-primary hover:text-accent'
            }`}
          >
            {link.label}
          </a>
        ))}
        <div className="flex gap-3 mt-4">
          <a
            href={personalInfo.resume}
            download={personalInfo.resumeFilename}
            className="btn-secondary"
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </a>
          <a
            href="#contact" onClick={() => setMenuOpen(false)}
            className="btn-primary"
          >
            Let's Talk
          </a>
        </div>
      </nav>
    </>
  );
}
