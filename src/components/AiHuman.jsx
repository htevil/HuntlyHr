import React from 'react';
import { CheckCircle, Cpu, Users, Star, ArrowDown } from 'lucide-react';

export default function AiHuman() {
  return (
    <section className="ai-human bg-light" id="ai-human">
        <div className="container">
            <div className="split-layout">
                <div className="split-content reveal">
                    <h2>The perfect synergy of <span className="text-gradient">Algorithms</span> & <span className="magenta">Empathy</span></h2>
                    <p>We don't replace humans with AI. We augment our expert consultants with powerful intelligence tools.</p>
                    <ul className="feature-list">
                        <li><CheckCircle className="teal-icon" size={24} /> AI processes 10,000+ profiles in seconds.</li>
                        <li><CheckCircle className="magenta-icon" size={24} /> Humans assess emotional intelligence and grit.</li>
                        <li><CheckCircle className="teal-icon" size={24} /> Algorithms predict candidate flight risks.</li>
                        <li><CheckCircle className="magenta-icon" size={24} /> Consultants negotiate complex compensation packages.</li>
                    </ul>
                </div>
                <div className="split-visual reveal">
                    <div className="layered-visual">
                        <div className="layer layer-1 glass-card">
                            <div className="layer-icon teal"><Cpu size={24} /></div>
                            <div className="layer-text">
                                <strong>AI Intelligence</strong>
                                <span>Speed, Scale, Data Processing</span>
                            </div>
                        </div>
                        <div className="layer-connector">
                            <ArrowDown className="animated-arrow" size={24} />
                        </div>
                        <div className="layer layer-2 glass-card">
                            <div className="layer-icon magenta"><Users size={24} /></div>
                            <div className="layer-text">
                                <strong>Human Expertise</strong>
                                <span>Judgment, Empathy, Culture Fit</span>
                            </div>
                        </div>
                        <div className="layer-connector">
                            <ArrowDown className="animated-arrow" size={24} />
                        </div>
                        <div className="layer layer-3 glass-card active-layer">
                            <div className="layer-icon navy"><Star size={24} /></div>
                            <div className="layer-text">
                                <strong>HuntlyHR</strong>
                                <span>Smarter, Faster Hiring</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
