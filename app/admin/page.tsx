'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';
import {
  BarChart3,
  Megaphone,
  Database,
  ShieldCheck,
  Users,
  Building2,
  Upload,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  FileText,
  Sparkles,
  AlertCircle,
  ChevronRight,
  Eye,
  Download
} from 'lucide-react';
import { useState } from 'react';
import { SKILLS_GAP, ADMIN_CAMPAIGNS, SUBMISSIONS, STATS } from '@/lib/data';

// ═══════════════════════════════════════════════════════════════════════════
// METRIC CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  index
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  trend?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="bg-white border border-orange-100 shadow-dreamy-orange p-5 rounded-2xl text-center group hover:scale-[1.02] transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-orange/20 to-elidz-teal/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform text-elidz-orange">
        <Icon size={24} />
      </div>
      <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
      <div className="text-xs text-surface-500 font-medium">{label}</div>
      {trend && (
        <div className="flex items-center justify-center gap-1 mt-2 text-emerald-600 text-xs">
          <TrendingUp size={12} />
          <span>{trend}</span>
        </div>
      )}
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SKILLS GAP BAR COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function SkillsGapBar({ skill, index }: { skill: typeof SKILLS_GAP[0]; index: number }) {
  const gap = skill.demand - skill.supply;
  const gapLevel = gap > 40 ? 'critical' : gap > 20 ? 'medium' : 'low';
  const gapColors = {
    critical: { badge: 'badge-danger', text: 'High Gap' },
    medium: { badge: 'badge-warning', text: 'Medium Gap' },
    low: { badge: 'badge-success', text: 'Low Gap' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index }}
      className="glass-solid p-5 rounded-xl hover:glass-orange transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-semibold text-surface-900">{skill.skill}</span>
        <span className={gapColors[gapLevel].badge}>
          <AlertCircle size={12} />
          {gapColors[gapLevel].text}
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-surface-500 mb-1.5">
            <span>Market Demand</span>
            <span className="font-medium text-elidz-orange">{skill.demand}%</span>
          </div>
          <div className="progress-bar">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.demand}%` }}
              transition={{ duration: 1, delay: 0.2 + 0.1 * index }}
              className="progress-fill-orange"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-surface-500 mb-1.5">
            <span>Talent Supply</span>
            <span className="font-medium text-elidz-teal">{skill.supply}%</span>
          </div>
          <div className="progress-bar">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${skill.supply}%` }}
              transition={{ duration: 1, delay: 0.3 + 0.1 * index }}
              className="progress-fill-teal"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CAMPAIGN CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function CampaignCard({ campaign }: { campaign: typeof ADMIN_CAMPAIGNS[0] }) {
  const isPublished = campaign.status === 'Published';

  return (
    <div className="glass-solid p-5 rounded-xl flex items-center justify-between hover:glass-orange transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className={`
          w-10 h-10 rounded-lg flex items-center justify-center
          ${isPublished
            ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
            : 'bg-surface-100 text-surface-500 border border-surface-200'
          }
        `}>
          <Megaphone size={18} />
        </div>
        <div>
          <div className="font-semibold text-surface-900">{campaign.title}</div>
          <div className="text-sm text-surface-500">
            Reach: {campaign.reach} • Responses: {campaign.responses}
          </div>
        </div>
      </div>
      <span className={isPublished ? 'badge-success' : 'badge-teal'}>
        {campaign.status}
      </span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SUBMISSION CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function SubmissionCard({ submission }: { submission: typeof SUBMISSIONS[0] }) {
  const statusColors = {
    'Shortlisted': 'badge-success',
    'Under Review': 'badge-warning',
    'Submitted': 'badge-teal',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-solid p-5 rounded-xl"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-surface-900">{submission.name}</span>
        <div className="flex items-center gap-2">
          <span className="text-elidz-orange font-bold">{submission.score}</span>
          <Sparkles size={14} className="text-elidz-orange/50" />
        </div>
      </div>
      <p className="text-sm text-surface-500 mb-3">{submission.author} • {submission.id}</p>
      <div className="flex items-center justify-between">
        <span className={statusColors[submission.status as keyof typeof statusColors] || 'badge-teal'}>
          {submission.status}
        </span>
        <button className="text-xs text-elidz-teal font-medium hover:text-elidz-teal-light transition-colors flex items-center gap-1">
          View <ChevronRight size={12} />
        </button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EMPLOYER VIEW COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function EmployerView({ onBack }: { onBack: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold gradient-text-teal">Employer Portal</h1>
          <p className="text-surface-500">Post opportunities for Eastern Cape candidates</p>
        </motion.div>
        <button onClick={onBack} className="btn-ghost">
          ← Back to Admin
        </button>
      </div>

      {/* Upload Opportunity Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-6 md:p-8 rounded-3xl"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-orange to-elidz-teal flex items-center justify-center shadow-glow-orange">
            <Building2 size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-surface-900">Upload Opportunity</h2>
            <p className="text-surface-500 text-sm">Post jobs, internships, or grants</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Company Name</label>
            <input className="input" placeholder="e.g., Toyota SA" />
          </div>
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Opportunity Type</label>
            <select className="select">
              <option>Job</option>
              <option>Internship</option>
              <option>Apprenticeship</option>
              <option>Bursary</option>
              <option>Grant</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Title</label>
            <input className="input" placeholder="e.g., Junior Mechanic" />
          </div>
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Location</label>
            <input className="input" placeholder="e.g., East London" />
          </div>
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Compensation</label>
            <input className="input" placeholder="e.g., R15,000/month" />
          </div>
          <div>
            <label className="text-sm text-surface-600 mb-2 block font-medium">Closing Date</label>
            <input type="date" className="input" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-surface-600 mb-2 block font-medium">Requirements</label>
            <textarea className="textarea h-24" placeholder="Skills, qualifications, experience..." />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={handleSubmit} className="btn-primary">
            {submitted ? (
              <>
                <CheckCircle size={18} />
                Submitted!
              </>
            ) : (
              <>
                <Upload size={18} />
                Submit Opportunity
              </>
            )}
          </button>

          <div className="flex items-center gap-2 text-emerald-400 text-sm">
            <ShieldCheck size={16} />
            <span className="font-medium">Compliance Review: Pending verification</span>
          </div>
        </div>
      </motion.div>

      {/* Posted Opportunities */}
      <div className="glass p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-surface-900 mb-4">Your Posted Opportunities</h2>
        <div className="glass-solid p-6 rounded-xl text-center text-surface-500">
          <FileText size={32} className="mx-auto mb-3 opacity-50" />
          <p>No opportunities posted yet. Submit one above!</p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN ADMIN PAGE
// ═══════════════════════════════════════════════════════════════════════════

export default function AdminPage() {
  const [isEmployerView, setIsEmployerView] = useState(false);
  const [tenderForm, setTenderForm] = useState({ title: '', requirements: '', deadline: '' });
  const [tenderSubmitted, setTenderSubmitted] = useState(false);

  const handleTenderSubmit = () => {
    setTenderSubmitted(true);
    setTimeout(() => setTenderSubmitted(false), 3000);
  };

  if (isEmployerView) {
    return (
      <AppShell>
        <EmployerView onBack={() => setIsEmployerView(false)} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-10 pb-8">
        {/* ═══════════════════════════════════════════════════════════════════
            HEADER
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative">
          <div className="orb-teal w-64 h-64 -top-32 -right-32 opacity-30" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 badge-teal mb-2"
              >
                <BarChart3 size={14} />
                <span>ELIDZ Stakeholder Dashboard</span>
              </motion.div>

              <h1 className="text-3xl md:text-4xl font-bold gradient-text">Administration</h1>
              <p className="text-surface-500">Analytics and ecosystem management</p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setIsEmployerView(true)}
              className="btn-secondary"
            >
              <Building2 size={18} />
              Employer Portal
            </motion.button>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            KEY METRICS
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            label="Active Users"
            value={STATS.activeUsers.toLocaleString()}
            icon={Users}
            trend="+12% this month"
            index={0}
          />
          <MetricCard
            label="Avg Readiness"
            value={`${STATS.avgReadiness}/100`}
            icon={TrendingUp}
            trend="+5 pts"
            index={1}
          />
          <MetricCard
            label="Opportunities"
            value={STATS.jobsAvailable.toLocaleString()}
            icon={Megaphone}
            index={2}
          />
          <MetricCard
            label="Submissions"
            value={SUBMISSIONS.length.toString()}
            icon={Database}
            index={3}
          />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            SKILLS GAP ANALYSIS
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-violet to-accent-violet-light flex items-center justify-center shadow-dreamy-violet text-white">
              <BarChart3 size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Skills Gap Analysis</h2>
              <p className="text-surface-500 text-sm">Demand vs Supply in Eastern Cape — informing training priorities</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {SKILLS_GAP.map((skill, i) => (
              <SkillsGapBar key={skill.skill} skill={skill} index={i} />
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-surface-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-surface-400 text-sm">
              <Eye size={14} />
              <span>Last updated: Nov 27, 2025</span>
            </div>
            <button className="btn-ghost text-sm">
              <Download size={16} />
              Export Report
            </button>
          </div>
        </motion.section>

        {/* ═══════════════════════════════════════════════════════════════════
            POST A TENDER
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-orange p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-orange to-elidz-orange-light flex items-center justify-center shadow-dreamy-orange text-white">
              <Megaphone size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Post a Tender</h2>
              <p className="text-surface-500 text-sm">Publish calls for proposals to the youth ecosystem</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <input
              value={tenderForm.title}
              onChange={(e) => setTenderForm({ ...tenderForm, title: e.target.value })}
              className="input"
              placeholder="Tender Title"
            />
            <input
              value={tenderForm.requirements}
              onChange={(e) => setTenderForm({ ...tenderForm, requirements: e.target.value })}
              className="input"
              placeholder="Requirements"
            />
            <input
              type="date"
              value={tenderForm.deadline}
              onChange={(e) => setTenderForm({ ...tenderForm, deadline: e.target.value })}
              className="input"
            />
          </div>

          <div className="flex items-center gap-4">
            <button onClick={handleTenderSubmit} className="btn-primary">
              {tenderSubmitted ? (
                <>
                  <CheckCircle size={18} />
                  Submitted!
                </>
              ) : (
                <>
                  <Megaphone size={18} />
                  Post Tender
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <ShieldCheck size={16} />
              <span className="font-medium">Ethical AI Audit: Passed</span>
              <Sparkles size={12} className="text-elidz-orange" />
            </div>
          </div>
        </motion.section>

        {/* ═══════════════════════════════════════════════════════════════════
            ACTIVE CAMPAIGNS
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-teal to-elidz-teal-light flex items-center justify-center shadow-dreamy-teal text-white">
                <Megaphone size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-surface-900">Active Campaigns</h2>
                <p className="text-surface-500 text-sm">Track engagement and responses</p>
              </div>
            </div>
            <button className="btn-secondary text-sm">
              <Megaphone size={16} />
              New Campaign
            </button>
          </div>

          <div className="space-y-3">
            {ADMIN_CAMPAIGNS.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </motion.section>

        {/* ═══════════════════════════════════════════════════════════════════
            SUBMISSION VAULT
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-violet to-accent-violet-light flex items-center justify-center shadow-dreamy-violet text-white">
                <Database size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-surface-900">Submission Vault</h2>
                <p className="text-surface-500 text-sm">Review and manage proposals</p>
              </div>
            </div>
            <button className="btn-ghost text-sm">
              <Download size={16} />
              Export All
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {SUBMISSIONS.map((submission) => (
              <SubmissionCard key={submission.id} submission={submission} />
            ))}
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
