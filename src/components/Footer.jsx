import React from 'react';
import { Mail, Phone, Linkedin, ArrowRight } from 'lucide-react';
import logo from '../../logo.png';

export default function Footer({ onOpenCareers }) {
  return (
    <footer className="modern-footer">
        <div className="container">
            <div className="footer-grid">
                <div className="footer-brand">
                    <a href="#" className="logo">
                        <img src={logo} alt="HuntlyHR Logo" className="logo-img footer-logo" />
                    </a>
                    <p className="footer-tagline">AI-Assisted Hiring. Human-Led Decisions. <br/> Empowering the future of enterprise talent acquisition.</p>
                    
                    <div className="social-links">
                        <a href="https://linkedin.com/company/huntlyhr" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-icon">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
                
                <div className="footer-contact">
                    <h4 className="footer-heading">Get in Touch</h4>
                    <ul className="contact-list">
                        <li>
                            <a href="mailto:hello@huntlyhr.com" className="contact-link">
                                <div className="icon-wrapper"><Mail size={16} /></div>
                                <span>hello@huntlyhr.com</span>
                            </a>
                        </li>
                        <li>
                            <a href="tel:+910000000000" className="contact-link">
                                <div className="icon-wrapper"><Phone size={16} /></div>
                                <span>+91 XXXXX XXXXX</span>
                            </a>
                        </li>
                    </ul>
                    
                    <div className="footer-careers">
                        <h4 className="footer-heading">Join Our Team</h4>
                        <p>We're always looking for talented individuals.</p>
                        <button onClick={onOpenCareers} className="btn-career">
                            View Careers <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>&copy; {new Date().getFullYear()} HuntlyHR. All rights reserved.</p>
                    <div className="legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Decorative background element */}
        <div className="footer-glow"></div>
    </footer>
  );
}
