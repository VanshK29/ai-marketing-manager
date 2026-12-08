const PRESETS = [
  {
    label: 'Eco-friendly footwear',
    industry: 'Eco-friendly footwear',
    focus: 'Summer launch targeting Gen-Z',
  },
  {
    label: 'B2B SaaS analytics',
    industry: 'B2B SaaS analytics platform',
    focus: 'Product-led growth for mid-market teams',
  },
  {
    label: 'Specialty coffee',
    industry: 'Specialty coffee roaster',
    focus: 'Monthly subscription retention & referrals',
  },
];

export default function CampaignForm({
  industry,
  campaignFocus,
  onIndustryChange,
  onFocusChange,
  onSubmit,
  loading,
  disabled,
}) {
  const applyPreset = (preset) => {
    onIndustryChange(preset.industry);
    onFocusChange(preset.focus);
  };

  return (
    <section className="surface-card" aria-labelledby="strategy-heading">
      <div className="card-header">
        <div>
          <h2 id="strategy-heading" className="card-title">
            1. Campaign Brief
          </h2>
          <p className="card-subtitle">
            Define your industry and campaign objective. The Marketing Strategist agent will build a structured plan.
          </p>
        </div>
      </div>

      <div className="presets-row" aria-label="Example briefs">
        <span className="presets-label">Try an example:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="preset-chip"
            onClick={() => applyPreset(preset)}
            disabled={disabled}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="industry-input" className="form-label">
              Industry or Product Category
            </label>
            <input
              id="industry-input"
              type="text"
              className="input-field"
              placeholder="e.g. Eco-friendly footwear"
              value={industry}
              onChange={(e) => onIndustryChange(e.target.value)}
              disabled={disabled}
              required
            />
            <span className="form-hint">Used for market trends and competitor positioning.</span>
          </div>

          <div className="form-group">
            <label htmlFor="focus-input" className="form-label">
              Campaign Focus & Goal
            </label>
            <input
              id="focus-input"
              type="text"
              className="input-field"
              placeholder="e.g. Summer launch targeting Gen-Z"
              value={campaignFocus}
              onChange={(e) => onFocusChange(e.target.value)}
              disabled={disabled}
              required
            />
            <span className="form-hint">Include target audience, season, or primary KPI.</span>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={disabled}>
          {loading && <span className="loading-spinner" aria-hidden="true" />}
          {loading ? 'Agents are researching...' : 'Generate Campaign Plan'}
        </button>
      </form>
    </section>
  );
}
