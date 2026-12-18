import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  FileText,
  GitFork,
  Globe,
  Home,
  Languages,
  Layers,
  ListChecks,
  Menu,
  Moon,
  Network,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_TEXT } from '../../i18n/translations';

export const Navbar: React.FC = () => {
  const { language, setLanguage, theme, toggleTheme, setSearchOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coreCsOpen, setCoreCsOpen] = useState(false);
  const coreCsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isCoreCsActive =
    location.pathname.startsWith('/database') ||
    location.pathname.startsWith('/os') ||
    location.pathname.startsWith('/cn');

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (coreCsRef.current && !coreCsRef.current.contains(e.target as Node)) {
        setCoreCsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const coreCsItems = [
    { to: '/database', label: 'Database Systems (DBMS)', desc: '16 Sections: SQL, ACID, Indexing, MVCC', icon: Database },
    { to: '/os', label: 'Operating Systems (OS)', desc: '10 Sections: Scheduling, Locks, Paging, Linux', icon: Cpu },
    { to: '/cn', label: 'Computer Networks (CN)', desc: '10 Sections: OSI, TCP/UDP, DNS, TLS, HTTP/3', icon: Globe },
  ];

  const navItems = [
    { to: '/', label: UI_TEXT.nav.home[language], icon: Home, end: true },
    { to: '/learn', label: UI_TEXT.nav.learn[language], icon: BookOpen },
    { to: '/time-complexity', label: 'Complexity', icon: Clock },
    { to: '/trees', label: 'Trees', icon: GitFork },
    { to: '/stacks-queues', label: 'Stack/Queue', icon: Layers },
    { to: '/graphs', label: 'Graphs', icon: Network },
    { to: '/striver-a2z', label: UI_TEXT.nav.striver[language], icon: ListChecks },
    { to: '/interview-prep', label: UI_TEXT.nav.interview[language], icon: Sparkles },
    { to: '/visualizer', label: UI_TEXT.nav.visualizer[language], icon: Cpu },
    { to: '/code-visualizer', label: 'Code Studio', icon: Terminal },
    { to: '/practice', label: UI_TEXT.nav.practice[language], icon: Compass },
    { to: '/progress', label: UI_TEXT.nav.progress[language], icon: Trophy },
    { to: '/notes', label: UI_TEXT.nav.notes[language], icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Code2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
              DSA MASTERY
            </span>
            <span className="hidden text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Zero to Interview Ready
            </span>
          </div>
        </Link>

        {/* Desktop Nav: Compact Icons with Hover Tooltips + Core CS Dropdown */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                aria-label={item.label}
                className={({ isActive }) =>
                  `group relative inline-flex h-8 w-8 items-center justify-center rounded-lg transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-slate-700">
                  {item.label}
                </span>
              </NavLink>
            );
          })}

          {/* Core CS Hub Dropdown */}
          <div ref={coreCsRef} className="relative">
            <button
              type="button"
              onClick={() => setCoreCsOpen((o) => !o)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                isCoreCsActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
              }`}
              aria-expanded={coreCsOpen}
              aria-haspopup="menu"
            >
              <Database className="h-3.5 w-3.5" />
              <span>Core CS</span>
              <ChevronDown className={`h-3 w-3 transition ${coreCsOpen ? 'rotate-180' : ''}`} />
            </button>

            {coreCsOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Core CS Modules
                </div>
                {coreCsItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setCoreCsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-start gap-2.5 rounded-lg px-2.5 py-2 transition ${
                          isActive
                            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`
                      }
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                      <div>
                        <div className="text-xs font-semibold">{item.label}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.desc}</div>
                      </div>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500 transition hover:border-slate-300 hover:text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200"
            aria-label="Global search"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Search...</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 sm:inline">
              Ctrl K
            </kbd>
          </button>

          {/* Language Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition ${
                language === 'en'
                  ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Languages className="h-3 w-3 hidden sm:inline" />
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('te')}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                language === 'te'
                  ? 'bg-white text-indigo-600 shadow-xs dark:bg-slate-800 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              తెలుగు
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950">
          <nav className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
            {coreCsItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label.split(' ')[0]}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
