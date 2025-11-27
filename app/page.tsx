'use client';

import AppShell from '@/components/layout/AppShell';
import MasterProfile from '@/components/layout/MasterProfile';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Zap,
  Briefcase,
  Heart,
  Sparkles,
  Target,
  Users,
  BookOpen
} from 'lucide-react';
import { STATS } from '@/lib/data';

// — Readiness circle moved into MasterProfile component

// ═══════════════════════════════════════════════════════════════════════════
// ANIMATED STAT COUNTER
// ═══════════════════════════════════════════════════════════════════════════

function AnimatedStat({
  value,
  label,
  icon,
  delay = 0
}: {
  value: string;
  label: string;
  icon: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-orange p-6 rounded-2xl text-center group cursor-default"
    >
      <motion.div
        className="text-3xl mb-3"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.2, type: 'spring', stiffness: 200 }}
      >
        {icon}
      </motion.div>
      <motion.div
        className="text-3xl md:text-4xl font-bold gradient-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
      >
        {value}
      </motion.div>
      <div className="text-sm text-surface-500 mt-1 font-medium">{label}</div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// FEATURE CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function FeatureCard({
  feature,
  index
}: {
  feature: {
    title: string;
    desc: string;
    icon: React.ElementType;
    href: string;
    gradient: string;
    stats: string;
  };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
    >
      <Link
        href={feature.href}
        className="block h-full glass p-6 rounded-2xl group hover:scale-[1.02] transition-all duration-500"
      >
        {/* Icon */}
        <div className={`
          w-14 h-14 rounded-xl mb-5
          bg-gradient-to-br ${feature.gradient}
          flex items-center justify-center
          shadow-lg group-hover:shadow-xl
          transition-all duration-500
          group-hover:scale-110
        `}>
          <feature.icon size={26} className="text-white" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-2 text-surface-900 group-hover:gradient-text transition-all duration-300">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-surface-500 text-sm mb-4 leading-relaxed">
          {feature.desc}
        </p>

        {/* Stats badge */}
        <div className="badge-orange mb-4">
          <Sparkles size={12} />
          {feature.stats}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-2 text-elidz-orange text-sm font-semibold group-hover:gap-3 transition-all duration-300">
          Explore <ArrowRight size={16} />
        </div>
      </Link>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN HOME PAGE
// ═══════════════════════════════════════════════════════════════════════════

export default function Home() {
  const features = [
    {
      title: 'Opportunity Engine',
      desc: 'Intelligent opportunity matching. Discover employment, bursaries, and funding aligned with your qualifications and goals.',
      icon: Zap,
      href: '/opportunities',
      gradient: 'from-elidz-orange to-elidz-orange-light',
      stats: `${STATS.jobsAvailable.toLocaleString()}+ opportunities`
    },
    {
      title: 'Venture Studio',
      desc: 'Strategic business development. Structure your venture, develop your business model, and connect with investment opportunities.',
      icon: Briefcase,
      href: '/ventures',
      gradient: 'from-elidz-teal to-accent-violet',
      stats: 'R50M+ in funding'
    },
    {
      title: 'Wellness Centre',
      desc: 'Confidential support services. Access mental health resources, professional guidance, and crisis intervention.',
      icon: Heart,
      href: '/wellness',
      gradient: 'from-accent-violet to-rose-500',
      stats: '24/7 availability'
    },
  ];

  return (
    <AppShell>
      <div className="space-y-10 pb-8">
        {/* ═══════════════════════════════════════════════════════════════════
            HERO SECTION
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative">
          {/* Decorative orbs */}
          <div className="orb-orange w-96 h-96 -top-48 -left-48 opacity-30" />
          <div className="orb-teal w-72 h-72 -bottom-36 -right-36 opacity-20" />

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 badge-teal mb-4"
            >
              <Sparkles size={14} />
              <span>Intelligent Systems • Purpose-Built</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
              <span className="gradient-text">Human Potential</span>
              <br />
              <span className="text-surface-900">Engine</span>
            </h1>

            <p className="text-surface-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Your definitive ecosystem for economic opportunities,
              venture incubation, and holistic wellness in the Eastern Cape.
            </p>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            LIVE STATS COUNTERS
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-3 gap-4">
          <AnimatedStat
            icon="💼"
            value={STATS.jobsAvailable.toLocaleString()}
            label="Jobs Available"
            delay={0.1}
          />
          <AnimatedStat
            icon="🎓"
            value={STATS.bursaries.toLocaleString()}
            label="Bursaries"
            delay={0.2}
          />
          <AnimatedStat
            icon="💰"
            value={STATS.activeGrants.toLocaleString()}
            label="Active Grants"
            delay={0.3}
          />
        </section>

        {/* Profile & Readiness */}
        <MasterProfile />

        {/* ═══════════════════════════════════════════════════════════════════
            FEATURE CARDS — THE THREE PILLARS
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.href} feature={feature} index={i} />
          ))}
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            QUICK ACTIONS CTA
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="glass-orange p-8 rounded-3xl text-center relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-elidz-orange rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-elidz-teal rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 badge-teal mb-4">
              <Target size={14} />
              <span>Start Your Journey</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-surface-900">
              Begin Your Professional Journey
            </h3>
            <p className="text-surface-600 mb-6 max-w-lg mx-auto">
              Join thousands of Eastern Cape professionals accessing opportunities, building enterprises, and advancing their careers.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/opportunities" className="btn-primary">
                <Zap size={18} /> Find Opportunities
              </Link>
              <Link href="/ventures" className="btn-secondary">
                <Briefcase size={18} /> Start a Venture
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-elidz-orange/10">
              <div className="flex items-center gap-2 text-surface-500 text-sm">
                <Users size={16} />
                <span>{STATS.activeUsers.toLocaleString()}+ active users</span>
              </div>
              <div className="flex items-center gap-2 text-surface-500 text-sm">
                <BookOpen size={16} />
                <span>Free skill courses</span>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
