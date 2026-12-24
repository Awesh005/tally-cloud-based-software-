import { useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import {
  PieChart,
  Clock,
  Target,
  BarChart3,
  MessageCircle,
  Mail,
  Download,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'
import {
  AGEING_DATA,
  CASH_FLOW_DATA,
  DEPARTMENT_BUDGET_DATA,
  OUTSTANDING_BILLS,
  PURCHASE_DOCS,
  RATIO_METRICS,
  SALES_INVOICES,
  STOCK_ITEMS,
  VOUCHERS,
} from '../../data/mockData'
import type { ModalPreviewState } from '../../types/tally'
import { formatCompactINR, formatINR } from '../../utils/format'
import {
  ActionButton,
  Card,
  KpiCard,
  ModuleHeader,
  StatusBadge,
  SubTabBar,
} from '../ui/Primitives'

export function FinancialAccountingModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Balance Sheet')

  return (
    <div>
      <ModuleHeader
        moduleNumber={10}
        title="Financial Accounting"
        subtitle="Journal Entries, Trial Balance, Trading Account, Profit & Loss, Balance Sheet, Cash/Fund Flow, Fixed Assets & Depreciation"
        shortcut="B / P"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Download} onClick={() => onNotify(`${tab} exported to PDF & Excel.`)}>
            Export Statement
          </ActionButton>
        }
      />

      <SubTabBar
        tabs={['Balance Sheet', 'Profit & Loss A/c', 'Trial Balance', 'Cash & Fund Flow', 'Fixed Assets & Depreciation']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Balance Sheet' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card title="Liabilities" subtitle="As at 24-Dec-2026 (T-Format View)">
            <div className="space-y-2 text-xs">
              {[
                { name: 'Capital Account', val: 18500000, sub: 'Share Capital & Reserves' },
                { name: 'Loans (Liability)', val: 5200000, sub: 'HDFC Term Loan' },
                { name: 'Current Liabilities', val: 5420000, sub: 'Creditors, Duties & Provisions' },
                { name: 'Profit & Loss A/c (Current YTD)', val: 8420000, sub: 'Transferred Net Profit' },
              ].map((r) => (
                <div key={r.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                  <div>
                    <p className="font-bold text-slate-900">{r.name}</p>
                    <p className="text-[10px] text-slate-500">{r.sub}</p>
                  </div>
                  <span className="font-mono font-bold tabular-nums">{formatINR(r.val)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-lg bg-[#0B2538] px-3.5 py-3 text-white">
                <span className="font-bold">Total Liabilities</span>
                <span className="font-mono text-sm font-extrabold text-amber-300 tabular-nums">₹3,75,40,000</span>
              </div>
            </div>
          </Card>

          <Card title="Assets" subtitle="As at 24-Dec-2026 (Matched)">
            <div className="space-y-2 text-xs">
              {[
                { name: 'Fixed Assets', val: 14280000, sub: 'Land, Building, Machinery, Vehicles' },
                { name: 'Investments', val: 2800000, sub: 'Fixed Deposits & Treasury Bonds' },
                { name: 'Current Assets', val: 20460000, sub: 'Stock, Debtors, Bank & Cash' },
                { name: 'Misc. Expenses (Assets)', val: 0, sub: 'Fully amortized' },
              ].map((r) => (
                <div key={r.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                  <div>
                    <p className="font-bold text-slate-900">{r.name}</p>
                    <p className="text-[10px] text-slate-500">{r.sub}</p>
                  </div>
                  <span className="font-mono font-bold tabular-nums">{formatINR(r.val)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-lg bg-[#0B2538] px-3.5 py-3 text-white">
                <span className="font-bold">Total Assets</span>
                <span className="font-mono text-sm font-extrabold text-emerald-300 tabular-nums">₹3,75,40,000</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === 'Profit & Loss A/c' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card title="Trading & Expenses (Dr)" subtitle="FY 2026-27 YTD">
            <div className="space-y-2 text-xs">
              {[
                { name: 'Opening Stock', val: 8420000 },
                { name: 'Purchase Accounts', val: 28920000 },
                { name: 'Direct Expenses (Freight & Labour)', val: 1890000 },
                { name: 'Gross Profit c/o', val: 21260000 },
                { name: 'Indirect Expenses (Rent, Salary, Dep.)', val: 12840000 },
                { name: 'Net Profit (YTD)', val: 8420000 },
              ].map((r) => (
                <div key={r.name} className={`flex justify-between rounded-lg px-3.5 py-2.5 ${r.name.includes('Net Profit') ? 'bg-emerald-50 font-bold text-emerald-900' : 'bg-slate-50'}`}>
                  <span>{r.name}</span>
                  <span className="font-mono font-bold tabular-nums">{formatINR(r.val)}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Revenue & Income (Cr)" subtitle="FY 2026-27 YTD">
            <div className="space-y-2 text-xs">
              {[
                { name: 'Sales Accounts (GST + Exempt)', val: 48650000 },
                { name: 'Closing Stock Valuation', val: 11840000 },
                { name: 'Gross Profit b/f', val: 21260000 },
                { name: 'Indirect Income (Interest & Discounts)', val: 420000 },
              ].map((r) => (
                <div key={r.name} className="flex justify-between rounded-lg bg-slate-50 px-3.5 py-2.5">
                  <span className="font-semibold text-slate-900">{r.name}</span>
                  <span className="font-mono font-bold tabular-nums">{formatINR(r.val)}</span>
                </div>
              ))}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900">
                <p className="font-bold">Healthy Net Margin: 17.3%</p>
                <p className="mt-1">Interest Calculation & Depreciation schedules are posted automatically through Dec 2026.</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === 'Trial Balance' && (
        <Card title="Trial Balance Summary" subtitle="Debit = Credit Verification — Difference ₹0.00">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr><th className="py-2">Account Group</th><th className="py-2 text-right">Debit (Dr)</th><th className="py-2 text-right">Credit (Cr)</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { grp: 'Capital Account', dr: 0, cr: 18500000 },
                  { grp: 'Fixed Assets', dr: 14280000, cr: 0 },
                  { grp: 'Current Assets', dr: 20460000, cr: 0 },
                  { grp: 'Current Liabilities', dr: 0, cr: 5420000 },
                  { grp: 'Purchase Accounts', dr: 28920000, cr: 0 },
                  { grp: 'Sales Accounts', dr: 0, cr: 48650000 },
                  { grp: 'Indirect Expenses', dr: 8910000, cr: 0 },
                ].map((row) => (
                  <tr key={row.grp} className="hover:bg-slate-50">
                    <td className="py-2.5 font-semibold text-slate-900">{row.grp}</td>
                    <td className="py-2.5 text-right font-mono tabular-nums">{row.dr ? formatINR(row.dr) : '—'}</td>
                    <td className="py-2.5 text-right font-mono tabular-nums">{row.cr ? formatINR(row.cr) : '—'}</td>
                  </tr>
                ))}
                <tr className="bg-[#0B2538] font-extrabold text-white">
                  <td className="py-3 pl-2">Grand Total (Balanced)</td>
                  <td className="py-3 text-right font-mono tabular-nums text-amber-300">₹7,25,70,000</td>
                  <td className="py-3 pr-2 text-right font-mono tabular-nums text-emerald-300">₹7,25,70,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Cash & Fund Flow' && (
        <Card title="Cash Flow & Working Capital Movement">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CASH_FLOW_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => formatINR(Number(v))} />
                <Bar dataKey="inflow" name="Cash Inflow" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outflow" name="Cash Outflow" fill="#0B2538" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {tab === 'Fixed Assets & Depreciation' && (
        <Card title="Fixed Assets Register & WDV Depreciation Schedule">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr><th className="py-2">Asset Class</th><th className="py-2 text-right">Gross Block</th><th className="py-2 text-right">Dep Rate</th><th className="py-2 text-right">YTD Depreciation</th><th className="py-2 text-right">Net WDV</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'Warehouse Building (Pune)', gross: 8500000, rate: '10%', dep: 637500, wdv: 7862500 },
                  { name: 'Plant & Packaging Machinery', gross: 4200000, rate: '15%', dep: 472500, wdv: 3727500 },
                  { name: 'Commercial Delivery Vehicles', gross: 2400000, rate: '15%', dep: 270000, wdv: 2130000 },
                  { name: 'IT Servers & Computers', gross: 800000, rate: '40%', dep: 240000, wdv: 560000 },
                ].map((a) => (
                  <tr key={a.name} className="hover:bg-slate-50">
                    <td className="py-2.5 font-semibold text-slate-900">{a.name}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(a.gross)}</td>
                    <td className="py-2.5 text-right font-mono">{a.rate}</td>
                    <td className="py-2.5 text-right text-rose-700 tabular-nums">{formatINR(a.dep)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(a.wdv)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}

export function OutstandingManagementModule({
  readOnly,
  onOpenModal,
}: {
  readOnly: boolean
  onOpenModal: (m: ModalPreviewState) => void
}) {
  const [filter, setFilter] = useState<'All' | 'Receivable' | 'Payable'>('All')
  const list = filter === 'All' ? OUTSTANDING_BILLS : OUTSTANDING_BILLS.filter((b) => b.kind === filter)

  return (
    <div>
      <ModuleHeader
        moduleNumber={11}
        title="Outstanding Management"
        subtitle="Receivables, Payables, Bills Receivable/Payable, Credit Period, Ageing Analysis & Payment Follow-up"
        shortcut="Alt+O"
        readOnly={readOnly}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Bills Receivable" value="₹51.20 L" subtext="4 key bills shown" icon={PieChart} accent="emerald" />
        <KpiCard title="Bills Payable" value="₹32.90 L" subtext="Avg credit 32 days" icon={Clock} accent="rose" />
        <KpiCard title="90+ Days Overdue" value="₹3.40 L" trend="Escalate" trendUp={false} icon={AlertTriangle} accent="amber" />
        <KpiCard title="Collection Efficiency" value="88.6%" trend="+4.2%" icon={CheckCircle2} accent="teal" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card title="Ageing Analysis (0–90+ Days)" className="xl:col-span-5">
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

        <Card
          title="Bill-wise Outstanding & Follow-up"
          className="xl:col-span-7"
          right={
            <div className="flex gap-1">
              {(['All', 'Receivable', 'Payable'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    filter === k ? 'bg-[#0B2538] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr><th className="py-2">Bill / Party</th><th className="py-2">Due / Bucket</th><th className="py-2 text-right">Pending</th><th className="py-2 text-right">Follow-up</th><th className="py-2 text-right">Remind</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-2.5">
                      <p className="font-semibold text-slate-900">{b.party}</p>
                      <p className="font-mono text-[10px] text-slate-400">{b.billNo} • {b.kind}</p>
                    </td>
                    <td className="py-2.5">
                      <p className="text-slate-700">{b.dueDate}</p>
                      <p className={`text-[10px] font-semibold ${b.overdueDays > 30 ? 'text-rose-600' : 'text-slate-400'}`}>
                        {b.overdueDays > 0 ? `${b.overdueDays}d overdue` : 'Within credit'} ({b.bucket})
                      </p>
                    </td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(b.pending)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={b.followUpStatus} /></td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => onOpenModal({ type: 'whatsapp', partyName: b.party, message: `Gentle payment reminder for Bill ${b.billNo} — pending amount ${formatINR(b.pending)}.` })} className="rounded p-1.5 text-emerald-600 hover:bg-emerald-50"><MessageCircle className="h-3.5 w-3.5" /></button>
                        <button type="button" onClick={() => onOpenModal({ type: 'email', title: `Payment Reminder — ${b.billNo}` })} className="rounded p-1.5 text-slate-600 hover:bg-slate-100"><Mail className="h-3.5 w-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}

export function CostBudgetModule({ readOnly }: { readOnly: boolean }) {
  const totalBudget = DEPARTMENT_BUDGET_DATA.reduce((a, b) => a + b.budget, 0)
  const totalActual = DEPARTMENT_BUDGET_DATA.reduce((a, b) => a + b.actual, 0)
  const variance = totalBudget - totalActual

  return (
    <div>
      <ModuleHeader
        moduleNumber={12}
        title="Cost & Budget Management"
        subtitle="Cost Centres, Categories, Budget Creation, Budget Variance, Department-wise & Project-wise Expense Analysis"
        shortcut="Alt+J"
        readOnly={readOnly}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="Total Annual Budget" value={formatCompactINR(totalBudget)} icon={Target} accent="navy" />
        <KpiCard title="Actual Spend (YTD)" value={formatCompactINR(totalActual)} subtext={`${Math.round((totalActual / totalBudget) * 100)}% utilized`} icon={BarChart3} accent="teal" />
        <KpiCard title="Net Variance" value={formatCompactINR(variance)} trend={variance >= 0 ? 'Under Budget' : 'Over Budget'} trendUp={variance >= 0} icon={CheckCircle2} accent={variance >= 0 ? 'emerald' : 'rose'} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card title="Budget vs Actual by Department" className="xl:col-span-7">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPARTMENT_BUDGET_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="dept" tick={{ fontSize: 10 }} tickFormatter={(v) => v.split(' ')[0]} />
                <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => formatINR(Number(v))} />
                <Bar dataKey="budget" name="Budget" fill="#CBD5E1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="Actual" fill="#0B2538" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Department Variance Breakdown" className="xl:col-span-5">
          <div className="space-y-2.5 text-xs">
            {DEPARTMENT_BUDGET_DATA.map((d) => {
              const diff = d.budget - d.actual
              const over = diff < 0
              return (
                <div key={d.dept} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-900">{d.dept}</span>
                    <span className={`font-mono font-bold ${over ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {over ? `${formatCompactINR(diff)} over` : `+${formatCompactINR(diff)} saved`}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Budget: {formatINR(d.budget)} • Actual: {formatINR(d.actual)}
                  </p>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}

export function MisReportsModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Day Book')

  return (
    <div>
      <ModuleHeader
        moduleNumber={13}
        title="MIS & Business Reports"
        subtitle="Day Book, Cash/Bank Book, Ledger Report, Stock Summary, Sales/Purchase Registers, Ratio Analysis & Exception Reports"
        shortcut="D"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Download} onClick={() => onNotify(`${tab} exported in Excel & PDF.`)}>
            Export Report
          </ActionButton>
        }
      />

      <SubTabBar
        tabs={['Day Book', 'Ratio Analysis', 'Sales & Purchase Register', 'Stock Summary', 'Exception Reports']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Day Book' && (
        <Card title="Day Book (All Daily Vouchers)">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr><th className="py-2">Date</th><th className="py-2">Voucher No</th><th className="py-2">Type</th><th className="py-2">Particulars</th><th className="py-2 text-right">Amount</th><th className="py-2 text-right">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VOUCHERS.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="py-2.5 text-slate-500">{v.date}</td>
                    <td className="py-2.5 font-mono text-[11px] font-semibold">{v.number}</td>
                    <td className="py-2.5 text-teal-700 font-medium">{v.type}</td>
                    <td className="py-2.5 font-semibold text-slate-900">{v.party}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(v.amount)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={v.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Ratio Analysis' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {RATIO_METRICS.map((r) => (
            <Card key={r.label}>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">{r.label}</p>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{r.value}</p>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-500">{r.benchmark}</span>
                <StatusBadge status={r.status === 'Healthy' || r.status === 'Improving' ? 'Active' : 'Pending'} />
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'Sales & Purchase Register' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card title="Sales Register (Monthly Summary)">
            <p className="text-2xl font-extrabold text-emerald-700 tabular-nums">
              {formatINR(SALES_INVOICES.reduce((a, b) => a + b.total, 0))}
            </p>
            <p className="mt-1 text-xs text-slate-500">{SALES_INVOICES.length} invoices/orders in current sample</p>
          </Card>
          <Card title="Purchase Register (Monthly Summary)">
            <p className="text-2xl font-extrabold text-[#0B2538] tabular-nums">
              {formatINR(PURCHASE_DOCS.reduce((a, b) => a + b.total, 0))}
            </p>
            <p className="mt-1 text-xs text-slate-500">{PURCHASE_DOCS.length} procurement documents recorded</p>
          </Card>
        </div>
      )}

      {tab === 'Stock Summary' && (
        <Card title="Closing Stock Summary Report">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 text-xs">
            {STOCK_ITEMS.map((s) => (
              <div key={s.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="font-bold text-slate-900">{s.name}</p>
                <p className="mt-1 text-slate-500">{s.qty} {s.unit} @ {formatINR(s.rate)}</p>
                <p className="mt-2 font-mono font-bold text-teal-700 tabular-nums">{formatINR(s.qty * s.rate)}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Exception Reports' && (
        <Card title="Exception & Anomaly Reports" subtitle="Items requiring management or auditor attention">
          <div className="space-y-2.5 text-xs">
            {[
              { title: 'Negative / Below Reorder Stock', detail: 'Organic NPK Bio-Fertilizer (68/120), Solar Water Pump (14/20), Soybean Seed (32/100)', sev: 'Overdue' },
              { title: 'Overdue Receivables (> 60 days)', detail: 'Godavari Agri Corp (₹2.15 L, 96d) and Pragati Seeds Depot (₹3.40 L, 51d)', sev: 'Escalated' },
              { title: 'Unreconciled Bank Entries', detail: '3 bank instruments pending bank clearance date totaling ₹3,89,400', sev: 'Pending' },
              { title: 'Memorandum & Reversing Vouchers', detail: '2 optional non-accounting vouchers pending month-end review', sev: 'Draft' },
            ].map((ex) => (
              <div key={ex.title} className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div>
                  <p className="font-bold text-slate-900">{ex.title}</p>
                  <p className="mt-0.5 text-slate-600">{ex.detail}</p>
                </div>
                <StatusBadge status={ex.sev} />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
