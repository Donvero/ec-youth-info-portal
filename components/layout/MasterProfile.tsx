'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Award, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { USER_PROFILE } from '@/lib/data';
import Link from 'next/link';

function ReadinessCircle({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative w-40 h-40 mx-auto">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-elidz-orange/20 to-elidz-teal/20 blur-2xl" />

      <svg className="w-full h-full transform -rotate-90 relative z-10">
        <circle
          cx="80"
          cy="80"
          r="45"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-surface-200"
        />

        <motion.circle
          cx="80"
          cy="80"
          r="45"
          stroke="url(#readinessGradient)"
          strokeWidth="6"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
        />

        <defs>
          <linearGradient id="readinessGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F28C28" />
            <stop offset="50%" stopColor="#FFA84D" />
            <stop offset="100%" stopColor="#2D7A8C" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        <motion.span
          className="text-4xl font-bold gradient-text"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5, type: 'spring' }}
        >
          {score}
        </motion.span>
        <span className="text-xs text-surface-500 font-medium mt-1">Readiness Score</span>
      </div>
    </div>
  );
}

export default function MasterProfile() {
  const profile = USER_PROFILE;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 md:p-8 rounded-3xl"
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-elidz-orange to-elidz-teal flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-lg shadow-elidz-orange/20">
              {profile.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-surface-900">{profile.name}</h2>
              <div className="flex items-center gap-1.5 text-surface-500 text-sm">
                <MapPin size={14} />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm text-surface-500 mb-3 font-medium">Verified Skills</p>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-elidz-orange/10 text-elidz-orange-dark text-xs font-semibold border border-elidz-orange/20"
                >
                  <CheckCircle size={12} />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="glass-solid p-4 rounded-xl">
              <p className="text-xs text-surface-500">Skills</p>
              <p className="font-bold text-surface-900">{profile.skills.length}</p>
            </div>
            <div className="glass-solid p-4 rounded-xl">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-emerald-500" size={18} />
                <p className="text-xs text-surface-500">Growth</p>
              </div>
              <p className="font-bold text-emerald-600">{profile.growth}</p>
            </div>
            <div className="glass-solid p-4 rounded-xl">
              <div className="flex items-center gap-2">
                <Award className="text-elidz-orange" size={18} />
                <p className="text-xs text-surface-500">Achievements</p>
              </div>
              <p className="font-bold text-surface-900">{profile.achievements}</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <ReadinessCircle score={profile.readinessScore} />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-surface-500 text-sm mt-3"
          >
            Professional Readiness Index
          </motion.p>
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-surface-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <div className="badge-orange">
            <Award size={12} />
            {profile.achievements} Achievements
          </div>
          <div className="badge-teal">
            <TrendingUp size={12} />
            Growth {profile.growth}
          </div>
          <div className="glass-solid px-3 py-1.5 rounded-full text-surface-700 text-xs font-semibold border border-surface-200 inline-flex items-center gap-1.5">
            <CheckCircle size={12} /> {profile.skills.length} Skills
          </div>
        </div>

        <Link
          href="/opportunities"
          className="inline-flex items-center gap-2 text-elidz-orange hover:text-elidz-orange-dark transition-colors text-sm font-semibold group"
        >
          Enhance your profile
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.section>
  );
}
