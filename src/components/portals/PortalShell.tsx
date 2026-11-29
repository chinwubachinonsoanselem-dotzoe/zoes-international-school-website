import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FileCheck2,
  Info,
  Menu,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import type { PortalRole, SiteContentConfig } from '../../types/school';
import { SchoolCrest } from '../ui/SchoolCrest';

interface PortalShellProps {
  activeRole: PortalRole;
  onSelectRole: (role: PortalRole) => void;
  onBackToPublic: () => void;
  siteConfig: SiteContentConfig;
  children: React.ReactNode;
}

const PORTAL_ITEMS: {
  role: PortalRole;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    role: 'results',
    label: 'Results Portal',
    subtitle: 'Student Report Cards (40/60)',
    icon: FileCheck2,
  },
  {
    role: 'parent',
    label: 'Parent Portal',
    subtitle: 'Wards, Fees & Notices',
    icon: Users,
  },
  {
    role: 'teacher',
    label: 'Teacher Dashboard',
    subtitle: 'CA (40) & Exam (60) Entry',
    icon: BookOpen,
  },
  {
    role: 'admin',
    label: 'Admin Dashboard',
    subtitle: 'School & Site Management',
    icon: ShieldCheck,
  },
];

export const PortalShell: React.FC<PortalShellProps> = ({
  activeRole,
  onSelectRole,
  onBackToPublic,
  siteConfig,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentPortal = PORTAL_ITEMS.find((p) => p.role === activeRole) ?? PORTAL_ITEMS[0];

  const handleRolePick = (role: PortalRole) => {
    onSelectRole(role);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Desktop Sidebar (260px) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-navy-950 text-white border-r border-navy-900 no-print">
        <div className="p-5 border-b border-navy-800 flex items-center gap-3">
          <SchoolCrest className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white truncate">
              {siteConfig.schoolName}
            </p>
            <p className="text-xs text-gold-400 truncate">Management Portals</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1" aria-label="Portal Roles">
          <p className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-400">
            Switch Role Preview
          </p>
          {PORTAL_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.role === activeRole;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => handleRolePick(item.role)}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-3 transition-colors ${
                  isActive
                    ? 'bg-gold-400 text-navy-950 font-semibold'
                    : 'text-slate-200 hover:bg-navy-900'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isActive ? 'text-navy-950' : 'text-gold-400'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm leading-tight truncate">{item.label}</p>
                  <p
                    className={`text-xs mt-0.5 truncate ${
                      isActive ? 'text-navy-900' : 'text-slate-400'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-navy-800 space-y-3">
          <div className="p-3 rounded-lg bg-navy-900 border border-navy-800 text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-gold-400 block mb-0.5">
              Stage 1 Demo Environment
            </span>
            Demonstration records only. Auth, payments & database persistence connect in Stage 2.
          </div>
          <button
            type="button"
            onClick={onBackToPublic}
            className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Public Website
          </button>
        </div>
      </aside>

      {/* Mobile Slide-over Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-navy-950/70"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-navy-950 text-white flex flex-col h-full z-10">
            <div className="p-4 border-b border-navy-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <SchoolCrest className="w-8 h-8 shrink-0" />
                <span className="font-display text-sm font-bold truncate">
                  {siteConfig.schoolName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="w-10 h-10 rounded-lg hover:bg-navy-900 flex items-center justify-center"
                aria-label="Close portal menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1">
              {PORTAL_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.role === activeRole;
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => handleRolePick(item.role)}
                    className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-colors ${
                      isActive
                        ? 'bg-gold-400 text-navy-950 font-semibold'
                        : 'text-slate-200 hover:bg-navy-900'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-navy-800">
              <button
                type="button"
                onClick={onBackToPublic}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-navy-800 text-white text-sm font-medium flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Public Website
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Portal Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-11 h-11 rounded-lg hover:bg-slate-100 flex items-center justify-center text-navy-900 shrink-0"
              aria-label="Open portal navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="truncate">Zoe’s International School</span>
                <span aria-hidden="true">/</span>
                <span className="text-navy-900 font-medium truncate">{currentPortal.label}</span>
              </div>
              <h1 className="font-display text-base sm:text-lg font-bold text-navy-950 truncate">
                {currentPortal.subtitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToPublic}
              className="min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Public Website</span>
              <span className="sm:hidden">Site</span>
            </button>
          </div>
        </header>

        {/* Honest Stage 1 Demonstration Notice */}
        <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 lg:px-8 py-2.5 no-print">
          <div className="max-w-6xl mx-auto flex items-start sm:items-center gap-2.5 text-xs text-amber-950">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
            <p>
              <strong>Stage 1 Demonstration Preview:</strong> All students, scores, and invoices
              shown here are labelled sample data. Secure login authentication, live payment
              processing, and cloud database storage will be activated in Stage 2.
            </p>
          </div>
        </div>

        {/* Viewport Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};
