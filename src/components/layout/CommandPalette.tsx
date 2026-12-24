import { useState } from 'react'
import { Search, Lock, ArrowRight, Command } from 'lucide-react'
import { ALL_MODULES, canAccessModule } from '../../data/rbac'
import type { ModuleId, RoleDefinition } from '../../types/tally'
import { cn } from '../../utils/format'

export function CommandPalette({
  open,
  role,
  onClose,
  onNavigate,
}: {
  open: boolean
  role: RoleDefinition
  onClose: () => void
  onNavigate: (moduleId: ModuleId) => void
}) {
  const [query, setQuery] = useState('')

  const handleClose = () => {
    setQuery('')
    onClose()
  }

  if (!open) return null

  const filtered = ALL_MODULES.filter((m) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      m.label.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.subFeatures.some((s) => s.toLowerCase().includes(q))
    )
  })

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-20 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
          <Search className="h-4 w-4 text-teal-600" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Go To (Alt+G) — search any of 16 modules, reports, vouchers, GST..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500">
            ESC
          </kbd>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">No matching TallyPrime module found.</p>
          ) : (
            filtered.map((m) => {
              const allowed = canAccessModule(role, m.id)
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={!allowed}
                  onClick={() => {
                    onNavigate(m.id)
                    handleClose()
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all',
                    allowed
                      ? 'hover:bg-slate-100'
                      : 'cursor-not-allowed opacity-45'
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {m.number && (
                        <span className="rounded bg-[#0B2538]/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0B2538]">
                          M{String(m.number).padStart(2, '0')}
                        </span>
                      )}
                      <span className="text-xs font-bold text-slate-900">{m.label}</span>
                      <span className="text-[10px] text-slate-400">{m.category}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">
                      {m.subFeatures.slice(0, 5).join(' • ')}
                    </p>
                  </div>
                  <div className="ml-3 flex items-center gap-2">
                    {!allowed ? (
                      <Lock className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <>
                        {m.shortcut && (
                          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500">
                            {m.shortcut}
                          </kbd>
                        )}
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </>
                    )}
                  </div>
                </button>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Command className="h-3 w-3" /> TallyPrime Go To Navigation
          </span>
          <span>
            Role: <strong className="text-slate-700">{role.shortName}</strong> ({role.allowedModules.length}{' '}
            unlocked)
          </span>
        </div>
      </div>
    </div>
  )
}
