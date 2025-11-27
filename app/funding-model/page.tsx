
export default function FundingModelPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-surface-900">Sustainable Funding Model</h1>
      <div className="glass p-6 rounded-2xl space-y-4">
        <div className="type-title">Revenue Streams</div>
        <ul className="list-disc pl-6 text-surface-700 space-y-2">
          <li>Featured Listings: stakeholders pay to boost visibility of opportunities.</li>
          <li>Verified Employer Badges: subscription for vetted organizations.</li>
          <li>Analytics Dashboard: paid access to talent funnels and reports.</li>
          <li>Sponsorships: branded skills programs and community initiatives.</li>
          <li>API Access: programmatic posting and insights for partners.</li>
        </ul>
        <div className="type-title">Cost Controls</div>
        <ul className="list-disc pl-6 text-surface-700 space-y-2">
          <li>Serverless and edge-first infra to scale with demand.</li>
          <li>Open-source components and managed auth/storage.</li>
        </ul>
      </div>
    </div>
  );
}
