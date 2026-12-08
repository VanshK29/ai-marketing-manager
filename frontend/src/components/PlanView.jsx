import { useState } from 'react';

export default function PlanView({ plan, showApprovalGate, onApprove, contentLoading }) {
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  const isStructured = plan && !plan.raw_output && (plan.campaign_name || plan.target_audience);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(plan, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="surface-card" aria-labelledby="plan-heading">
      <div className="card-header">
        <div>
          <h2 id="plan-heading" className="card-title">
            {isStructured ? plan.campaign_name : 'Generated Campaign Plan'}
          </h2>
          <p className="card-subtitle">
            Strategic positioning, messaging pillars, channels, and budget allocation.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy JSON'}
          </button>
          {isStructured && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowRaw((prev) => !prev)}
            >
              {showRaw ? 'Structured View' : 'Raw JSON'}
            </button>
          )}
        </div>
      </div>

      {showRaw || !isStructured ? (
        <pre className="raw-pre">{plan.raw_output || JSON.stringify(plan, null, 2)}</pre>
      ) : (
        <>
          <div className="plan-overview-grid">
            <div className="metric-tile">
              <div className="metric-label">Target Audience</div>
              <div className="metric-value">{plan.target_audience || 'Not specified'}</div>
            </div>
            <div className="metric-tile">
              <div className="metric-label">Timeline</div>
              <div className="metric-value">{plan.timeline || 'Not specified'}</div>
            </div>
            <div className="metric-tile">
              <div className="metric-label">Budget Allocation</div>
              <div className="metric-value">{plan.budget_allocation || 'Not specified'}</div>
            </div>
          </div>

          <div className="split-grid">
            <div className="detail-box">
              <h3>Key Messages</h3>
              {Array.isArray(plan.key_messages) && plan.key_messages.length > 0 ? (
                <ul className="message-list">
                  {plan.key_messages.map((msg, idx) => (
                    <li key={idx}>
                      <span className="message-index">0{idx + 1}</span>
                      <span>{msg}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="card-subtitle">No key messages listed.</p>
              )}
            </div>

            <div className="detail-box">
              <h3>Recommended Channels</h3>
              {Array.isArray(plan.channels) && plan.channels.length > 0 ? (
                <div className="pill-list">
                  {plan.channels.map((channel, idx) => (
                    <span key={idx} className="channel-pill">
                      {channel}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="card-subtitle">No channels listed.</p>
              )}
            </div>
          </div>
        </>
      )}

      {showApprovalGate && (
        <div className="gate-banner" role="region" aria-label="Human approval required">
          <div>
            <h3 className="gate-title">Human Approval Required</h3>
            <p className="gate-desc">
              Review the campaign plan above. Once approved, the Content Strategist agent will draft a channel-by-channel content calendar.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onApprove}
            disabled={contentLoading}
          >
            {contentLoading && <span className="loading-spinner" aria-hidden="true" />}
            {contentLoading ? 'Strategizing Content...' : 'Approve & Generate Content'}
          </button>
        </div>
      )}
    </section>
  );
}
