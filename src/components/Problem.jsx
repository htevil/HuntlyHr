import React from 'react';

export default function Problem() {
  return (
    <section className="problem" id="problem">
        <div className="container">
            <div className="section-header text-center">
                <h2>Problems We Solve</h2>
                <p>Traditional recruitment is failing modern enterprises. The cost of standing still is too high.</p>
            </div>
            <div className="metrics-grid">
                <div className="metric-card reveal">
                    <div className="metric-value magenta">42+</div>
                    <div className="metric-label">Days to Hire</div>
                    <p>Average time wasted in inefficient screening and disjointed processes.</p>
                </div>
                <div className="metric-card reveal">
                    <div className="metric-value teal">30%</div>
                    <div className="metric-label">Cost of Bad Hire</div>
                    <p>First-year earnings lost when placing the wrong cultural or technical fit.</p>
                </div>
                <div className="metric-card reveal">
                    <div className="metric-value navy">28%</div>
                    <div className="metric-label">Offer Drop-offs</div>
                    <p>Top talent lost to competitors due to slow decision making.</p>
                </div>
                <div className="metric-card reveal">
                    <div className="metric-value gradient">∞</div>
                    <div className="metric-label">Hidden Costs</div>
                    <p>Team burnout, project delays, and compromised quality of product.</p>
                </div>
            </div>
        </div>
    </section>
  );
}
