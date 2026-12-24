import React, { useState } from 'react'
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  Building2,
  CheckCircle2,
  Sparkles,
  KeyRound,
  Mail,
} from 'lucide-react'
import { ROLE_LIST, ROLES } from '../../data/rbac'
import type { RoleId } from '../../types/tally'
import { cn } from '../../utils/format'

export function LoginScreen({ onLogin }: { onLogin: (roleId: RoleId) => void }) {
  const [selectedRole, setSelectedRole] = useState<RoleId>('owner')
  const [email, setEmail] = useState(ROLES.owner.email)
  const [password, setPassword] = useState('••••••••••••')

  const role = ROLES[selectedRole]

  const pickRole = (id: RoleId) => {
    setSelectedRole(id)
    setEmail(ROLES[id].email)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(selectedRole)
  }

  return (
    <div className="min-h-screen bg-[#071B2A] text-white lg:grid lg:grid-cols-12">
      {/* Left Brand & Architecture Showcase */}
      <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
        {/* Background Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 font-extrabold text-[#071B2A] shadow-lg shadow-amber-500/20">
              TP
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-white">
                Tally<span className="text-amber-300">Prime</span>
              </p>
              <p className="text-[11px] font-medium tracking-wider text-teal-200/80 uppercase">
                Cloud ERP • Role-Based Suite
              </p>
            </div>
          </div>

          <div className="mt-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> Interactive UI/UX Prototype • All 16 Modules
            </span>
            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-white lg:text-4xl">
              One ERP platform.
              <br />
              <span className="text-amber-300">8 bespoke role dashboards.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Sign in with any organizational role to unlock a tailored sidebar, granular CRUD
              permissions, GST & accounting workflows, and executive dashboards powered by the
              complete TallyPrime module architecture.
            </p>
          </div>

          {/* Workflow Strip */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs">
            <p className="text-[11px] font-bold tracking-wider text-teal-200 uppercase">
              Complete Business Workflow
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-200">
              {[
                '1. Company Creation',
                '2. Groups & Ledgers',
                '3. Purchase & Sales',
                '4. Inventory & GST',
                '5. Payments & Receipts',
                '6. Final Accounts & MIS',
              ].map((step) => (
                <div key={step} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Role Permission Summary */}
        <div className="relative z-10 mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-wider text-slate-300 uppercase">
              Selected Role Preview
            </p>
            <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
              {role.badge}
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-white">{role.name}</p>
          <p className="mt-0.5 text-xs text-slate-300">{role.securityLevel}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(['view', 'create', 'alter', 'delete', 'export', 'audit'] as const).map((perm) => (
              <span
                key={perm}
                className={cn(
                  'rounded-md px-2 py-0.5 text-[10px] font-bold uppercase',
                  role.permissions[perm]
                    ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
                    : 'bg-white/5 text-slate-500 line-through'
                )}
              >
                {perm}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            Accesses <strong className="text-white">{role.allowedModules.length}</strong> modules (
            <strong className="text-amber-300">{role.readOnlyModules.length}</strong> read-only)
          </p>
        </div>
      </div>

      {/* Right Interactive RBAC Role Picker & Login Form */}
      <div className="flex flex-col justify-center bg-[#F4F6F9] p-6 text-slate-900 lg:col-span-7 lg:p-10">
        <div className="mx-auto w-full max-w-2xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Sign in to TallyPrime Workspace
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose a role card below to preview its dedicated dashboard & permissions.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
              <Building2 className="h-3.5 w-3.5 text-teal-600" /> FY 2026-27 • 3 Companies
            </span>
          </div>

          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ROLE_LIST.map((r) => {
              const active = r.id === selectedRole
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => pickRole(r.id)}
                  className={cn(
                    'flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all',
                    active
                      ? 'border-[#0B2538] bg-white shadow-md ring-2 ring-[#0B2538]/15'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
                  )}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white shadow-xs"
                    style={{ backgroundColor: r.colorHex }}
                  >
                    {r.avatarInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="truncate text-xs font-bold text-slate-900">{r.name}</p>
                      {active && <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />}
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">{r.tagline}</p>
                    <div className="mt-1.5 flex items-center gap-2 text-[10px] font-semibold">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">
                        {r.allowedModules.length} modules
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="truncate text-teal-700">{r.userName}</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Credentials Box */}
          <form
            onSubmit={handleSubmit}
            className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[11px] font-bold tracking-wide text-slate-600 uppercase">
                  User ID / Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-xs font-medium text-slate-900 outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold tracking-wide text-slate-600 uppercase">
                  TallyVault Password
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-xs font-medium text-slate-900 outline-none focus:border-teal-600 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Lock className="h-3.5 w-3.5 text-emerald-600" />
                Demo mode: password pre-filled • Switch roles anytime inside the app
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2538] px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-[#133853]"
              >
                Enter {role.shortName} Dashboard
                <ArrowRight className="h-4 w-4 text-amber-300" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
