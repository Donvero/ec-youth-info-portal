"use client";

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import AppShell from '@/components/layout/AppShell';
import { Heart, MessageCircle, Phone, Shield, Send, Eye, EyeOff, Lock, ChevronRight, AlertTriangle, Bot, Users } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { CHOMI_ADVICE, WELLNESS_RESOURCES } from '@/lib/data';
import { fadeUp } from '@/lib/motion';

function ChomiMessage({ message, isUser }: { message: { role: string; text: string }; isUser: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp()}
      initial="hidden"
      animate="visible"
      transition={reduce ? { duration: 0 } : undefined}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[80%] px-5 py-4 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-gradient-to-r from-accent-violet/20 to-accent-violet/10 border border-accent-violet/30 text-surface-900'
            : 'bg-white border border-teal-100 shadow-glass text-surface-900'
        }`}
      >
        {!isUser && (
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-surface-200">
            <span className="text-lg">💚</span>
            <span className="text-xs text-surface-500 font-medium">Chomi</span>
            <Lock size={10} className="text-emerald-400" />
            <span className="text-xs text-emerald-400/60">Anonymous</span>
          </div>
        )}
        {message.text}
      </div>
    </motion.div>
  );
}

function EmergencyCard({ resource, index }: { resource: typeof WELLNESS_RESOURCES[0]; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={`tel:${resource.number.replace(/\s/g, '')}`}
      variants={fadeUp(index, 10, 0.5)}
      initial="hidden"
      animate="visible"
      transition={reduce ? { duration: 0 } : undefined}
      className="bg-white border border-red-100/70 p-5 rounded-xl hover:bg-red-50 transition-colors duration-300 cursor-pointer group"
    >
      <div className="flex items-center justify-between mb-2">
        <p className="font-semibold text-red-500 group-hover:text-red-400 transition-colors">{resource.title}</p>
        <Phone size={16} className="text-red-300 group-hover:text-red-400 transition-colors" />
      </div>
      <p className="text-xl font-medium tracking-wide text-surface-800 mb-1">{resource.number}</p>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-[11px] text-surface-500">{resource.available}</span>
      </div>
    </motion.a>
  );
}

function AdviceCard({ advice, index }: { advice: typeof CHOMI_ADVICE[0]; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp(index, 14, 0.55)}
      initial="hidden"
      animate="visible"
      transition={reduce ? { duration: 0 } : undefined}
      className="glass p-6 rounded-2xl hover:shadow-dreamy-violet transition-shadow duration-300"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-violet to-rose-500 flex items-center justify-center text-white font-bold shrink-0">
          ?
        </div>
        <div>
          <h3 className="font-bold text-surface-900 mb-1">{advice.question}</h3>
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <Lock size={10} />
            <span>{advice.author}</span>
          </div>
        </div>
      </div>
      <div className="bg-violet-50 border border-violet-100 p-4 rounded-xl mb-4 border-l-2 border-accent-violet">
        <p className="italic text-surface-700 text-sm">{advice.topAnswer}</p>
      </div>
      <div className="flex items-center gap-6 text-sm text-surface-500">
        <span className="flex items-center gap-1">
          <MessageCircle size={14} />
          {advice.responses}
        </span>
        <span className="flex items-center gap-1">
          <Heart size={14} className="text-rose-400" />
          {advice.helpful}
        </span>
      </div>
    </motion.div>
  );
}

function SafetyFeature({ title, description, icon, index }: { title: string; description: string; icon: string; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={fadeUp(index, 16, 0.6)}
      initial="hidden"
      animate="visible"
      transition={reduce ? { duration: 0 } : undefined}
      className="bg-white border border-surface-200 shadow-glass p-6 rounded-xl text-center"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <p className="font-semibold text-surface-900 mb-1">{title}</p>
      <p className="text-xs text-surface-500 leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function WellnessPage() {
  const [chomiInput, setChomiInput] = useState('');
  const [chomiMessages, setChomiMessages] = useState([
    {
      role: 'ai',
      text: "Welcome to Chomi. This is a confidential, peer-supported space — no judgments, no records. What's on your mind?"
    }
  ]);
  const [showHelp, setShowHelp] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chomiMessages]);

  const handleChomiSend = () => {
    if (!chomiInput.trim()) return;
    setChomiMessages([...chomiMessages, { role: 'user', text: chomiInput }]);
    setChomiInput('');
    setTimeout(() => {
      setChomiMessages(prev => [
        ...prev,
        {
          role: 'ai',
          text: "Thank you for sharing that. What you're experiencing is valid — many people face similar challenges.\n\nHere are some thoughts:\n• Take things one step at a time\n• Small actions lead to meaningful progress\n• You're not alone in this\n\nWould you like me to connect you with a professional counsellor? It's free and confidential."
        }
      ]);
    }, 1000);
  };

  const safetyFeatures = [
    {
      title: 'Discrete Mode',
      description: 'Triple-tap to display an alternate interface for privacy',
      icon: '🔒'
    },
    {
      title: 'Anonymous Access',
      description: 'No personal data stored. Complete confidentiality assured.',
      icon: '👤'
    },
    {
      title: 'Quick Navigation',
      description: 'Swipe or press back to exit sensitive content immediately',
      icon: '⚡'
    }
  ];

  return (
    <AppShell>
      <div className="space-y-10 pb-8">
        <section className="relative">
          <div className="orb-violet w-64 h-64 -top-32 -left-32 opacity-30" />
          <div className="orb-orange w-48 h-48 bottom-0 -right-24 opacity-20" />
          <motion.div variants={fadeUp(0, 20, 0.6)} initial="hidden" animate="visible" className="text-center space-y-4 relative z-10">
            <motion.div variants={fadeUp(0, 4, 0.55)} initial="hidden" animate="visible" className="inline-flex items-center gap-2 badge-violet mb-2">
              <Shield size={14} />
              <span>Confidential Services</span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold font-display">
              <span className="gradient-text-violet">Wellness Centre</span>
            </h1>
            <p className="text-surface-500 max-w-2xl mx-auto text-lg">Confidential support, mental health resources, and professional crisis intervention. Your wellbeing is our priority.</p>
            <div className="flex items-center justify-center gap-2 text-xs text-surface-400 mt-2">
              <Eye size={14} />
              <span>Triple-tap anywhere for Silent Mode (disguises this page)</span>
            </div>
          </motion.div>
        </section>

        <motion.section variants={fadeUp(1, 24, 0.6)} initial="hidden" animate="visible" className="relative">
          <div className="glass p-6 rounded-2xl border border-red-200/50 bg-red-50/60">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                  <Phone className="text-red-500" size={22} />
                </div>
                <div>
                  <h2 className="font-semibold text-surface-900 text-base">Need immediate help?</h2>
                  <p className="text-xs text-surface-600">Connect with a trained counselor now — confidential & free</p>
                </div>
              </div>
              <button
                onClick={() => setShowHelp(!showHelp)}
                className={`px-5 py-2.5 rounded-lg font-medium transition-colors duration-300 ${showHelp ? 'bg-surface-100 text-surface-900 border border-surface-200' : 'bg-red-500 hover:bg-red-600 text-white'}`}
              >
                <div className="flex items-center gap-2">
                  {showHelp ? <EyeOff size={16} /> : <AlertTriangle size={16} />}
                  {showHelp ? 'Hide Resources' : 'Get Help Now'}
                </div>
              </button>
            </div>
            <AnimatePresence>
              {showHelp && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }} className="mt-5 pt-5 border-t border-red-200/50">
                  <div className="grid md:grid-cols-3 gap-4">
                    {WELLNESS_RESOURCES.map((r, i) => (
                      <EmergencyCard key={r.title} resource={r} index={i} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section variants={fadeUp(2, 28, 0.6)} initial="hidden" animate="visible" className="glass-violet p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-surface-200">
            <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center text-lg text-violet-600">💚</div>
            <div className="flex-1">
              <h2 className="font-bold text-surface-900 text-xl">Ask Chomi</h2>
              <div className="flex items-center gap-3 text-xs text-surface-500">
                <span className="flex items-center gap-1"><Lock size={10} className="text-emerald-400" />Anonymous</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Bot size={10} />Moderated</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Users size={10} />Peer-to-peer</span>
              </div>
            </div>
          </div>
          <div className="glass-solid p-4 rounded-xl mb-4 h-72 overflow-y-auto space-y-4 custom-scrollbar">
            {chomiMessages.map((m, i) => (
              <ChomiMessage key={i} message={m} isUser={m.role === 'user'} />
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              value={chomiInput}
              onChange={e => setChomiInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleChomiSend()}
              placeholder="Share your thoughts confidentially..."
              className="input flex-1"
            />
            <button onClick={handleChomiSend} className="btn-accent px-4">
              <Send size={20} />
            </button>
          </div>
        </motion.section>

        <motion.section variants={fadeUp(3, 32, 0.6)} initial="hidden" animate="visible">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center text-violet-600"><MessageCircle size={20} /></div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Chomi Advice Column</h2>
              <p className="text-surface-500 text-sm">Real questions from real people. Anonymous. Peer-moderated. Supportive.</p>
            </div>
          </div>
          <div className="space-y-4">
            {CHOMI_ADVICE.map((a, i) => (
              <AdviceCard key={a.id} advice={a} index={i} />
            ))}
          </div>
          <div className="text-center mt-6">
            <button className="btn-accent"><MessageCircle size={18} />Ask a Question<ChevronRight size={16} /></button>
          </div>
        </motion.section>

        <motion.section variants={fadeUp(4, 36, 0.6)} initial="hidden" animate="visible" className="glass p-6 md:p-8 rounded-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center text-teal-600"><Shield size={20} /></div>
            <div>
              <h2 className="text-2xl font-bold text-surface-900">Privacy Features</h2>
              <p className="text-surface-500 text-sm">Your confidentiality and security are paramount</p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {safetyFeatures.map((f, i) => (
              <SafetyFeature key={f.title} {...f} index={i} />
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-surface-200 text-center">
            <div className="flex items-center justify-center gap-6 text-sm text-surface-400">
              <span className="flex items-center gap-2"><Lock size={14} className="text-emerald-400" />End-to-end encrypted</span>
              <span className="flex items-center gap-2"><Shield size={14} className="text-accent-violet" />POPIA compliant</span>
              <span className="flex items-center gap-2"><Heart size={14} className="text-rose-400" />Professional protocols</span>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
