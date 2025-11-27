'use client';

import { motion, AnimatePresence } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';
import {
  Briefcase,
  MapPin,
  Clock,
  Zap,
  TrendingUp,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Target,
  ChevronRight,
  Play,
  CheckCircle,
  Star
} from 'lucide-react';
import { useState } from 'react';
import { OPPORTUNITIES, BURSARIES, GRANTS, UPSKILL_PATHS } from '@/lib/data';

// ═══════════════════════════════════════════════════════════════════════════
// TAB BUTTON COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function TabButton({
  active,
  onClick,
  label,
  count,
  icon: Icon
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: React.ElementType;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-6 py-3 rounded-xl font-semibold text-sm
        transition-all duration-300 flex items-center gap-2
        ${active
          ? 'bg-gradient-to-r from-elidz-orange to-elidz-teal text-white shadow-dreamy-orange'
          : 'glass text-surface-500 hover:text-surface-900 hover:bg-surface-100'
        }
      `}
    >
      <Icon size={18} />
      {label}
      <span className={`
        px-2 py-0.5 rounded-full text-xs font-bold
        ${active ? 'bg-white/20' : 'bg-surface-200 text-surface-600'}
      `}>
        {count}
      </span>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// OPPORTUNITY CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function OpportunityCard({
  opportunity,
  index,
  selected,
  onSelect
}: {
  opportunity: typeof OPPORTUNITIES[0];
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      onClick={onSelect}
      className={`
        glass p-6 rounded-2xl cursor-pointer
        transition-all duration-300 group
        ${selected ? 'ring-2 ring-elidz-orange shadow-dreamy-orange' : 'hover:shadow-dreamy-orange hover:border-orange-200'}
      `}
    >
      {/* Header with Match Score */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-surface-900 group-hover:text-elidz-orange transition-all duration-300">
            {opportunity.title}
          </h3>
          <p className="text-sm text-surface-500">{opportunity.company}</p>
        </div>

        {/* Match Score Badge */}
        <motion.div
          className="match-score"
          whileHover={{ scale: 1.05 }}
        >
          <TrendingUp size={16} />
          <span>{opportunity.matchScore}%</span>
        </motion.div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-surface-500">
        <div className="flex items-center gap-2">
          <Briefcase size={14} className="text-elidz-teal" />
          {opportunity.type}
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-elidz-orange" />
          {opportunity.location}
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <Clock size={14} className="text-accent-violet" />
          Deadline: {opportunity.deadline}
        </div>
      </div>

      {/* Compensation */}
      <div className="bg-surface-50 border border-surface-200 p-4 rounded-xl mb-4">
        <p className="text-xs text-surface-400 mb-1">Compensation</p>
        <p className="font-bold text-elidz-orange text-lg">{opportunity.salary}</p>
      </div>

      {/* Required Skills */}
      <div className="flex gap-2 flex-wrap mb-4">
        {opportunity.skills.map((skill) => (
          <span
            key={skill}
            className="badge-teal"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Upskill Ladder - Expands on selection */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-surface-200 pt-4 mt-4"
          >
            <div className="flex items-center gap-2 text-accent-violet mb-3">
              <GraduationCap size={18} />
              <span className="font-semibold">Recommended Training</span>
            </div>

            <div className="bg-violet-50 border border-violet-100 p-4 rounded-xl">
              <p className="text-sm text-surface-600 mb-3">
                Complete <span className="text-elidz-orange font-semibold">{opportunity.upskill.course}</span> to boost your match to{' '}
                <span className="text-emerald-600 font-bold">{opportunity.matchScore + opportunity.upskill.boost}%</span>
              </p>

              <button className="btn-accent w-full text-sm py-2.5">
                <Play size={16} />
                Start Course
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apply Button */}
      <button className="btn-primary w-full mt-4">
        Apply Now
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BURSARY CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function BursaryCard({ bursary, index }: { bursary: typeof BURSARIES[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="bg-white border border-teal-100 shadow-dreamy-teal p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-violet to-accent-violet-light flex items-center justify-center mb-4 shadow-dreamy-violet text-white">
        <GraduationCap size={24} />
      </div>

      <h3 className="font-bold text-surface-900 text-lg mb-1">{bursary.title}</h3>
      <p className="text-sm text-surface-500 mb-4">{bursary.field}</p>

      <div className="bg-surface-50 border border-surface-200 p-4 rounded-xl mb-4">
        <p className="text-xs text-surface-400">Value</p>
        <p className="font-bold text-elidz-orange">{bursary.value}</p>
      </div>

      <div className="flex items-center gap-2 text-surface-500 text-sm mb-4">
        <Clock size={14} />
        Deadline: {bursary.deadline}
      </div>

      <button className="btn-secondary w-full">
        Apply
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// GRANT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function GrantCard({ grant, index }: { grant: typeof GRANTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="bg-white border border-orange-100 shadow-dreamy-orange p-6 rounded-2xl hover:scale-[1.02] transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-orange to-elidz-orange-light flex items-center justify-center mb-4 shadow-dreamy-orange text-white">
        <Zap size={24} />
      </div>

      <h3 className="font-bold text-surface-900 text-lg mb-1">{grant.title}</h3>
      <p className="text-sm text-surface-500 mb-4">{grant.focus}</p>

      <div className="bg-surface-50 border border-surface-200 p-4 rounded-xl mb-4">
        <p className="text-xs text-surface-400">Amount</p>
        <p className="font-bold text-elidz-orange text-lg">{grant.amount}</p>
      </div>

      <div className="flex items-center gap-2 text-surface-500 text-sm mb-4">
        <Clock size={14} />
        Deadline: {grant.deadline}
      </div>

      <button className="btn-primary w-full">
        Apply
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// UPSKILL PROGRESS COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function UpskillProgress({ path, index }: { path: typeof UPSKILL_PATHS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index }}
      className="glass-solid p-5 rounded-xl group hover:glass-teal transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-elidz-teal to-accent-violet flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <span className="font-semibold text-surface-900">{path.skill}</span>
        </div>
        <span className="text-sm text-surface-500">{path.lessons} lessons</span>
      </div>

      {/* Progress bar */}
      <div className="progress-bar mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${path.progress}%` }}
          transition={{ duration: 1, delay: 0.3 + 0.1 * index }}
          className="progress-fill"
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-surface-500">{path.progress}% complete</p>
        <button className="text-xs text-elidz-orange font-semibold hover:text-elidz-orange-light transition-colors">
          Continue →
        </button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN OPPORTUNITIES PAGE
