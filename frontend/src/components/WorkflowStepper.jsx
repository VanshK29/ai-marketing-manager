export default function WorkflowStepper({ hasPlan, hasContent, hasOptimize }) {
  const steps = [
    {
      num: 1,
      label: 'Campaign Strategy',
      desc: 'Market & competitor brief',
      status: hasPlan ? 'done' : 'active',
    },
    {
      num: 2,
      label: 'Content Calendar',
      desc: 'Channel drafts & schedule',
      status: hasContent ? 'done' : hasPlan ? 'active' : 'pending',
    },
    {
      num: 3,
      label: 'Optimization & ROI',
      desc: 'Benchmarks & action plan',
      status: hasOptimize ? 'done' : hasContent ? 'active' : 'pending',
    },
  ];

  return (
    <nav aria-label="Campaign workflow progress" className="stepper">
      {steps.map((step) => (
        <div
          key={step.num}
          className={`step-item ${step.status}`}
          aria-current={step.status === 'active' ? 'step' : undefined}
        >
          <span className="step-num" aria-hidden="true">
            {step.status === 'done' ? (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.3 4.3L6.5 11.1L2.7 7.3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              step.num
            )}
          </span>
          <div>
            <div className="step-label">
              {step.label}
              <span className="sr-only"> ({step.status})</span>
            </div>
            <div className="step-desc">{step.desc}</div>
          </div>
        </div>
      ))}
    </nav>
  );
}
