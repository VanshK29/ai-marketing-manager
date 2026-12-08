import { useState } from 'react';

function renderReportLines(text) {
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-ul`}>
          {listItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    if (line.startsWith('#')) {
      flushList(`h-${idx}`);
      elements.push(<h4 key={`h-${idx}`}>{line.replace(/^#+\s*/, '')}</h4>);
    } else if (/^[-*•]\s+/.test(line)) {
      listItems.push(line.replace(/^[-*•]\s+/, '').replace(/\*\*/g, ''));
    } else {
      flushList(`p-${idx}`);
      elements.push(<p key={`p-${idx}`}>{line.replace(/\*\*/g, '')}</p>);
    }
  });

  flushList('end');
  return elements;
}

export default function OptimizationView({ optimizeReport }) {
  const [showRaw, setShowRaw] = useState(false);
  const [copied, setCopied] = useState(false);

  const reportText =
    typeof optimizeReport?.optimization_report === 'string'
      ? optimizeReport.optimization_report
      : JSON.stringify(optimizeReport, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="surface-card" aria-labelledby="optimize-heading">
      <div className="card-header">
        <div>
          <h2 id="optimize-heading" className="card-title">
            3. Optimization & Performance Report
          </h2>
          <p className="card-subtitle">
            Industry benchmarks, projected performance gaps, and prioritized action items.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy Report'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowRaw((prev) => !prev)}
          >
            {showRaw ? 'Formatted View' : 'Raw Text'}
          </button>
        </div>
      </div>

      {showRaw ? (
        <pre className="raw-pre">{reportText}</pre>
      ) : (
        <div className="report-prose">{renderReportLines(reportText)}</div>
      )}
    </section>
  );
}
