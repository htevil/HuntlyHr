import React from 'react';
import { ArrowRight, User, UserCheck, Zap, Target } from 'lucide-react';

export default function Hero() {
  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="hero" id="home">
        <div className="container hero-container">
            <div className="hero-content">
                <div className="badge">Enterprise Talent Intelligence</div>
                <h1>The Future of <span className="text-gradient">Strategic Hiring</span></h1>
                <h2>AI-Assisted Hiring. Human-Led Decisions.</h2>
                <p className="hero-desc">We combine predictive artificial intelligence with elite human intuition to build world-class teams for the world's most ambitious companies.</p>
                <div className="hero-buttons">
                    <a href="#contact" className="btn btn-primary" onClick={(e) => handleLinkClick(e, '#contact')}>Book Consultation</a>
                    <a href="#contact" className="btn btn-secondary" onClick={(e) => handleLinkClick(e, '#contact')}>Hire Smarter Today <ArrowRight size={20} /></a>
                </div>
            </div>
            <div className="hero-visual">
                <div className="dashboard-mockup glass-card">
                    <div className="dash-header">
                        <div className="dash-dot red"></div>
                        <div className="dash-dot yellow"></div>
                        <div className="dash-dot green"></div>
                    </div>
                    <div className="dash-body">
                        <div className="ai-scanning-bar"></div>
                        
                        <div className="talent-card card-1">
                            <div className="t-avatar"><User size={20} /></div>
                            <div className="t-info">
                                <div className="t-name">Senior Engineer</div>
                                <div className="t-stats">
                                    <div className="t-match teal">98% Match</div>
                                    <div className="t-skill">Python, AI</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="talent-card card-2">
                            <div className="t-avatar"><UserCheck size={20} /></div>
                            <div className="t-info">
                                <div className="t-name">Product Lead</div>
                                <div className="t-stats">
                                    <div className="t-match magenta">Culture Fit</div>
                                    <div className="t-skill">Strategy, B2B</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="dash-graph">
                            <div className="bar bar-1"></div>
                            <div className="bar bar-2"></div>
                            <div className="bar bar-3"></div>
                            <div className="bar bar-4"></div>
                            <div className="bar bar-5"></div>
                        </div>
                    </div>
                </div>
                
                <div className="float-element float-1 glass-card"><Zap size={16} className="teal-icon" /> <span>Processing</span></div>
                <div className="float-element float-2 glass-card"><Target size={16} className="magenta-icon" /> <span>Found</span></div>
            </div>
        </div>
    </section>
  );
}
