import CampaignPlanner from './components/CampaignPlanner';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 18V6M4 18H20M8 14L12 10L15 13L20 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="brand-name">AI Marketing Manager</div>
              <div className="brand-tag">Campaign Strategy Studio</div>
            </div>
          </div>

          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>Multi-Agent Workflow</span>
          </div>
        </div>
      </header>

      <main className="app-container">
        <div className="page-header">
          <div className="page-eyebrow">Autonomous Strategy &amp; Execution</div>
          <h1 className="page-title">Plan, draft, and optimize campaigns in one workspace</h1>
          <p className="page-subtitle">
            Move from market positioning to a channel-ready content calendar and ROI optimization plan with human-in-the-loop approval.
          </p>
        </div>

        <CampaignPlanner />
      </main>
    </div>
  );
}

export default App;