// ═══════════════════════════════════════════════════════════════════════════

export default function OpportunitiesPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'jobs' | 'bursaries' | 'grants'>('jobs');

  return (
    <AppShell>
      <div className="space-y-10 pb-8">
        {/* ═══════════════════════════════════════════════════════════════════
            HEADER
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative">
          <div className="orb-orange w-64 h-64 -top-32 -left-32 opacity-30" />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4 relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 badge-orange mb-2"
            >
              <Target size={14} />
              <span>Intelligent Matching</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold font-display">
              <span className="gradient-text">Opportunity Engine</span>
            </h1>

            <p className="text-surface-500 max-w-2xl mx-auto text-lg">
              Discover employment, bursaries, and funding aligned with your qualifications.
              Intelligent matching connects you with opportunities suited to your expertise and career objectives.
            </p>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            TABS
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="flex gap-3 justify-center flex-wrap">
          <TabButton
            active={activeTab === 'jobs'}
            onClick={() => setActiveTab('jobs')}
            label="Jobs & Internships"
            count={OPPORTUNITIES.length}
            icon={Briefcase}
          />
          <TabButton
            active={activeTab === 'bursaries'}
            onClick={() => setActiveTab('bursaries')}
            label="Bursaries"
            count={BURSARIES.length}
            icon={GraduationCap}
          />
          <TabButton
            active={activeTab === 'grants'}
            onClick={() => setActiveTab('grants')}
            label="Grants"
            count={GRANTS.length}
            icon={Zap}
          />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            JOBS GRID
            ═══════════════════════════════════════════════════════════════════ */}
        <AnimatePresence mode="wait">
          {activeTab === 'jobs' && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {OPPORTUNITIES.map((opp, i) => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  index={i}
                  selected={selectedId === opp.id}
                  onSelect={() => setSelectedId(selectedId === opp.id ? null : opp.id)}
                />
              ))}
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════════════════
              BURSARIES GRID
              ═══════════════════════════════════════════════════════════════════ */}
          {activeTab === 'bursaries' && (
            <motion.div
              key="bursaries"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {BURSARIES.map((b, i) => (
                <BursaryCard key={b.id} bursary={b} index={i} />
              ))}
            </motion.div>
          )}

          {/* ═══════════════════════════════════════════════════════════════════
              GRANTS GRID
              ═══════════════════════════════════════════════════════════════════ */}
          {activeTab === 'grants' && (
            <motion.div
              key="grants"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {GRANTS.map((g, i) => (
                <GrantCard key={g.id} grant={g} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ═══════════════════════════════════════════════════════════════════
            UPSKILL LADDER PROGRESS
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-violet to-accent-violet-light flex items-center justify-center shadow-glow-violet">
              <BookOpen size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Professional Development</h2>
              <p className="text-surface-500 text-sm">Complete courses to strengthen your qualifications</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {UPSKILL_PATHS.map((path, i) => (
              <UpskillProgress key={i} path={path} index={i} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <button className="btn-accent">
              <Sparkles size={18} />
              View All Courses
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
