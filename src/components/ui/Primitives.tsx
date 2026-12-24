import React from 'react'
import { Eye, Lock, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { cn, STATUS_STYLES } from '../../utils/format'

export function KpiCard({
  title,
  value,
  subtext,
  trend,
  trendUp = true,
  icon: Icon,
  accent = 'teal',
  onClick,
}: {
  title: string
  value: string
  subtext?: string
  trend?: string
  trendUp?: boolean
  icon: React.ComponentType<{ className?: string }>
  accent?: 'navy' | 'teal' | 'emerald' | 'amber' | 'rose' | 'violet' | 'blue' | 'pink'
  onClick?: () => void
}) {
  const accentMap: Record<string, string> = {
    navy: 'bg-slate-900/5 text-slate-800 border-slate-200',
    teal: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
    violet: 'bg-violet-50 text-violet-700 border-violet-100',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    pink: 'bg-pink-50 text-pink-700 border-pink-100',
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        'group rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150',
        onClick && 'cursor-pointer hover:border-slate-300 hover:shadow-md'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[12px] font-medium tracking-wide text-slate-500 uppercase">{title}</p>
        <div className={cn('rounded-lg border p-2', accentMap[accent])}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-2.5 flex items-baseline gap-2">
        <p className="text-[22px] font-bold tracking-tight text-slate-900 tabular-nums">{value}</p>
      </div>
      {(trend || subtext) && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          {trend && (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold',
                trendUp ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              )}
            >
              {trendUp ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {trend}
            </span>
          )}
          {subtext && <span className="text-slate-500">{subtext}</span>}
        </div>
      )}
    </div>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_STYLES[status] || 'bg-slate-100 text-slate-600 ring-slate-500/20'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset whitespace-nowrap',
        cls
      )}
    >
      {status}
    </span>
  )
}

export function ShortcutKey({ label }: { label: string }) {
  return (
    <kbd className="inline-flex items-center rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 shadow-[0_1px_0_rgba(15,23,42,0.06)]">
      {label}
    </kbd>
  )
}

export function ModuleHeader({
  moduleNumber,
  title,
  subtitle,
  readOnly,
  shortcut,
  actions,
}: {
  moduleNumber?: number
  title: string
  subtitle: string
  readOnly?: boolean
  shortcut?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {moduleNumber && (
            <span className="inline-flex items-center rounded-md bg-[#0B2538] px-2 py-0.5 text-[11px] font-bold tracking-wider text-amber-300">
              M{String(moduleNumber).padStart(2, '0')}
            </span>
          )}
          <h1 className="text-xl font-bold tracking-tight text-slate-900">{title}</h1>
          {shortcut && <ShortcutKey label={shortcut} />}
          {readOnly && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
              <Eye className="h-3 w-3" /> Read-Only Access
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function SubTabBar({
  tabs,
  activeTab,
  onChange,
}: {
  tabs: string[]
  activeTab: string
  onChange: (tab: string) => void
}) {
  return (
    <div className="mb-5 flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5">
      {tabs.map((tab) => {
        const active = tab === activeTab
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={cn(
              'shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap',
              active
                ? 'bg-[#0B2538] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            )}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}

export function Card({
  title,
  subtitle,
  right,
  children,
  className,
}: {
  title?: string
  subtitle?: string
  right?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
        className
      )}
    >
      {(title || right) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
          <div>
            {title && <h3 className="text-sm font-bold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
          {right}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  )
}

export function ActionButton({
  children,
  variant = 'primary',
  icon: Icon,
  disabled,
  onClick,
  className,
}: {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'gold' | 'danger' | 'ghost'
  icon?: React.ComponentType<{ className?: string }>
  disabled?: boolean
  onClick?: () => void
  className?: string
}) {
  const styles: Record<string, string> = {
    primary: 'bg-[#0B2538] text-white hover:bg-[#143954] shadow-sm',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
    gold: 'bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-sm font-bold',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45',
        styles[variant],
        className
      )}
    >
      {disabled ? <Lock className="h-3.5 w-3.5" /> : Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </button>
  )
}

export function ToastBanner({ message, onClose }: { message: string | null; onClose: () => void }) {
  if (!message) return null
  return (
    <div className="no-print fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-[#0B2538] px-4 py-3 text-xs font-medium text-white shadow-xl animate-fade-in">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ml-2 rounded px-1.5 py-0.5 text-slate-300 hover:bg-white/10 hover:text-white"
      >
        OK
      </button>
    </div>
  )
}
