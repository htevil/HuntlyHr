import React from 'react';

export default function Services() {
  return (
    <section className="services" id="services">
        <div className="container">
            <div className="section-header">
                <h2>Our Services</h2>
                <p>Comprehensive hiring solutions for growing organizations.</p>
            </div>
            <div className="bento-grid">
                <div className="bento-card glass-card reveal" style={{ background: 'var(--c-navy)', color: 'var(--c-white)' }}>
                    <h3 style={{ color: 'var(--c-white)' }}>End-to-End Talent Acquisition</h3>
                    <p style={{ color: 'rgba(255,255,255,0.8)' }}>Complete hiring lifecycle management from sourcing to onboarding, ensuring quality talent and faster closures.</p>
                </div>
                <div className="bento-card glass-card reveal">
                    <h3>Psycho Profiling for Mid & Senior-Level Roles</h3>
                    <p>Behavioral and leadership assessment to evaluate mindset, cultural fit, and decision-making capability.</p>
                </div>
                <div className="bento-card glass-card reveal">
                    <h3>Onboarding Assessment & Post-Joining Feedback</h3>
                    <p>Structured onboarding review and early-stage feedback to improve engagement and reduce attrition.</p>
                </div>
            </div>
        </div>
    </section>
  );
}
