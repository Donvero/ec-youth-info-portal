'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Zap,
  Briefcase,
  Heart,
  BarChart3,
  Menu,
  X,
  Eye,
  EyeOff,
  Newspaper,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════════════════
// SILENT MODE CONTEXT — Triple-tap for GBV safety feature
// ═══════════════════════════════════════════════════════════════════════════

interface SilentModeContextType {
  silentMode: boolean;
  toggleSilentMode: () => void;
}

const SilentModeContext = createContext<SilentModeContextType>({
  silentMode: false,
  toggleSilentMode: () => {},
});

export const useSilentMode = () => useContext(SilentModeContext);

// ═══════════════════════════════════════════════════════════════════════════
// NAVIGATION CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════

const MENU_ITEMS = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
    gradient: 'from-elidz-orange to-elidz-teal',
    description: 'Your command center'
  },
  {
    href: '/opportunities',
    label: 'Hustle Radar',
    icon: Zap,
    gradient: 'from-elidz-orange to-elidz-orange-light',
    description: 'AI-matched opportunities'
  },
  {
    href: '/ventures',
    label: 'Venture Forge',
    icon: Briefcase,
    gradient: 'from-elidz-teal to-accent-violet',
    description: 'Incubate your ideas'
  },
  {
    href: '/wellness',
    label: 'Wellness Shield',
    icon: Heart,
    gradient: 'from-accent-violet to-rose-500',
    description: 'Your safe space'
  },
  {
    href: '/admin',
    label: 'Command Center',
    icon: BarChart3,
    gradient: 'from-emerald-500 to-elidz-teal',
    description: 'Impact intelligence',
    admin: true
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// ELIDZ LOGO COMPONENT — Brand Identity
// ═══════════════════════════════════════════════════════════════════════════

function ElidzLogo({ size = 'default' }: { size?: 'small' | 'default' | 'large' }) {
  const sizes = {
    small: { container: 'w-10 h-10', inner: 'w-6 h-6' },
    default: { container: 'w-12 h-12', inner: 'w-8 h-8' },
    large: { container: 'w-16 h-16', inner: 'w-10 h-10' },
  };

  return (
    <div className={`${sizes[size].container} relative`}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-elidz-orange to-elidz-teal rounded-xl blur-lg opacity-30" />

      {/* Logo container */}
      <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-elidz-orange via-elidz-orange-light to-elidz-teal p-[2px] shadow-sm">
        <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center">
          {/* ELIDZ STP Logo mark - stylized "S" with orbital lines */}
          <svg
            className={sizes[size].inner}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer ring */}
            <circle cx="20" cy="20" r="16" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />

            {/* Orbital line 1 */}
            <path
              d="M8 20C8 14 14 8 20 8"
              stroke="#F28C28"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Orbital line 2 */}
            <path
              d="M32 20C32 26 26 32 20 32"
              stroke="#2D7A8C"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Center S shape */}
            <path
              d="M24 14C24 14 22 12 19 12C16 12 14 14 14 16C14 18 16 19 19 20C22 21 24 22 24 24C24 26 22 28 19 28C16 28 14 26 14 26"
              stroke="url(#logoGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Decorative dots */}
            <circle cx="8" cy="20" r="2" fill="#F28C28" />
            <circle cx="32" cy="20" r="2" fill="#2D7A8C" />

            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F28C28" />
                <stop offset="100%" stopColor="#2D7A8C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SILENT MODE DISGUISE — Appears as boring news feed
// ═══════════════════════════════════════════════════════════════════════════

