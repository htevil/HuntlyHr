import React from 'react';
import { Briefcase, Target, Zap, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <section className="about" id="about">
        <div className="container">
            <div className="section-header text-center" style={{ maxWidth: '900px' }}>
                <h2>Redefining Strategic Hiring with <span className="text-gradient">AI + Human Expertise</span></h2>
                <p className="mt-3">HuntlyHR is building a smarter talent ecosystem by combining AI intelligence, industry expertise, and human-led decision-making.</p>
            </div>
            <div className="about-grid">
                <div className="about-card glass-card reveal">
                    <Briefcase className="navy-icon" size={40} />
                    <h3>Who We Are</h3>
                    <p>Strategic talent partners helping businesses build scalable teams.</p>
                </div>
                <div className="about-card glass-card reveal">
                    <Target className="teal-icon" size={40} />
                    <h3>Our Mission</h3>
                    <p>Help businesses hire the right talent, not just fill positions.</p>
                </div>
                <div className="about-card glass-card reveal">
                    <Zap className="magenta-icon" size={40} />
                    <h3>Our Approach</h3>
                    <p>Combine technology speed with human expertise.</p>
                </div>
                <div className="about-card glass-card reveal">
                    <HeartHandshake className="navy-icon" size={40} />
                    <h3>Our Difference</h3>
                    <p>Long-term partnerships over transactional recruitment.</p>
                </div>
            </div>
        </div>
    </section>
  );
}
