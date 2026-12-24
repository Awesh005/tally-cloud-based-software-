import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  TrendingUp,
  IndianRupee,
  Wallet,
  ReceiptText,
  FileSpreadsheet,
  Boxes,
  ShoppingCart,
  AlertTriangle,
  Landmark,
  Users,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Clock,
  Eye,
  Lock,
  Printer,
  MessageCircle,
  CalendarClock,
} from 'lucide-react'
import type { CompanyInfo, ModalPreviewState, ModuleId, RoleDefinition } from '../../types/tally'
import {
  AGEING_DATA,
  AUDIT_LOGS,
  BANK_TXNS,
  CASH_FLOW_DATA,
  DEPARTMENT_BUDGET_DATA,
  EMPLOYEES,
  GST_RETURNS,
  MONTHLY_REVENUE_DATA,
  OUTSTANDING_BILLS,
  PURCHASE_DOCS,
  SALES_INVOICES,
  STOCK_ITEMS,
  VOUCHERS,
} from '../../data/mockData'
import { ALL_MODULES, canAccessModule } from '../../data/rbac'
import { formatCompactINR, formatINR } from '../../utils/format'
import { ActionButton, Card, KpiCard, StatusBadge } from '../ui/Primitives'

const CHART_COLORS = ['#0B2538', '#0E7490', '#10B981', '#F5B700', '#7C3AED']

