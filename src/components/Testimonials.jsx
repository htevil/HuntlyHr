import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="testimonials">
        <div className="container">
            <div className="section-header text-center">
                <h2>Why Enterprises Choose HuntlyHR</h2>
            </div>
            <div className="testimonial-grid">
                <div className="testimonial-card glass-card reveal">
                    <div className="stars">
                        <Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" />
                    </div>
                    <p>"HuntlyHR transformed our hiring. Their AI mapping found candidates we never would have seen, and their consultants closed them brilliantly."</p>
                    <div className="author">
                        <div className="avatar"></div>
                        <div>
                            <strong>VP of Engineering</strong>
                            <span>Series C Fintech</span>
                        </div>
                    </div>
                </div>
                <div className="testimonial-card glass-card reveal">
                    <div className="stars">
                        <Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" />
                    </div>
                    <p>"The fastest time-to-hire we've ever experienced, without compromising an inch on the quality or cultural alignment of the talent."</p>
                    <div className="author">
                        <div className="avatar"></div>
                        <div>
                            <strong>Chief People Officer</strong>
                            <span>Global SaaS Enterprise</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
