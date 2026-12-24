import { useState } from 'react'
import {
  ShieldCheck,
  DatabaseBackup,
  RefreshCw,
  Lock,
  FileSpreadsheet,
  FileText,
  FileCode2,
  Mail,
  Printer,
  MessageCircle,
  Upload,
  Globe,
  Server,
  CheckCircle2,
  Users,
} from 'lucide-react'
import { ALL_MODULES, ROLE_LIST, canAccessModule } from '../../data/rbac'
import { AUDIT_LOGS, COMPANIES, CURRENCIES, SALES_INVOICES } from '../../data/mockData'
import type { ModalPreviewState, RoleDefinition } from '../../types/tally'
import { formatCompactINR } from '../../utils/format'
import {
  ActionButton,
  Card,
  KpiCard,
  ModuleHeader,
  StatusBadge,
  SubTabBar,
} from '../ui/Primitives'

export function DataSecurityModule({
  activeRole,
  readOnly,
  onNotify,
}: {
  activeRole: RoleDefinition
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('RBAC User Matrix')

  return (
    <div>
      <ModuleHeader
        moduleNumber={14}
        title="Data Management & Security"
        subtitle="Backup, Restore, Migration, Synchronization, User Management, RBAC Security Levels, TallyVault, Audit Trail & Repair"
        shortcut="Alt+Y"
        readOnly={readOnly}
        actions={
          <ActionButton
            icon={DatabaseBackup}
            disabled={readOnly}
            onClick={() => onNotify('Encrypted TallyDrive backup started (BAT_FY2627.zip).')}
          >
            Backup Now
          </ActionButton>
        }
      />

      <SubTabBar
        tabs={['RBAC User Matrix', 'Audit Trail (Edit Log)', 'Backup & Restore', 'TallyVault & Repair']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'RBAC User Matrix' && (
        <Card
          title="Role-Based Access Control (RBAC) Matrix"
          subtitle="Live view of which of the 16 TallyPrime modules each login role can access (✓ Full, R Read-Only, — Locked)"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead className="border-b border-slate-200 bg-slate-50 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="sticky left-0 bg-slate-50 py-2.5 pl-3">Module</th>
                  {ROLE_LIST.map((r) => (
                    <th
                      key={r.id}
                      className={`px-2 py-2.5 text-center ${
                        r.id === activeRole.id ? 'bg-amber-50 text-[#0B2538]' : ''
                      }`}
                    >
                      {r.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ALL_MODULES.filter((m) => m.number).map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="sticky left-0 bg-white py-2 pl-3 font-semibold text-slate-900 whitespace-nowrap">
                      <span className="mr-1.5 font-mono text-[10px] text-slate-400">
                        M{String(m.number).padStart(2, '0')}
                      </span>
                      {m.shortLabel}
                    </td>
                    {ROLE_LIST.map((r) => {
                      const ok = canAccessModule(r, m.id)
                      const ro = ok && r.readOnlyModules.includes(m.id)
                      return (
                        <td
                          key={r.id}
                          className={`px-2 py-2 text-center ${r.id === activeRole.id ? 'bg-amber-50/40' : ''}`}
                        >
                          {!ok ? (
                            <span className="text-slate-300">—</span>
                          ) : ro ? (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-100 text-[10px] font-bold text-amber-800">
                              R
                            </span>
                          ) : (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-100 text-[10px] font-bold text-emerald-700">
                              ✓
                            </span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Audit Trail (Edit Log)' && (
        <Card title="TallyPrime Edit Log / Immutable Audit Trail" subtitle="MCA compliant tracking of Created, Altered, Deleted & Exported events">
          <div className="space-y-2.5 text-xs">
            {AUDIT_LOGS.map((l) => (
              <div key={l.id} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#0B2538] px-2 py-0.5 text-[10px] font-bold text-amber-300">{l.action}</span>
                    <span className="font-mono font-bold text-slate-900">{l.target}</span>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px]">{l.version}</span>
                    <span className="text-slate-500">• {l.user} ({l.role})</span>
                  </div>
                  <p className="mt-1 text-slate-600">{l.detail}</p>
                </div>
                <div className="text-right font-mono text-[10px] text-slate-400">
                  <p>{l.timestamp}</p>
                  <p>IP: {l.ip}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Backup & Restore' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <Card title="Automated Cloud Backups" subtitle="Daily AES-256 snapshots">
            <div className="space-y-2.5">
              {[
                { file: 'BAT_FY2627_20261223.zip', size: '142 MB', time: '23-Dec 22:00' },
                { file: 'BAT_FY2627_20261222.zip', size: '140 MB', time: '22-Dec 22:00' },
                { file: 'BAT_FY2627_20261221.zip', size: '139 MB', time: '21-Dec 22:00' },
              ].map((b) => (
                <div key={b.file} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                  <div>
                    <p className="font-mono font-bold text-slate-900">{b.file}</p>
                    <p className="text-[10px] text-slate-500">{b.size} • {b.time}</p>
                  </div>
                  <ActionButton variant="secondary" disabled={readOnly} onClick={() => onNotify(`Restore dry-run passed for ${b.file}`)}>
                    Restore
                  </ActionButton>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Data Migration & Sync" subtitle="Branch & Tally Server replication">
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-emerald-900">
                <span className="flex items-center gap-2 font-semibold"><RefreshCw className="h-4 w-4" /> Real-time Sync (3 Branches)</span>
                <StatusBadge status="Active" />
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">Last Migration Check</p>
                <p className="mt-0.5 text-slate-500">Tally.ERP 9 → TallyPrime Release 5.1 schema verified (0 errors)</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === 'TallyVault & Repair' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <Card title="TallyVault Encryption Status">
            <div className="flex items-center gap-3 rounded-xl bg-[#0B2538] p-4 text-white">
              <Lock className="h-8 w-8 text-amber-300" />
              <div>
                <p className="text-sm font-bold">AES-256 Vault Active</p>
                <p className="text-[11px] text-slate-300">Company name, ledgers & balances encrypted at rest.</p>
              </div>
            </div>
          </Card>
          <Card title="Rewrite / Data Repair Utility">
            <p className="text-slate-600">Run non-destructive integrity verification across vouchers, stock batches & GST ledger references.</p>
            <ActionButton className="mt-3" variant="secondary" disabled={readOnly} onClick={() => onNotify('Zero corruption found across 1,048 voucher records.')}>
              Run Data Integrity Check
            </ActionButton>
          </Card>
        </div>
      )}
    </div>
  )
}

export function ExportCommModule({
  onOpenModal,
  onNotify,
}: {
  onOpenModal: (m: ModalPreviewState) => void
  onNotify: (msg: string) => void
}) {
  const actions = [
    { title: 'Export to Excel', desc: 'XLSX workbooks with formulas for P&L, Registers & Stock', icon: FileSpreadsheet, color: 'text-emerald-700 bg-emerald-50', run: () => onNotify('Financial bundle exported as XLSX.') },
    { title: 'Export to PDF', desc: 'Formatted Balance Sheet, Invoices & Audit statements', icon: FileText, color: 'text-rose-700 bg-rose-50', run: () => onNotify('PDF report bundle generated.') },
    { title: 'Export to XML', desc: 'Tally XML schema for migration & CA software import', icon: FileCode2, color: 'text-violet-700 bg-violet-50', run: () => onNotify('Tally XML export completed.') },
    { title: 'Email Reports', desc: 'Send ledger statements & reminders via SMTP relay', icon: Mail, color: 'text-blue-700 bg-blue-50', run: () => onOpenModal({ type: 'email' }) },
    { title: 'Print Tax Invoice', desc: 'A4 / Thermal GST invoice with QR & IRN preview', icon: Printer, color: 'text-slate-800 bg-slate-100', run: () => onOpenModal({ type: 'invoice', invoice: SALES_INVOICES[0] }) },
    { title: 'WhatsApp Sharing', desc: 'One-click WhatsApp invoice & overdue reminder templates', icon: MessageCircle, color: 'text-emerald-700 bg-emerald-50', run: () => onOpenModal({ type: 'whatsapp', partyName: 'Mahalaxmi Agro Mart' }) },
    { title: 'Import Data', desc: 'Upload CSV / Excel / Bank statements & XML masters', icon: Upload, color: 'text-amber-700 bg-amber-50', run: () => onNotify('Import mapping wizard ready (Excel/XML/CSV).') },
  ]

  return (
    <div>
      <ModuleHeader
        moduleNumber={15}
        title="Export & Communication"
        subtitle="Export Excel/PDF/XML, Email Reports, Print Invoice, WhatsApp Sharing & Data Import workflows"
        shortcut="Alt+E"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {actions.map((a) => {
          const Icon = a.icon
          return (
            <Card key={a.title} className="flex flex-col">
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${a.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">{a.title}</h3>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-500">{a.desc}</p>
              <ActionButton variant="secondary" className="mt-4 justify-center" onClick={a.run}>
                Launch Tool
              </ActionButton>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export function AdvancedFeaturesModule({ readOnly }: { readOnly: boolean }) {
  return (
    <div>
      <ModuleHeader
        moduleNumber={16}
        title="Advanced Business Features"
        subtitle="Multi-Company, Multi-Currency, Multi-Godown, Multi-User Access, Remote Access, Connected Services, Edit Log & Server"
        shortcut="F11"
        readOnly={readOnly}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Connected Companies" value={`${COMPANIES.length} Entities`} subtext="Consolidated reporting" icon={Globe} accent="navy" />
        <KpiCard title="Active User Sessions" value="14 Users" subtext="Multi-user LAN + Cloud" icon={Users} accent="emerald" />
        <KpiCard title="Supported Currencies" value={`${CURRENCIES.length} Forex`} subtext="Live rate table" icon={CheckCircle2} accent="teal" />
        <KpiCard title="TallyPrime Server" value="99.98% Up" subtext="12ms avg query latency" icon={Server} accent="violet" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card title="Multi-Company Consolidation" subtitle="Live entity balances across GSTINs">
          <div className="space-y-2.5 text-xs">
            {COMPANIES.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div>
                  <p className="font-bold text-slate-900">{c.name}</p>
                  <p className="font-mono text-[10px] text-slate-500">{c.state} • {c.gstin}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold tabular-nums">{formatCompactINR(c.revenue)}</p>
                  <StatusBadge status={c.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Multi-Currency Exchange Rates" subtitle="Base Currency: INR (₹)">
          <div className="space-y-2 text-xs">
            {CURRENCIES.map((cur) => (
              <div key={cur.code} className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B2538] font-mono text-xs font-bold text-amber-300">
                    {cur.symbol}
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">{cur.code} — {cur.name}</p>
                    <p className="text-[10px] text-slate-500">{cur.base ? 'Base Accounting Currency' : 'Auto forex gain/loss enabled'}</p>
                  </div>
                </div>
                <span className="font-mono font-bold tabular-nums">₹{cur.rate.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Connected Services & Remote Access" className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {[
              { name: 'GSTN / NIC E-Invoice API', status: 'Active' },
              { name: 'Connected Banking (HDFC/ICICI)', status: 'Active' },
              { name: 'Remote Access Browser View', status: 'Active' },
              { name: 'TallyPrime Edit Log Engine', status: 'Active' },
            ].map((srv) => (
              <div key={srv.name} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="font-semibold text-slate-800">{srv.name}</span>
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
