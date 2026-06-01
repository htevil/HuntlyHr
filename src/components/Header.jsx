import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import logo from '../../logo.png';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll Spy for active highlighting
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
             top: offsetPosition,
             behavior: "smooth"
        });
    }
  };

  return (
    <header className={`glass-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
            <a href="#home" className="logo" onClick={(e) => handleLinkClick(e, '#home')}>
                <img src={logo} alt="HuntlyHR Logo" className="logo-img" />
            </a>
            <div className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <Menu size={28} />
            </div>
            <nav className={`desktop-nav nav-links ${isMobileMenuOpen ? 'show' : ''}`}>
                <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={(e) => handleLinkClick(e, '#about')}>About Us</a>
                <a href="#problem" className={activeSection === 'problem' ? 'active' : ''} onClick={(e) => handleLinkClick(e, '#problem')}>Problems</a>
                <a href="#advantage" className={activeSection === 'advantage' ? 'active' : ''} onClick={(e) => handleLinkClick(e, '#advantage')}>Why HuntlyHR?</a>
                <a href="#services" className={activeSection === 'services' ? 'active' : ''} onClick={(e) => handleLinkClick(e, '#services')}>Services</a>
                <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={(e) => handleLinkClick(e, '#contact')}>Contact</a>
                <a href="#contact" className="btn btn-primary mobile-book-btn" onClick={(e) => handleLinkClick(e, '#contact')}>Book Consultation</a>
            </nav>
            <div className="header-actions">
                <a href="#contact" className="btn btn-primary" onClick={(e) => handleLinkClick(e, '#contact')}>Book Consultation</a>
            </div>
        </div>
    </header>
  );
}