function DashboardHero({
  role,
  company,
  onNavigate,
}: {
  role: RoleDefinition
  company: CompanyInfo
  onNavigate: (m: ModuleId) => void
}) {
  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl bg-[#0B2538] p-5 text-white shadow-md lg:p-6">
      <div className="pointer-events-none absolute -top-20 -right-12 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl" />
      <div className="pointer-events-none absolute right-28 -bottom-16 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl" />
      <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25"
              style={{ backgroundColor: role.colorHex }}
            >
              {role.badge}
            </span>
            <span className="text-[11px] font-medium text-teal-200">{role.securityLevel}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight">{role.dashboardTitle}</h1>
          <p className="mt-1 max-w-2xl text-xs text-slate-300 lg:text-sm">
            {role.dashboardSubtitle} • Active Company:{' '}
            <strong className="text-amber-300">{company.name}</strong> ({company.financialYear})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canAccessModule(role, 'workflow') && (
            <ActionButton variant="gold" onClick={() => onNavigate('workflow')}>
              Business Workflow
              <ArrowRight className="h-3.5 w-3.5" />
            </ActionButton>
          )}
          {canAccessModule(role, 'export_comm') && (
            <ActionButton
              variant="secondary"
              className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              onClick={() => onNavigate('export_comm')}
            >
              Export Reports
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  )
}

function AccessibleModulesGrid({
  role,
  onNavigate,
}: {
  role: RoleDefinition
  onNavigate: (m: ModuleId) => void
}) {
  const mods = ALL_MODULES.filter((m) => m.number)
  return (
    <Card
      title={`Module Access Map — ${role.shortName} Role`}
      subtitle={`${role.allowedModules.length - 2 < 0 ? 0 : role.allowedModules.filter((x) => !['dashboard', 'workflow'].includes(x)).length} of 16 TallyPrime modules unlocked for this role`}
      className="mt-5"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        {mods.map((m) => {
          const allowed = canAccessModule(role, m.id)
          const ro = role.readOnlyModules.includes(m.id)
          return (
            <button
              key={m.id}
              type="button"
              disabled={!allowed}
              onClick={() => onNavigate(m.id)}
              className={`rounded-xl border p-2.5 text-left transition-all ${
                allowed
                  ? 'border-slate-200 bg-slate-50/80 hover:border-teal-500 hover:bg-white hover:shadow-xs'
                  : 'cursor-not-allowed border-dashed border-slate-200 bg-slate-50/40 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-slate-500">
                  M{String(m.number).padStart(2, '0')}
                </span>
                {!allowed ? (
                  <Lock className="h-3 w-3 text-slate-400" />
                ) : ro ? (
                  <Eye className="h-3 w-3 text-amber-600" />
                ) : (
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                )}
              </div>
              <p className="mt-1.5 truncate text-[11px] font-bold text-slate-800">{m.shortLabel}</p>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

export function RoleDashboard({
  role,
  company,
  onNavigate,
  onOpenModal,
}: {
  role: RoleDefinition
  company: CompanyInfo
  onNavigate: (m: ModuleId) => void
  onOpenModal: (m: ModalPreviewState) => void
}) {
  return (
    <div>
      <DashboardHero role={role} company={company} onNavigate={onNavigate} />

      {role.id === 'owner' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="FY Turnover (Sales)" value={formatCompactINR(company.revenue)} trend="+18.4%" subtext="vs last FY" icon={TrendingUp} accent="emerald" onClick={() => onNavigate('sales')} />
            <KpiCard title="Net Profit (YTD)" value={formatCompactINR(company.profit)} trend="+14.2%" subtext="17.3% margin" icon={IndianRupee} accent="navy" onClick={() => onNavigate('financials')} />
            <KpiCard title="Cash & Bank Liquidity" value={formatCompactINR(company.cashBalance)} trend="+6.8%" subtext="2 active banks" icon={Wallet} accent="teal" onClick={() => onNavigate('banking')} />
            <KpiCard title="Stock Valuation" value={formatCompactINR(company.stockValue)} trend="3 low SKUs" trendUp={false} subtext="4 godowns" icon={Boxes} accent="amber" onClick={() => onNavigate('inventory')} />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Revenue, Purchase & Net Profit Trend" subtitle="FY 2026-27 Monthly Performance (INR)" className="xl:col-span-8">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MONTHLY_REVENUE_DATA}>
                    <defs>
                      <linearGradient id="gSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0E7490" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#0E7490" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Area type="monotone" dataKey="sales" name="Sales" stroke="#0E7490" strokeWidth={2.5} fill="url(#gSales)" />
                    <Area type="monotone" dataKey="purchase" name="Purchase" stroke="#F5B700" strokeWidth={2} fill="transparent" />
                    <Area type="monotone" dataKey="profit" name="Net Profit" stroke="#10B981" strokeWidth={2} fill="url(#gProfit)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card title="Executive Action Snapshot" subtitle="Pending items across departments" className="xl:col-span-4">
              <div className="space-y-2.5 text-xs">
                {[
                  { label: 'GST Output vs ITC (Dec)', value: '₹2.62 L net payable', action: () => onNavigate('gst'), tag: 'Due 20 Jan', color: 'amber' },
                  { label: 'Receivables Overdue', value: formatCompactINR(company.receivables), action: () => onNavigate('outstanding'), tag: 'Follow-up', color: 'rose' },
                  { label: 'Payables Upcoming', value: formatCompactINR(company.payables), action: () => onNavigate('banking'), tag: 'Next 15d', color: 'blue' },
                  { label: 'Edit Log Alterations (24h)', value: '6 events recorded', action: () => onNavigate('data_security'), tag: 'Audit', color: 'emerald' },
                  { label: 'Monthly Payroll Run', value: '₹3.24 L (6 staff)', action: () => onNavigate('payroll'), tag: 'Ready', color: 'violet' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-left transition-colors hover:border-slate-300 hover:bg-white"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{item.label}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{item.value}</p>
                    </div>
                    <span className="rounded-full bg-[#0B2538]/10 px-2 py-0.5 text-[10px] font-bold text-[#0B2538]">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Card title="Recent Day Book Vouchers" right={<ActionButton variant="ghost" onClick={() => onNavigate('vouchers')}>Open Vouchers</ActionButton>}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                    <tr>
                      <th className="py-2">Voucher</th>
                      <th className="py-2">Type</th>
                      <th className="py-2">Party</th>
                      <th className="py-2 text-right">Amount</th>
                      <th className="py-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {VOUCHERS.slice(0, 5).map((v) => (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <td className="py-2.5 font-mono text-[11px] font-semibold text-slate-800">{v.number}</td>
                        <td className="py-2.5 text-slate-600">{v.type}</td>
                        <td className="py-2.5 font-medium text-slate-900">{v.party}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums">{formatINR(v.amount)}</td>
                        <td className="py-2.5 text-right"><StatusBadge status={v.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card title="Department Budget vs Actual" right={<ActionButton variant="ghost" onClick={() => onNavigate('cost_budget')}>View Budgets</ActionButton>}>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DEPARTMENT_BUDGET_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="dept" tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(v) => v.split(' ')[0]} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10, fill: '#64748B' }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Bar dataKey="budget" name="Budget" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="actual" name="Actual" fill="#0B2538" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'accountant' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Trial Balance Status" value="Matched" subtext="Dr = Cr ₹6.48 Cr" icon={CheckCircle2} accent="emerald" onClick={() => onNavigate('financials')} />
            <KpiCard title="Pending Vouchers" value="2 Entries" trend="Review" trendUp={false} subtext="Journal & Reversing" icon={FileSpreadsheet} accent="amber" onClick={() => onNavigate('vouchers')} />
            <KpiCard title="Available ITC (GSTR-2B)" value="₹6.14 L" trend="98% matched" subtext="Dec 2026 pool" icon={ReceiptText} accent="teal" onClick={() => onNavigate('gst')} />
            <KpiCard title="Gross Profit Margin" value="26.8%" trend="+1.9%" subtext="FY 2026-27" icon={TrendingUp} accent="navy" onClick={() => onNavigate('mis_reports')} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Voucher Entry Queue (All 10 Types)" subtitle="Click to post or alter entries" right={<ActionButton onClick={() => onNavigate('vouchers')}>New Voucher (V)</ActionButton>} className="xl:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                    <tr><th className="py-2">Number</th><th className="py-2">Type</th><th className="py-2">Party / Ledger</th><th className="py-2 text-right">Amount</th><th className="py-2 text-right">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {VOUCHERS.slice(0, 7).map((v) => (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <td className="py-2.5 font-mono text-[11px] font-semibold">{v.number}</td>
                        <td className="py-2.5">{v.type}</td>
                        <td className="py-2.5 font-medium">{v.party}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums">{formatINR(v.amount)}</td>
                        <td className="py-2.5 text-right"><StatusBadge status={v.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Output GST vs Input Tax Credit" subtitle="Monthly tax bridge" className="xl:col-span-5">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MONTHLY_REVENUE_DATA.slice(-6)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Bar dataKey="gstOut" name="Output GST" fill="#0B2538" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="itc" name="Eligible ITC" fill="#0E7490" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'sales' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Dec Sales Revenue" value="₹58.40 L" trend="+12.5%" subtext="vs Nov 2026" icon={TrendingUp} accent="emerald" onClick={() => onNavigate('sales')} />
            <KpiCard title="Active Orders & Quotes" value="₹14.28 L" subtext="4 open pipeline docs" icon={FileSpreadsheet} accent="teal" onClick={() => onNavigate('sales')} />
            <KpiCard title="Receivables Due" value={formatCompactINR(company.receivables)} trend="1 overdue" trendUp={false} subtext="Follow-up needed" icon={Clock} accent="rose" onClick={() => onNavigate('outstanding')} />
            <KpiCard title="Target Achievement" value="94.2%" trend="+6.1%" subtext="Q3 target ₹62 L" icon={CheckCircle2} accent="navy" />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Recent Sales Invoices & Dispatch" right={<ActionButton onClick={() => onNavigate('sales')}>Create GST Invoice (F8)</ActionButton>} className="xl:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                    <tr><th className="py-2">Invoice</th><th className="py-2">Customer</th><th className="py-2">Type</th><th className="py-2 text-right">Total</th><th className="py-2 text-right">Status</th><th className="py-2 text-right">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SALES_INVOICES.slice(0, 6).map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50">
                        <td className="py-2.5 font-mono text-[11px] font-semibold">{inv.invoiceNo}</td>
                        <td className="py-2.5 font-medium">{inv.party}</td>
                        <td className="py-2.5 text-slate-500">{inv.type}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums">{formatINR(inv.total)}</td>
                        <td className="py-2.5 text-right"><StatusBadge status={inv.status} /></td>
                        <td className="py-2.5 text-right">
                          <div className="inline-flex gap-1">
                            <button type="button" onClick={() => onOpenModal({ type: 'invoice', invoice: inv })} className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900" title="Print Invoice"><Printer className="h-3.5 w-3.5" /></button>
                            <button type="button" onClick={() => onOpenModal({ type: 'whatsapp', partyName: inv.party })} className="rounded p-1 text-emerald-600 hover:bg-emerald-50" title="WhatsApp Share"><MessageCircle className="h-3.5 w-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Monthly Sales Trend" className="xl:col-span-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MONTHLY_REVENUE_DATA.slice(-6)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Area type="monotone" dataKey="sales" stroke="#059669" fill="#059669" fillOpacity={0.18} strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'inventory' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Total Stock Value" value={formatCompactINR(company.stockValue)} subtext="8 active SKU groups" icon={Boxes} accent="amber" onClick={() => onNavigate('inventory')} />
            <KpiCard title="Below Reorder Level" value="3 SKUs" trend="Action needed" trendUp={false} subtext="NPK, Solar Pump, Soybean" icon={AlertTriangle} accent="rose" onClick={() => onNavigate('inventory')} />
            <KpiCard title="Open Purchase Orders" value="₹3.99 L" subtext="1 approved • 1 pending" icon={ShoppingCart} accent="teal" onClick={() => onNavigate('purchase')} />
            <KpiCard title="Batches Expiring (45d)" value="2 Batches" trend="FIFO alert" trendUp={false} subtext="Bio-Pesticide & NPK" icon={CalendarClock} accent="navy" onClick={() => onNavigate('inventory')} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Stock Alert Watchlist" right={<ActionButton onClick={() => onNavigate('inventory')}>Manage Godowns</ActionButton>} className="xl:col-span-7">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                    <tr><th className="py-2">Item</th><th className="py-2">Godown</th><th className="py-2 text-right">Qty / Min</th><th className="py-2">Expiry</th><th className="py-2 text-right">Health</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {STOCK_ITEMS.map((s) => {
                      const low = s.qty < s.reorderLevel
                      return (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="py-2.5"><p className="font-semibold text-slate-900">{s.name}</p><p className="font-mono text-[10px] text-slate-400">Batch: {s.batchNo}</p></td>
                          <td className="py-2.5 text-slate-600">{s.godown}</td>
                          <td className="py-2.5 text-right font-semibold tabular-nums">{s.qty} / <span className="text-slate-400">{s.reorderLevel}</span></td>
                          <td className="py-2.5 text-slate-600">{s.expiryDate}</td>
                          <td className="py-2.5 text-right"><StatusBadge status={low ? 'Overdue' : 'Active'} /></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Procurement Pipeline" right={<ActionButton variant="ghost" onClick={() => onNavigate('purchase')}>Open POs</ActionButton>} className="xl:col-span-5">
              <div className="space-y-2.5 text-xs">
                {PURCHASE_DOCS.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div>
                      <p className="font-mono text-[11px] font-bold text-slate-900">{p.docNo} • {p.type}</p>
                      <p className="text-[11px] text-slate-500">{p.supplier}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold tabular-nums">{formatINR(p.total)}</p>
                      <div className="mt-1"><StatusBadge status={p.status} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'tax' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Output GST (Dec)" value="₹8.76 L" subtext="CGST + SGST + IGST" icon={ReceiptText} accent="violet" onClick={() => onNavigate('gst')} />
            <KpiCard title="Eligible ITC (2B)" value="₹6.14 L" trend="98.2% match" subtext="Auto-reconciled" icon={CheckCircle2} accent="emerald" onClick={() => onNavigate('gst')} />
            <KpiCard title="Net GST Payable" value="₹2.62 L" trend="Due 20 Jan" trendUp={false} subtext="GSTR-3B liability" icon={CalendarClock} accent="amber" onClick={() => onNavigate('gst')} />
            <KpiCard title="E-Invoice IRNs Ready" value="148 / 150" subtext="2 pending generation" icon={FileSpreadsheet} accent="teal" onClick={() => onNavigate('gst')} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Statutory Filing Calendar (GST / TDS / TCS)" right={<ActionButton onClick={() => onNavigate('gst')}>Open GST Studio</ActionButton>} className="xl:col-span-7">
              <div className="space-y-2.5 text-xs">
                {GST_RETURNS.map((r) => (
                  <div key={r.returnName} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <div>
                      <p className="font-bold text-slate-900">{r.returnName}</p>
                      <p className="text-[11px] text-slate-500">{r.period} • Due: {r.dueDate} • {r.invoices} docs</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold tabular-nums">{formatINR(r.taxAmount)}</span>
                      <StatusBadge status={r.status} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card title="CGST / SGST / IGST Split (Dec)" className="xl:col-span-5">
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'CGST Output', value: 284000 },
                        { name: 'SGST Output', value: 284000 },
                        { name: 'IGST Output', value: 308000 },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={56}
                      outerRadius={86}
                      paddingAngle={4}
                    >
                      {[0, 1, 2].map((i) => (
                        <Cell key={i} fill={CHART_COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-[11px] font-semibold text-slate-600">
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#0B2538]" />CGST</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#0E7490]" />SGST</span>
                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />IGST</span>
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'finance' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Total Liquid Cash" value={formatCompactINR(company.cashBalance)} trend="+6.8%" subtext="HDFC + ICICI + Cash" icon={Landmark} accent="blue" onClick={() => onNavigate('banking')} />
            <KpiCard title="Unreconciled BRS" value="3 Items" trend="₹3.89 L" trendUp={false} subtext="Pending bank date" icon={AlertTriangle} accent="amber" onClick={() => onNavigate('banking')} />
            <KpiCard title="Total Receivables" value={formatCompactINR(company.receivables)} subtext="38 avg DSO" icon={TrendingUp} accent="emerald" onClick={() => onNavigate('outstanding')} />
            <KpiCard title="Total Payables" value={formatCompactINR(company.payables)} subtext="2 due this week" icon={Clock} accent="rose" onClick={() => onNavigate('outstanding')} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Cash Inflow vs Outflow" subtitle="6-month treasury liquidity" className="xl:col-span-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CASH_FLOW_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Bar dataKey="inflow" name="Inflow" fill="#10B981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="outflow" name="Outflow" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card title="Receivables vs Payables Ageing" subtitle="Bucket breakdown (INR)" className="xl:col-span-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={AGEING_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="bucket" tick={{ fontSize: 11 }} />
                    <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Bar dataKey="receivable" name="Receivable" fill="#0B2538" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="payable" name="Payable" fill="#F5B700" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
          <Card title="Bank Reconciliation Quick Queue" className="mt-5" right={<ActionButton onClick={() => onNavigate('banking')}>Open BRS & Cheques</ActionButton>}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                  <tr><th className="py-2">Date</th><th className="py-2">Particulars</th><th className="py-2">Instrument</th><th className="py-2 text-right">Amount</th><th className="py-2 text-right">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BANK_TXNS.slice(0, 5).map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="py-2.5 text-slate-600">{b.date}</td>
                      <td className="py-2.5 font-medium text-slate-900">{b.particulars}</td>
                      <td className="py-2.5 font-mono text-[11px]">{b.instrumentNo}</td>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{formatINR(b.debit || b.credit)}</td>
                      <td className="py-2.5 text-right"><StatusBadge status={b.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {role.id === 'hr' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Active Employees" value={`${EMPLOYEES.length} Staff`} subtext="3 employee groups" icon={Users} accent="pink" onClick={() => onNavigate('payroll')} />
            <KpiCard title="Monthly Net Payroll" value={formatINR(EMPLOYEES.reduce((a, b) => a + b.netPay, 0))} trend="Dec 2026" subtext="4 processed • 2 pending" icon={IndianRupee} accent="navy" onClick={() => onNavigate('payroll')} />
            <KpiCard title="Avg Attendance" value="95.5%" trend="+1.2%" subtext="26 working days" icon={CheckCircle2} accent="emerald" onClick={() => onNavigate('payroll')} />
            <KpiCard title="PF + ESI + PT Dues" value="₹12,406" subtext="Employee share (Dec)" icon={ReceiptText} accent="teal" onClick={() => onNavigate('payroll')} />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-12">
            <Card title="Salary Processing Snapshot" right={<ActionButton onClick={() => onNavigate('payroll')}>Run Payroll Voucher</ActionButton>} className="xl:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                    <tr><th className="py-2">Employee</th><th className="py-2">Dept</th><th className="py-2 text-right">Attendance</th><th className="py-2 text-right">Net Pay</th><th className="py-2 text-right">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {EMPLOYEES.map((e) => (
                      <tr key={e.id} className="hover:bg-slate-50">
                        <td className="py-2.5"><p className="font-semibold text-slate-900">{e.name}</p><p className="text-[10px] text-slate-400">{e.empCode} • {e.designation}</p></td>
                        <td className="py-2.5 text-slate-600">{e.department}</td>
                        <td className="py-2.5 text-right tabular-nums">{e.attendanceDays}/{e.totalDays}</td>
                        <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(e.netPay)}</td>
                        <td className="py-2.5 text-right"><StatusBadge status={e.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <Card title="Department Payroll Split" className="xl:col-span-4">
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Sales', value: 100509 },
                        { name: 'Operations', value: 92785 },
                        { name: 'Finance', value: 81800 },
                        { name: 'HR & Admin', value: 48800 },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={3}
                    >
                      {[0, 1, 2, 3].map((i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </>
      )}

      {role.id === 'auditor' && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Audit Integrity Score" value="98.4%" subtext="MCA Edit Log Compliant" icon={CheckCircle2} accent="emerald" onClick={() => onNavigate('data_security')} />
            <KpiCard title="Edit Log Events (48h)" value={`${AUDIT_LOGS.length} Events`} subtext="1 altered • 1 deleted" icon={ShieldAlert} accent="amber" onClick={() => onNavigate('data_security')} />
            <KpiCard title="Exception Flags" value="4 Items" trend="Inspect" trendUp={false} subtext="Overdue & unreconciled" icon={AlertTriangle} accent="rose" onClick={() => onNavigate('mis_reports')} />
            <KpiCard title="Overdue > 90 Days" value="₹2.15 L" subtext={OUTSTANDING_BILLS[3].party} icon={Clock} accent="navy" onClick={() => onNavigate('outstanding')} />
          </div>
          <Card title="Recent Immutable Edit Log / Audit Trail (Read-Only)" className="mt-5" right={<ActionButton variant="secondary" onClick={() => onNavigate('data_security')}>Full Audit Console</ActionButton>}>
            <div className="space-y-2.5 text-xs">
              {AUDIT_LOGS.map((log) => (
                <div key={log.id} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#0B2538] px-2 py-0.5 text-[10px] font-bold text-amber-300">{log.action}</span>
                      <span className="font-mono text-[11px] font-bold text-slate-900">{log.target}</span>
                      <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">{log.version}</span>
                      <span className="text-[11px] text-slate-500">by <strong>{log.user}</strong> ({log.role})</span>
                    </div>
                    <p className="mt-1 text-slate-600">{log.detail}</p>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[10px] text-slate-400">
                    <p>{log.timestamp}</p>
                    <p>IP: {log.ip}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      <AccessibleModulesGrid role={role} onNavigate={onNavigate} />
    </div>
  )
}
