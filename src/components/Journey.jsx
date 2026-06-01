import React from 'react';

export default function Journey() {
  return (
    <section className="journey">
        <div className="container">
            <div className="section-header text-center">
                <h2>The Candidate Experience</h2>
                <p>We treat your candidates with the same premium care as your clients.</p>
            </div>
            <div className="journey-cards">
                <div className="journey-card reveal">
                    <div className="step-num">01</div>
                    <h4>Transparent Communication</h4>
                    <p>Clear timelines, honest feedback, and no black holes.</p>
                </div>
                <div className="journey-card reveal">
                    <div className="step-num">02</div>
                    <h4>Respectful Assessment</h4>
                    <p>Relevant interviews that value candidate time.</p>
                </div>
                <div className="journey-card reveal">
                    <div className="step-num">03</div>
                    <h4>Career Advisory</h4>
                    <p>Acting as long-term advisors, not just transactional recruiters.</p>
                </div>
            </div>
        </div>
    </section>
  );
}
