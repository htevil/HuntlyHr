import React from 'react';

export default function Advantage() {
  return (
    <section className="advantage" id="advantage">
        <div className="container">
            <div className="section-header text-center">
                <h2>Why HuntlyHR</h2>
            </div>
            <div className="comparison-table reveal">
                <div className="table-header">
                    <div className="col">Metric</div>
                    <div className="col text-muted">Traditional Agencies</div>
                    <div className="col highlight-col">HuntlyHR</div>
                </div>
                <div className="table-row">
                    <div className="col font-medium">Sourcing Speed</div>
                    <div className="col text-muted">2-3 Weeks</div>
                    <div className="col highlight-col font-bold">48-72 Hours (AI Assisted)</div>
                </div>
                <div className="table-row">
                    <div className="col font-medium">Screening Method</div>
                    <div className="col text-muted">Keyword Matching</div>
                    <div className="col highlight-col font-bold">Predictive Analytics + Behavioral</div>
                </div>
                <div className="table-row">
                    <div className="col font-medium">Retention Rate</div>
                    <div className="col text-muted">65% (1st Year)</div>
                    <div className="col highlight-col font-bold">94% (1st Year)</div>
                </div>
                <div className="table-row">
                    <div className="col font-medium">Diversity Focus</div>
                    <div className="col text-muted">Reactive</div>
                    <div className="col highlight-col font-bold">Proactive Bias Mitigation</div>
                </div>
            </div>
        </div>
    </section>
  );
}
