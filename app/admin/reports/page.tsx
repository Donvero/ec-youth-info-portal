
'use client';

import { useEffect, useState } from 'react';

export default function ReportsPage() {
  const [stats, setStats] = useState<Record<string, number>>({});
  useEffect(() => {
    fetch('/api/opportunities/stats').then(r => r.json()).then(setStats).catch(() => {});
  }, []);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-surface-900">Reports</h1>
      <div className="glass p-4 rounded-2xl">
        <h2 className="font-semibold mb-3">Opportunities by Type</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(stats).map(([k,v]) => (
            <div key={k} className="glass-solid p-3 rounded-xl">
              <div className="text-sm text-surface-500">{k}</div>
              <div className="text-xl font-bold">{v}</div>
            </div>
          ))}
        </div>
      </div>
      <a className="btn-secondary inline-flex" href="/api/reports/opportunities">Download Opportunities CSV</a>
    </div>
  );
}