function SilentModeScreen({ onExit }: { onExit: () => void }) {
  const fakeNews = [
    { title: 'Local community center hosts weekend fair', time: '2 hours ago' },
    { title: 'Weather update: Sunny skies expected for the week', time: '3 hours ago' },
    { title: 'New library books available for borrowing', time: '4 hours ago' },
    { title: 'Traffic advisory: Road maintenance on Main Street', time: '5 hours ago' },
    { title: 'Community garden project seeks volunteers', time: '6 hours ago' },
    { title: 'Local school announces sports day schedule', time: '7 hours ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Boring header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="text-gray-400" size={24} />
            <span className="font-medium text-gray-600">Daily News Feed</span>
          </div>
          <button
            onClick={onExit}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Exit"
          >
            <EyeOff size={20} className="text-gray-400" />
          </button>
        </div>
      </header>

      {/* Boring content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {fakeNews.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
            >
              <p className="text-gray-700">{item.title}</p>
              <p className="text-gray-400 text-sm mt-1">{item.time}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Subtle hint */}
      <p className="text-center text-gray-300 text-xs py-4">
        Triple-tap anywhere to return
      </p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP SHELL COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  // Triple-tap detection for Silent Mode
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (tapCount > 0) {
      timeout = setTimeout(() => setTapCount(0), 600);
    }
    if (tapCount >= 3) {
      setSilentMode((prev) => !prev);
      setTapCount(0);
    }
    return () => clearTimeout(timeout);
  }, [tapCount]);

  const handleTripleTap = () => setTapCount((c) => c + 1);
  const toggleSilentMode = () => setSilentMode((prev) => !prev);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Silent Mode: show disguised screen
  if (silentMode) {
    return (
      <SilentModeContext.Provider value={{ silentMode, toggleSilentMode }}>
        <div onClick={handleTripleTap}>
          <SilentModeScreen onExit={toggleSilentMode} />
        </div>
      </SilentModeContext.Provider>
    );
  }

  return (
    <SilentModeContext.Provider value={{ silentMode, toggleSilentMode }}>
      <div
        className="min-h-screen flex"
        onClick={handleTripleTap}
      >
        {/* ═══════════════════════════════════════════════════════════════════
            DESKTOP SIDEBAR
            ═══════════════════════════════════════════════════════════════════ */}
        <aside className="hidden lg:flex flex-col w-72 glass-solid sticky top-0 h-screen border-r border-surface-200">
          {/* Logo & Brand */}
          <div className="p-6 border-b border-surface-200">
            <Link href="/" className="flex items-center gap-4 group">
              <ElidzLogo />
              <div>
                <div className="text-lg font-bold gradient-text group-hover:opacity-80 transition-opacity">
                  EC YOUTH
                </div>
                <div className="text-xs text-surface-500 font-medium">
                  Human Potential Engine
                </div>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
            {MENU_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    group relative flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-300 ease-out
                    ${isActive
                      ? 'bg-surface-100 text-surface-900'
                      : 'text-surface-500 hover:text-surface-900 hover:bg-surface-50'
                    }
                  `}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b ${item.gradient}`}
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}

                  {/* Icon with gradient on active */}
                  <div className={`
                    p-2 rounded-lg transition-all duration-300
                    ${isActive
                      ? `bg-gradient-to-br ${item.gradient} text-white shadow-md`
                      : 'text-surface-400 group-hover:text-surface-600'
                    }
                  `}>
                    <item.icon size={18} />
                  </div>

                  {/* Label */}
                  <div className="flex-1">
                    <div className="font-medium text-sm">{item.label}</div>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-surface-500"
                      >
                        {item.description}
                      </motion.div>
                    )}
                  </div>

                  {/* Arrow on hover */}
                  <ChevronRight
                    size={16}
                    className={`
                      transition-all duration-300
                      ${isActive ? 'opacity-100 text-surface-400' : 'opacity-0 group-hover:opacity-50 -translate-x-2 group-hover:translate-x-0'}
                    `}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-surface-200 space-y-2">
            {/* Silent Mode Toggle */}
            <button
              onClick={toggleSilentMode}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-surface-500 hover:text-surface-900 hover:bg-surface-50 transition-all duration-200"
            >
              <Eye size={18} />
              <span className="text-sm font-medium">Silent Mode</span>
              <span className="ml-auto text-xs text-surface-400">3x tap</span>
            </button>

            {/* ELIDZ Credit */}
            <div className="px-4 py-3 text-center">
              <p className="text-xs text-surface-400">Powered by</p>
              <p className="text-xs font-medium gradient-text-teal">ELIDZ Science & Technology Park</p>
            </div>
          </div>
        </aside>

        {/* ═══════════════════════════════════════════════════════════════════
            MAIN CONTENT AREA
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Mobile Header */}
          <header className="lg:hidden glass-solid sticky top-0 z-50 border-b border-surface-200">
            <div className="px-4 py-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <ElidzLogo size="small" />
                <span className="text-lg font-bold gradient-text">EC YOUTH</span>
              </Link>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleSilentMode}
                  className="p-2.5 rounded-xl bg-surface-50 text-surface-500 hover:text-surface-900 hover:bg-surface-100 transition-all"
                  title="Silent Mode"
                >
                  <Eye size={20} />
                </button>
                <button
                  className="p-2.5 rounded-xl bg-surface-50 text-surface-500 hover:text-surface-900 hover:bg-surface-100 transition-all"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>

                  <div className="hidden md:flex items-center gap-3">
                      <Link href="/opportunities" className="btn-ghost">Opportunities</Link>
                      <Link href="/ventures" className="btn-ghost">Ventures</Link>
                      <Link href="/wellness" className="btn-ghost">Wellness</Link>
                      <Link href="/admin" className="btn-ghost">Admin</Link>
                      <Link href="/funding-model" className="btn-ghost">Funding Model</Link>
                    </div>
            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-surface-200 overflow-hidden bg-white"
                >
                  <nav className="p-4 space-y-1">
                    {MENU_ITEMS.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`
                            flex items-center gap-3 px-4 py-3 rounded-xl
                            transition-all duration-200
                            ${isActive
                              ? 'bg-surface-100 text-surface-900'
                              : 'text-surface-500 hover:text-surface-900 hover:bg-surface-50'
                            }
                          `}
                        >
                          <div className={`
                            p-2 rounded-lg
                            ${isActive
                              ? `bg-gradient-to-br ${item.gradient} text-white`
                              : 'text-surface-400'
                            }
                          `}>
                            <item.icon size={18} />
                          </div>
                          <span className="font-medium">{item.label}</span>
                        </Link>
                      );
                    })}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-surface-200 py-6 bg-white/50">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-surface-400 text-sm">
                Eastern Cape Youth Information Portal © 2025
              </p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Sparkles size={12} className="text-elidz-orange/50" />
                <p className="text-xs text-surface-400">
                  Powered by ELIDZ Science & Technology Park
                </p>
                <Sparkles size={12} className="text-elidz-teal/50" />
              </div>
              <p className="text-xs text-surface-300 mt-2">
                Triple-tap anywhere for Silent Mode
              </p>
            </div>
          </footer>
        </div>
      </div>
    </SilentModeContext.Provider>
  );
}
