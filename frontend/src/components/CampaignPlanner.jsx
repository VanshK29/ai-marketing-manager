import { useState } from 'react';
import WorkflowStepper from './WorkflowStepper';
import CampaignForm from './CampaignForm';
import PlanView from './PlanView';
import ContentCalendarView from './ContentCalendarView';
import OptimizationView from './OptimizationView';

const API_URL = 'http://localhost:8000/api';

function LoadingSkeleton({ label }) {
  return (
    <div className="surface-card" role="status" aria-busy="true" aria-label={label}>
      <p className="card-subtitle">{label}</p>
      <div className="skeleton-stack">
        <div className="skeleton-line" style={{ width: '45%' }} />
        <div className="skeleton-line" style={{ width: '90%' }} />
        <div className="skeleton-line" style={{ width: '75%' }} />
      </div>
    </div>
  );
}

export default function CampaignPlanner() {
  const [industry, setIndustry] = useState('');
  const [campaignFocus, setCampaignFocus] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);
  const [contentLoading, setContentLoading] = useState(false);
  const [contentPlan, setContentPlan] = useState(null);
  const [optimizeLoading, setOptimizeLoading] = useState(false);
  const [optimizeReport, setOptimizeReport] = useState(null);

  const generatePlan = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);
    setContentPlan(null);
    setOptimizeReport(null);
    try {
      const res = await fetch(`${API_URL}/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, campaign_focus: campaignFocus }),
      });
      if (!res.ok) throw new Error('Failed to generate campaign plan');
      const data = await res.json();
      setPlan(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateContent = async () => {
    setContentLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaign_plan: plan }),
      });
      if (!res.ok) throw new Error('Failed to generate content calendar');
      const data = await res.json();
      setContentPlan(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setContentLoading(false);
    }
  };

  const generateOptimization = async () => {
    setOptimizeLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaign_name: plan?.campaign_name || campaignFocus || 'Marketing Campaign',
        }),
      });
      if (!res.ok) throw new Error('Failed to generate optimization report');
      const data = await res.json();
      setOptimizeReport(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setOptimizeLoading(false);
    }
  };

  return (
    <div>
      <WorkflowStepper
        hasPlan={Boolean(plan)}
        hasContent={Boolean(contentPlan)}
        hasOptimize={Boolean(optimizeReport)}
      />

      <CampaignForm
        industry={industry}
        campaignFocus={campaignFocus}
        onIndustryChange={setIndustry}
        onFocusChange={setCampaignFocus}
        onSubmit={generatePlan}
        loading={loading}
        disabled={loading || contentLoading || optimizeLoading}
      />

      {error && (
        <div className="alert-error" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {loading && (
        <LoadingSkeleton label="Marketing Strategist agent is researching your market and drafting a campaign plan..." />
      )}

      {plan && (
        <PlanView
          plan={plan}
          showApprovalGate={!contentPlan}
          onApprove={generateContent}
          contentLoading={contentLoading}
        />
      )}

      {contentLoading && (
        <LoadingSkeleton label="Content Strategist agent is building your channel content calendar..." />
      )}

      {contentPlan && (
        <ContentCalendarView
          contentPlan={contentPlan}
          showOptimizeGate={!optimizeReport}
          onOptimize={generateOptimization}
          optimizeLoading={optimizeLoading}
        />
      )}

      {optimizeLoading && (
        <LoadingSkeleton label="Optimization Advisor agent is benchmarking KPIs and preparing recommendations..." />
      )}

      {optimizeReport && <OptimizationView optimizeReport={optimizeReport} />}
    </div>
  );
}
