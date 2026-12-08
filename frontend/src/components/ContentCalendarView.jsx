import { useMemo, useState } from 'react';

export default function ContentCalendarView({
  contentPlan,
  showOptimizeGate,
  onOptimize,
  optimizeLoading,
}) {
  const [selectedChannel, setSelectedChannel] = useState('All');
  const [showRaw, setShowRaw] = useState(false);

  const entries = useMemo(
    () => (Array.isArray(contentPlan?.entries) ? contentPlan.entries : []),
    [contentPlan]
  );
  const isStructured = entries.length > 0;

  const channels = useMemo(() => {
    const unique = Array.from(new Set(entries.map((e) => e.channel).filter(Boolean)));
    return ['All', ...unique];
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (selectedChannel === 'All') return entries;
    return entries.filter((e) => e.channel === selectedChannel);
  }, [entries, selectedChannel]);

  return (
    <section className="surface-card" aria-labelledby="content-heading">
      <div className="card-header">
        <div>
          <h2 id="content-heading" className="card-title">
            2. Content Calendar
          </h2>
          <p className="card-subtitle">
            {isStructured
              ? `${entries.length} scheduled deliverables across ${channels.length - 1} channels.`
              : 'Generated content deliverables.'}
          </p>
        </div>
        {isStructured && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowRaw((prev) => !prev)}
          >
            {showRaw ? 'Card View' : 'Raw JSON'}
          </button>
        )}
      </div>

      {showRaw || !isStructured ? (
        <pre className="raw-pre">
          {contentPlan?.raw_output || JSON.stringify(contentPlan, null, 2)}
        </pre>
      ) : (
        <>
          {channels.length > 2 && (
            <div className="filter-bar" role="group" aria-label="Filter by channel">
              {channels.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  className={`filter-pill ${selectedChannel === ch ? 'active' : ''}`}
                  onClick={() => setSelectedChannel(ch)}
                  aria-pressed={selectedChannel === ch}
                >
                  {ch}
                </button>
              ))}
            </div>
          )}

          <div className="calendar-grid">
            {filteredEntries.map((entry, idx) => (
              <article key={idx} className="calendar-card">
                <div className="calendar-meta">
                  <span className="phase-tag">{entry.date_or_phase}</span>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <span className="channel-pill">{entry.channel}</span>
                    {entry.format && <span className="format-badge">{entry.format}</span>}
                  </div>
                </div>
                <h3 className="calendar-topic">{entry.topic}</h3>
                <div className="calendar-draft">{entry.draft_content}</div>
              </article>
            ))}
          </div>
        </>
      )}

      {showOptimizeGate && (
        <div className="gate-banner secondary" role="region" aria-label="Optimization advisory">
          <div>
            <h3 className="gate-title">3. Optimization & Analytics Advisory</h3>
            <p className="gate-desc">
              Run the Campaign Optimization Advisor agent to benchmark expected KPIs and surface 30/60/90-day improvements.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-accent"
            onClick={onOptimize}
            disabled={optimizeLoading}
          >
            {optimizeLoading && <span className="loading-spinner" aria-hidden="true" />}
            {optimizeLoading ? 'Analyzing Performance...' : 'Run Campaign Optimization'}
          </button>
        </div>
      )}
    </section>
  );
}
