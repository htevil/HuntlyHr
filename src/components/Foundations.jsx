import React from 'react';
import { UserCheck, Heart, Target, TrendingUp, Cpu, ShieldCheck } from 'lucide-react';

export default function Foundations() {
  return (
    <section className="foundations bg-light">
        <div className="container">
            <div className="section-header">
                <h2>HuntlyHR Foundations</h2>
                <p>The core pillars that make our methodology exceptionally effective.</p>
            </div>
            <div className="foundations-grid">
                <div className="foundation-card glass-card reveal">
                    <UserCheck className="magenta-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Human Expertise</h3>
                    <p>Seasoned consultants who understand nuance, motivation, and potential beyond a resume.</p>
                </div>
                <div className="foundation-card glass-card reveal">
                    <Heart className="teal-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Cultural Fit</h3>
                    <p>Deep psychological profiling to ensure candidates align with your core enterprise values.</p>
                </div>
                <div className="foundation-card glass-card reveal">
                    <Target className="navy-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Strategic Consulting</h3>
                    <p>We advise on organizational design, compensation strategies, and market mapping.</p>
                </div>
                <div className="foundation-card glass-card reveal">
                    <TrendingUp className="magenta-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Growth Partner</h3>
                    <p>We scale as you scale, moving seamlessly from targeted search to volume hiring.</p>
                </div>
                <div className="foundation-card glass-card reveal">
                    <Cpu className="teal-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>AI Powered</h3>
                    <p>Proprietary algorithms that source, screen, and rank talent with unprecedented speed.</p>
                </div>
                <div className="foundation-card glass-card reveal">
                    <ShieldCheck className="navy-icon" size={32} style={{ marginBottom: '1.5rem' }} />
                    <h3>Accountability</h3>
                    <p>Transparent metrics, real-time dashboards, and guaranteed placement periods.</p>
                </div>
            </div>
        </div>
    </section>
  );
}
