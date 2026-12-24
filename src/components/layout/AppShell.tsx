import React, { useState } from 'react'
import {
  LayoutDashboard,
  GitBranch,
  Building2,
  BookOpen,
  FileSpreadsheet,
  Boxes,
  TrendingUp,
  ShoppingCart,
  ReceiptText,
  Landmark,
  Users,
  PieChart,
  Clock,
  Target,
  BarChart3,
  ShieldCheck,
  Share2,
  Layers,
  Search,
  Bell,
  ChevronDown,
  Lock,
  LogOut,
  Menu,
  X,
  Eye,
  ArrowLeftRight,
} from 'lucide-react'
import { ALL_MODULES, ROLE_LIST, canAccessModule, isReadOnly } from '../../data/rbac'
import type { CompanyInfo, ModuleId, RoleDefinition, RoleId } from '../../types/tally'
import { cn } from '../../utils/format'

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  workflow: GitBranch,
  company: Building2,
  masters: BookOpen,
  vouchers: FileSpreadsheet,
  inventory: Boxes,
  sales: TrendingUp,
  purchase: ShoppingCart,
  gst: ReceiptText,
  banking: Landmark,
  payroll: Users,
  financials: PieChart,
  outstanding: Clock,
  cost_budget: Target,
  mis_reports: BarChart3,
  data_security: ShieldCheck,
  export_comm: Share2,
  advanced: Layers,
}

const CATEGORIES = [
  'Overview',
  'Setup & Masters',
  'Daily Operations',
  'Tax & Treasury',
  'People & Control',
  'Reports & Analytics',
  'Admin & Platform',
] as const

