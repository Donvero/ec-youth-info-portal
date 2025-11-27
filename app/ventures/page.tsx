'use client';

import { motion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';
import {
  Lightbulb,
  Send,
  TrendingUp,
  DollarSign,
  Sparkles,
  Rocket,
  Users,
  ArrowRight,
  Bot,
  FileText,
  CheckCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { AI_COFOUNDER_RESPONSE, MATCHED_FUNDING, VENTURES } from '@/lib/data';

// ═══════════════════════════════════════════════════════════════════════════
// AI CHAT MESSAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function ChatMessage({
  message,
  isUser
}: {
  message: { role: string; text: string };
  isUser: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`
        max-w-[85%] px-5 py-4 rounded-2xl text-sm leading-relaxed
        ${isUser
          ? 'bg-gradient-to-r from-elidz-orange/20 to-elidz-orange/10 border border-elidz-orange/30 text-surface-900'
          : 'bg-white border border-teal-100 shadow-dreamy-teal text-surface-900'
        }
      `}>
        {!isUser && (
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-surface-200">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-elidz-teal to-accent-violet flex items-center justify-center text-white">
              <Bot size={12} />
            </div>
            <span className="text-xs text-surface-500 font-medium">Business Advisor</span>
            <Sparkles size={10} className="text-elidz-orange animate-pulse" />
          </div>
        )}
        <div className="whitespace-pre-wrap">{message.text}</div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LEAN CANVAS CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function CanvasCard({
  title,
  content,
  gradient
}: {
  title: string;
  content: string;
  gradient: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-surface-200 p-4 rounded-xl group cursor-default shadow-dreamy-teal"
    >
      <div className={`
        w-8 h-8 rounded-lg mb-2
        bg-gradient-to-br ${gradient}
        flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity text-white
      `}>
        <FileText size={14} />
      </div>
      <p className="text-xs text-surface-500 mb-1 font-medium">{title}</p>
      <p className="text-sm text-surface-700">{content}</p>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// FUNDING CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function FundingCard({
  fund,
  index
}: {
  fund: typeof MATCHED_FUNDING[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index }}
      className="bg-white border border-orange-100 shadow-dreamy-orange p-6 rounded-2xl group hover:scale-[1.02] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="font-bold text-surface-900">{fund.title}</h3>
        <div className="flex items-center gap-1.5 badge-success">
          <TrendingUp size={14} />
          <span className="font-bold">{fund.match}%</span>
        </div>
      </div>

      <p className="text-sm text-surface-500 mb-4">{fund.focus}</p>

      <div className="bg-surface-50 border border-surface-200 p-4 rounded-xl mb-4">
        <p className="text-xs text-surface-400">Funding Amount</p>
        <p className="text-xl font-bold text-elidz-orange">{fund.amount}</p>
      </div>

      <button className="btn-primary w-full">
        Apply Now
        <ExternalLink size={16} />
      </button>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// VENTURE CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function VentureCard({ venture }: { venture: typeof VENTURES[0] }) {
  const stageColors = {
    'Idea': 'badge-violet',
    'MVP': 'badge-orange',
    'Growth': 'badge-success',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass p-6 rounded-2xl"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-surface-900 text-lg">{venture.name}</h3>
          <p className="text-sm text-surface-500">{venture.tagline}</p>
        </div>
        <span className={stageColors[venture.stage as keyof typeof stageColors] || 'badge-teal'}>
          {venture.stage}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-surface-50 border border-surface-200 p-3 rounded-xl">
          <p className="text-xs text-surface-400">Team</p>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-elidz-teal" />
            <span className="font-bold text-surface-900">{venture.team}</span>
          </div>
        </div>
        <div className="bg-surface-50 border border-surface-200 p-3 rounded-xl">
          <p className="text-xs text-surface-400">Funding</p>
          <p className="font-bold text-elidz-orange text-sm">{venture.funding}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="btn-primary flex-1 text-sm py-2.5">
          <FileText size={16} />
          View Canvas
        </button>
        <button className="btn-ghost flex-1 text-sm py-2.5">
          Share
        </button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN VENTURES PAGE
// ═══════════════════════════════════════════════════════════════════════════

export default function VenturesPage() {
  const [messages, setMessages] = useState([
    { role: 'user', text: 'I want to start urban farming in the Eastern Cape.' },
    { role: 'ai', text: AI_COFOUNDER_RESPONSE },
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        role: 'ai',
        text: `Analysis complete. Based on your input, I recommend the following:\n\n**Strategic Insights:**\n- Incorporated your specifications into target market segments\n- Refined revenue model based on regional market dynamics\n- Identified 2 additional funding sources with 85%+ alignment\n\nWould you like me to update your business model with these refinements, or explore alternative approaches?`
      }]);
    }, 1000);
  };

  const canvasItems = [
    { title: 'Problem', content: 'Food insecurity in townships', gradient: 'from-red-500 to-rose-500' },
    { title: 'Solution', content: 'Modular vertical hydroponic farms', gradient: 'from-emerald-500 to-teal-500' },
    { title: 'Key Metrics', content: '500kg/month, 50 households', gradient: 'from-blue-500 to-cyan-500' },
    { title: 'Unique Value', content: 'Hyper-local, pesticide-free', gradient: 'from-elidz-orange to-elidz-orange-light' },
    { title: 'Channels', content: 'WhatsApp, community points', gradient: 'from-accent-violet to-accent-violet-light' },
    { title: 'Segments', content: 'Households, restaurants, schools', gradient: 'from-pink-500 to-rose-400' },
    { title: 'Cost Structure', content: 'Setup R120K, Ops R8K/mo', gradient: 'from-amber-500 to-orange-400' },
    { title: 'Revenue', content: 'Sales R25K/mo, Tours R5K/mo', gradient: 'from-emerald-400 to-green-500' },
  ];

  return (
    <AppShell>
      <div className="space-y-10 pb-8">
        {/* ═══════════════════════════════════════════════════════════════════
            HEADER
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative">
          <div className="orb-teal w-64 h-64 -top-32 -right-32 opacity-30" />
          <div className="orb-violet w-48 h-48 bottom-0 -left-24 opacity-20" />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4 relative z-10"
          >
            {/* badge removed per request */}

            <h1 className="text-4xl md:text-5xl font-bold font-display">
              <span className="gradient-text-teal">Venture Studio</span>
            </h1>

            <p className="text-surface-500 max-w-2xl mx-auto text-lg">
              Strategic business development. Structure your enterprise, develop your business model,
              and connect with investment opportunities in the Eastern Cape.
            </p>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SPLIT SCREEN: AI CHAT + LEAN CANVAS
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* AI Co-Founder Chat */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-6 rounded-2xl flex flex-col h-[650px]"
          >
            {/* Chat Header */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-surface-200">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-teal to-accent-violet flex items-center justify-center shadow-dreamy-teal text-white">
                <Lightbulb size={24} />
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-surface-900 text-lg">Business Advisor</h2>
                <div className="flex items-center gap-2 text-xs text-surface-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Intelligent Analysis Engine
                </div>
              </div>
              <Sparkles size={18} className="text-elidz-orange animate-pulse" />
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {messages.map((msg, i) => (
                <ChatMessage
                  key={i}
                  message={msg}
                  isUser={msg.role === 'user'}
                />
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Describe your business concept..."
                className="input flex-1"
              />
              <button
                onClick={handleSend}
                className="btn-secondary px-4"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>

          {/* Lean Canvas Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-teal p-6 rounded-2xl h-[650px] overflow-y-auto custom-scrollbar"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-elidz-orange to-elidz-teal flex items-center justify-center text-white">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-surface-900">Lean Canvas</h2>
                  <p className="text-xs text-surface-500">Auto-generated from chat</p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles size={16} className="text-elidz-orange/50" />
              </motion.div>
            </div>

            {/* Canvas Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {canvasItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <CanvasCard {...item} />
                </motion.div>
              ))}
            </div>

            {/* Funding Ask */}
            <div className="bg-white border border-orange-100 shadow-dreamy-orange p-5 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <DollarSign className="text-elidz-orange" size={20} />
                <p className="text-sm text-surface-500">Funding Ask</p>
              </div>
              <p className="text-3xl font-bold gradient-text mb-2">R250,000</p>
              <p className="text-sm text-surface-600">
                For 2 container farms + 6-month operational runway
              </p>

              <div className="mt-4 pt-4 border-t border-surface-200 flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-400" />
                <span className="text-xs text-surface-500">
                  3 funding sources matched (85%+ compatibility)
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-4">
              <button className="btn-primary flex-1 text-sm">
                <FileText size={16} />
                Export PDF
              </button>
              <button className="btn-ghost flex-1 text-sm">
                <Users size={16} />
                Share
              </button>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            MATCHED FUNDING OPPORTUNITIES
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elidz-orange to-elidz-orange-light flex items-center justify-center shadow-dreamy-orange text-white">
              <DollarSign size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Investment Opportunities</h2>
              <p className="text-surface-500 text-sm">Funding aligned with your business profile</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {MATCHED_FUNDING.map((fund, i) => (
              <FundingCard key={fund.id} fund={fund} index={i} />
            ))}
          </div>
        </motion.section>

        {/* ═══════════════════════════════════════════════════════════════════
            YOUR VENTURES
            ═══════════════════════════════════════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass p-6 md:p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-violet to-accent-violet-light flex items-center justify-center shadow-dreamy-violet text-white">
                <Rocket size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-surface-900">Your Enterprises</h2>
                <p className="text-surface-500 text-sm">Manage and monitor your business portfolio</p>
              </div>
            </div>

            <button className="btn-accent">
              <Lightbulb size={18} />
              New Concept
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {VENTURES.map((venture) => (
              <VentureCard key={venture.id} venture={venture} />
            ))}
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
