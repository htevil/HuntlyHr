import React from 'react';

export default function Workflow() {
  return (
    <section className="workflow" id="workflow">
        <div className="container">
            <div className="section-header text-center">
                <h2>Our 7-Step Workflow</h2>
                <p>A meticulous, data-driven approach to securing top talent.</p>
            </div>
            <div className="timeline">
                <div className="timeline-item reveal">
                    <div className="timeline-dot">1</div>
                    <div className="timeline-content glass-card">
                        <h3>Discovery & Alignment</h3>
                        <p>Deep-dive into your company culture, technical requirements, and strategic goals.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">2</div>
                    <div className="timeline-content glass-card">
                        <h3>AI-Assisted Market Mapping</h3>
                        <p>Our algorithms scan global talent pools to identify passive and active candidates.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">3</div>
                    <div className="timeline-content glass-card">
                        <h3>Targeted Outreach</h3>
                        <p>Personalized, compelling engagement by our expert human consultants.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">4</div>
                    <div className="timeline-content glass-card">
                        <h3>Rigorous Assessment</h3>
                        <p>Multi-layered vetting including technical, behavioral, and cultural evaluations.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">5</div>
                    <div className="timeline-content glass-card">
                        <h3>Client Interviews</h3>
                        <p>Seamless scheduling, preparation, and debriefing for maximum efficiency.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">6</div>
                    <div className="timeline-content glass-card">
                        <h3>Offer Management</h3>
                        <p>Strategic negotiation, expectation management, and closing.</p>
                    </div>
                </div>
                <div className="timeline-item reveal">
                    <div className="timeline-dot">7</div>
                    <div className="timeline-content glass-card">
                        <h3>Onboarding Support</h3>
                        <p>Continuous follow-up to ensure a smooth transition and long-term retention.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