export function AppShell({
  role,
  companies,
  activeCompany,
  activeModule,
  onSelectCompany,
  onSelectModule,
  onSwitchRole,
  onLogout,
  onOpenCommand,
  children,
}: {
  role: RoleDefinition
  companies: CompanyInfo[]
  activeCompany: CompanyInfo
  activeModule: ModuleId
  onSelectCompany: (id: string) => void
  onSelectModule: (id: ModuleId) => void
  onSwitchRole: (roleId: RoleId) => void
  onLogout: () => void
  onOpenCommand: () => void
  children: React.ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showLocked, setShowLocked] = useState(false)
  const [companyMenu, setCompanyMenu] = useState(false)
  const [roleMenu, setRoleMenu] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B2538] text-slate-200">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
        <button
          type="button"
          onClick={() => onSelectModule('dashboard')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 text-xs font-extrabold text-[#0B2538] shadow-sm">
            TP
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight text-white">
              Tally<span className="text-amber-300">Prime</span>
            </p>
            <p className="text-[10px] font-medium text-teal-200/75">Cloud ERP • RBAC UI</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Role Context Card */}
      <div className="border-b border-white/10 px-3.5 py-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.06] p-2.5">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold text-white"
              style={{ backgroundColor: role.colorHex }}
            >
              {role.avatarInitials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{role.userName}</p>
              <p className="truncate text-[10px] font-semibold text-amber-300">{role.name}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[10px]">
            <span className="text-slate-300">
              {role.allowedModules.length} of {ALL_MODULES.length} modules
            </span>
            <button
              type="button"
              onClick={() => setShowLocked((v) => !v)}
              className="font-semibold text-teal-300 hover:text-teal-200"
            >
              {showLocked ? 'Hide locked' : 'Show locked'}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Modules */}
      <nav className="dark-scroll flex-1 space-y-4 overflow-y-auto px-2.5 py-3">
        {CATEGORIES.map((cat) => {
          const items = ALL_MODULES.filter((m) => {
            if (m.category !== cat) return false
            if (showLocked) return true
            return canAccessModule(role, m.id)
          })
          if (items.length === 0) return null

          return (
            <div key={cat}>
              <p className="mb-1 px-2.5 text-[10px] font-bold tracking-wider text-slate-400/80 uppercase">
                {cat}
              </p>
              <div className="space-y-0.5">
                {items.map((m) => {
                  const Icon = MODULE_ICONS[m.id]
                  const allowed = canAccessModule(role, m.id)
                  const readOnly = allowed && isReadOnly(role, m.id)
                  const active = activeModule === m.id

                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={!allowed}
                      onClick={() => {
                        onSelectModule(m.id)
                        setMobileOpen(false)
                      }}
                      className={cn(
                        'group flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-all',
                        active
                          ? 'bg-amber-400 text-[#0B2538] font-bold shadow-sm'
                          : allowed
                            ? 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
                            : 'cursor-not-allowed text-slate-500/75 opacity-60'
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0',
                            active ? 'text-[#0B2538]' : allowed ? 'text-teal-300/90' : 'text-slate-500'
                          )}
                        />
                        <span className="truncate">{m.shortLabel}</span>
                      </span>
                      <span className="ml-1 flex shrink-0 items-center gap-1">
                        {!allowed && <Lock className="h-3 w-3 text-slate-500" />}
                        {readOnly && !active && (
                          <span title="Read-only access">
                            <Eye className="h-3 w-3 text-amber-300/70" />
                          </span>
                        )}
                        {allowed && !readOnly && m.number && (
                          <span
                            className={cn(
                              'font-mono text-[9px] font-bold',
                              active ? 'text-[#0B2538]/70' : 'text-slate-400/70'
                            )}
                          >
                            {String(m.number).padStart(2, '0')}
                          </span>
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-rose-500/20 hover:text-rose-200"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out / Switch Account
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#F4F6F9]">
      {/* Desktop Sidebar */}
      <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 h-full w-64 shadow-2xl">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Company Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCompanyMenu((v) => !v)
                  setRoleMenu(false)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition-colors hover:bg-slate-100"
              >
                <Building2 className="h-4 w-4 shrink-0 text-teal-700" />
                <div className="min-w-0">
                  <p className="max-w-[160px] truncate text-xs font-bold text-slate-900 sm:max-w-[230px]">
                    {activeCompany.name}
                  </p>
                  <p className="hidden text-[10px] text-slate-500 sm:block">
                    {activeCompany.financialYear} • GSTIN: {activeCompany.gstin}
                  </p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {companyMenu && (
                <div className="absolute left-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Select Company (Alt+F3)
                  </p>
                  {companies.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onSelectCompany(c.id)
                        setCompanyMenu(false)
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors',
                        c.id === activeCompany.id ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-slate-900">{c.name}</p>
                        <p className="font-mono text-[10px] text-slate-500">
                          {c.state} • {c.financialYear}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                          c.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        )}
                      >
                        {c.status}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            {/* Alt+G Go To Search Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-slate-300 hover:bg-white md:inline-flex"
            >
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <span>Go To module...</span>
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                Alt+G
              </kbd>
            </button>

            {/* Quick Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v)
                  setRoleMenu(false)
                  setCompanyMenu(false)
                }}
                className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                title="Alerts & Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                  <p className="text-xs font-bold text-slate-900">Alerts & Due Dates</p>
                  <div className="mt-2.5 space-y-2 text-[11px]">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-900">
                      <p className="font-bold">GSTR-1 Filing Due</p>
                      <p className="text-amber-700">148 B2B invoices ready for Dec 2026 (due 11-Jan).</p>
                    </div>
                    <div className="rounded-lg bg-rose-50 p-2.5 text-rose-900">
                      <p className="font-bold">3 Low-Stock Items + 2 Expiring Batches</p>
                      <p className="text-rose-700">Organic NPK Fertilizer & Bio-Pesticide need reorder.</p>
                    </div>
                    <div className="rounded-lg bg-sky-50 p-2.5 text-sky-900">
                      <p className="font-bold">BRS Unreconciled: 3 Bank Entries</p>
                      <p className="text-sky-700">HDFC & ICICI pending matching total ₹3,89,400.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Instant Role Switcher (Demo RBAC UX) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setRoleMenu((v) => !v)
                  setCompanyMenu(false)
                  setNotifOpen(false)
                }}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-extrabold text-white"
                  style={{ backgroundColor: role.colorHex }}
                >
                  {role.avatarInitials}
                </span>
                <span className="hidden sm:inline">{role.shortName}</span>
                <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {roleMenu && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  <p className="px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Switch Role Dashboard (RBAC Demo)
                  </p>
                  {ROLE_LIST.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        onSwitchRole(r.id)
                        setRoleMenu(false)
                      }}
                      className={cn(
                        'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors',
                        r.id === role.id ? 'bg-slate-100 font-bold' : 'hover:bg-slate-50'
                      )}
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold text-white"
                        style={{ backgroundColor: r.colorHex }}
                      >
                        {r.avatarInitials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-slate-900">{r.name}</p>
                        <p className="truncate text-[10px] text-slate-500">
                          {r.allowedModules.length} modules • {r.badge}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-[1440px] animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  )
}
