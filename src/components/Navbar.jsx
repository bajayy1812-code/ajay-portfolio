import { useState, useEffect } from 'react';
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
          <button
            onClick={() => scrollTo('#home')}
            className="font-display font-bold text-lg text-text-primary tracking-tight hover:text-accent transition-colors duration-200"
          >
            AJAY B<span className="text-accent">.</span>
          </button>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
              >
                {link.label}
              </button>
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
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-primary text-xs px-4 py-2"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cream-dark transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center gap-6 sm:gap-8 px-6 transition-all duration-300 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => scrollTo(link.href)}
            className={`text-2xl font-display font-semibold transition-colors ${
              activeSection === link.href.replace('#', '')
                ? 'text-accent'
                : 'text-text-primary hover:text-accent'
            }`}
          >
            {link.label}
          </button>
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
          <button
            onClick={() => scrollTo('#contact')}
            className="btn-primary"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </>
  );
}

