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
  ReceiptText,
  Landmark,
  Users,
  Printer,
  CheckCircle2,
  QrCode,
  Truck,
  Download,
  IndianRupee,
} from 'lucide-react'
import { BANK_TXNS, EMPLOYEES, GST_RETURNS, MONTHLY_REVENUE_DATA, SALES_INVOICES, STOCK_ITEMS } from '../../data/mockData'
import type { BankTxn, CompanyInfo, ModalPreviewState } from '../../types/tally'
import { formatCompactINR, formatINR } from '../../utils/format'
import {
  ActionButton,
  Card,
  KpiCard,
  ModuleHeader,
  StatusBadge,
  SubTabBar,
} from '../ui/Primitives'

export function GstTaxationModule({
  company,
  readOnly,
  onNotify,
}: {
  company: CompanyInfo
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('GST Overview')

  return (
    <div>
      <ModuleHeader
        moduleNumber={7}
        title="GST & Taxation"
        subtitle="GST Config, Registration, CGST/SGST/IGST, ITC, HSN/SAC, E-Invoice, E-Way Bill, GSTR-1/3B, TDS & TCS"
        shortcut="Alt+T"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Download} onClick={() => onNotify('GSTR-1 JSON payload exported successfully.')}>
            Export Return JSON
          </ActionButton>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Output Tax (Dec)" value="₹8.76 L" subtext="CGST ₹2.84L • SGST ₹2.84L • IGST ₹3.08L" icon={ReceiptText} accent="violet" />
        <KpiCard title="Input Tax Credit" value="₹6.14 L" trend="98.2% matched" subtext="GSTR-2B reconciled" icon={CheckCircle2} accent="emerald" />
        <KpiCard title="Net Cash Liability" value="₹2.62 L" trend="Due 20 Jan" trendUp={false} subtext="GSTR-3B payable" icon={IndianRupee} accent="amber" />
        <KpiCard title="Active GSTIN" value={company.stateCode} subtext={company.gstin} icon={QrCode} accent="teal" />
      </div>

      <SubTabBar
        tabs={['GST Overview', 'GSTR-1 & GSTR-3B', 'E-Invoice & E-Way Bill', 'HSN / SAC Summary', 'TDS & TCS']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'GST Overview' && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <Card title="Monthly Output GST vs Input Tax Credit" className="xl:col-span-7">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_REVENUE_DATA.slice(-6)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v) => formatINR(Number(v))} />
                  <Bar dataKey="gstOut" name="Output GST" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="itc" name="Eligible ITC" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card title="GST Registration & Config" className="xl:col-span-5">
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Legal Name</span><strong className="text-right">{company.name}</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>GSTIN / UIN</span><strong className="font-mono">{company.gstin}</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Registration Type</span><strong>Regular (Monthly)</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>E-Invoice Applicable</span><StatusBadge status="Active" /></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>E-Way Threshold</span><strong>₹50,000 (Inter/Intra)</strong></div>
            </div>
          </Card>
        </div>
      )}

      {tab === 'GSTR-1 & GSTR-3B' && (
        <Card title="Statutory Return Filing Console">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Return Form</th>
                  <th className="py-2">Period</th>
                  <th className="py-2">Due Date</th>
                  <th className="py-2 text-right">Invoices</th>
                  <th className="py-2 text-right">Taxable Value</th>
                  <th className="py-2 text-right">Tax Amount</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GST_RETURNS.map((r) => (
                  <tr key={r.returnName} className="hover:bg-slate-50">
                    <td className="py-2.5 font-bold text-slate-900">{r.returnName}</td>
                    <td className="py-2.5 text-slate-600">{r.period}</td>
                    <td className="py-2.5 text-slate-600">{r.dueDate}</td>
                    <td className="py-2.5 text-right tabular-nums">{r.invoices}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(r.taxableValue)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(r.taxAmount)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'E-Invoice & E-Way Bill' && (
        <Card title="E-Invoice IRN & E-Way Bill Dispatch Queue">
          <div className="space-y-2.5 text-xs">
            {SALES_INVOICES.slice(0, 5).map((inv) => (
              <div key={inv.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white p-2 ring-1 ring-slate-200">
                    {inv.ewayBill ? <Truck className="h-4 w-4 text-teal-700" /> : <QrCode className="h-4 w-4 text-violet-700" />}
                  </div>
                  <div>
                    <p className="font-mono font-bold text-slate-900">{inv.invoiceNo} — {inv.party}</p>
                    <p className="font-mono text-[10px] text-slate-500">
                      IRN: {inv.irn || 'Not generated'} {inv.ewayBill ? `• EWB: ${inv.ewayBill}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold tabular-nums">{formatINR(inv.total)}</span>
                  <ActionButton
                    variant={inv.irn ? 'secondary' : 'primary'}
                    disabled={readOnly && !inv.irn}
                    onClick={() => onNotify(`${inv.invoiceNo}: ${inv.irn ? 'IRN verified on NIC portal.' : 'E-Invoice IRN generated.'}`)}
                  >
                    {inv.irn ? 'Verified' : 'Generate IRN'}
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'HSN / SAC Summary' && (
        <Card title="HSN / SAC Tax Rate Breakdown">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr><th className="py-2">HSN Code</th><th className="py-2">Description</th><th className="py-2 text-right">GST Rate</th><th className="py-2 text-right">Stock Qty</th><th className="py-2 text-right">Value</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STOCK_ITEMS.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-mono font-semibold">{s.hsn}</td>
                    <td className="py-2.5">{s.name}</td>
                    <td className="py-2.5 text-right font-semibold">{s.gstRate}%</td>
                    <td className="py-2.5 text-right tabular-nums">{s.qty} {s.unit}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(s.qty * s.rate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'TDS & TCS' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <Card title="TDS Deduction Summary (Q3 FY26-27)" subtitle="Sections 194C, 194J, 194I">
            <div className="space-y-2.5">
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>194C — Contractor Payments</span><strong>₹24,600</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>194J — Professional Fees (CA/IT)</span><strong>₹42,800</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>194I — Godown Rent</span><strong>₹25,000</strong></div>
            </div>
          </Card>
          <Card title="TCS Collection Summary (206C)" subtitle="Sale of goods exceeding threshold">
            <div className="space-y-2.5">
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>206C(1H) — Eligible Receipts</span><strong>₹64,00,000</strong></div>
              <div className="flex justify-between rounded-lg bg-emerald-50 p-3 text-emerald-900"><span>TCS Collected @ 0.1%</span><strong>₹6,400</strong></div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export function BankingManagementModule({
  readOnly,
  onOpenModal,
  onNotify,
}: {
  readOnly: boolean
  onOpenModal: (m: ModalPreviewState) => void
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Bank Reconciliation (BRS)')
  const [txns, setTxns] = useState<BankTxn[]>(BANK_TXNS)

  const reconcile = (id: string) => {
    setTxns((prev) =>
      prev.map((t) => (t.id === id ? { ...t, bankDate: '24-Dec-2026', status: 'Reconciled' } : t))
    )
    onNotify('Transaction reconciled with bank statement date 24-Dec-2026.')
  }

  return (
    <div>
      <ModuleHeader
        moduleNumber={8}
        title="Banking Management"
        subtitle="Bank Ledger, Payment/Receipt, Cheque Printing (CTS-2010), Bank Reconciliation (BRS), Deposit Slip & Payment Advice"
        shortcut="Alt+B"
        readOnly={readOnly}
        actions={
          <ActionButton
            icon={Printer}
            onClick={() => onOpenModal({ type: 'cheque', payee: 'Sahyadri Fertilizers Ltd.', amount: 185000, date: '24-12-2026' })}
          >
            Preview Cheque Print
          </ActionButton>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="HDFC Bank - 0042" value="₹48.20 L" subtext="Active Current A/c" icon={Landmark} accent="blue" />
        <KpiCard title="ICICI Bank - 8910" value="₹11.80 L" subtext="OD / Cash Credit A/c" icon={Landmark} accent="teal" />
        <KpiCard title="Unreconciled Entries" value={`${txns.filter((t) => t.status !== 'Reconciled').length} Items`} trend="Needs BRS" trendUp={false} icon={CheckCircle2} accent="amber" />
      </div>

      <SubTabBar
        tabs={['Bank Reconciliation (BRS)', 'Cheque Printing', 'Deposit Slip & Payment Advice']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Bank Reconciliation (BRS)' && (
        <Card title="Interactive Bank Reconciliation Statement (BRS)" subtitle="Click Reconcile on any pending row to mark cleared in bank statement">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Date</th>
                  <th className="py-2">Particulars</th>
                  <th className="py-2">Bank</th>
                  <th className="py-2">Instrument</th>
                  <th className="py-2 text-right">Debit (In)</th>
                  <th className="py-2 text-right">Credit (Out)</th>
                  <th className="py-2 text-right">Status / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {txns.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="py-2.5 text-slate-600">{t.date}</td>
                    <td className="py-2.5 font-semibold text-slate-900">{t.particulars}</td>
                    <td className="py-2.5 text-slate-500">{t.bankName}</td>
                    <td className="py-2.5 font-mono text-[11px]">{t.instrumentNo}</td>
                    <td className="py-2.5 text-right text-emerald-700 font-semibold tabular-nums">{t.debit ? formatINR(t.debit) : '—'}</td>
                    <td className="py-2.5 text-right text-rose-700 font-semibold tabular-nums">{t.credit ? formatINR(t.credit) : '—'}</td>
                    <td className="py-2.5 text-right">
                      {t.status === 'Reconciled' ? (
                        <StatusBadge status="Reconciled" />
                      ) : (
                        <ActionButton variant="secondary" disabled={readOnly} onClick={() => reconcile(t.id)}>
                          Reconcile
                        </ActionButton>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Cheque Printing' && (
        <Card title="Cheque Printing Queue (CTS-2010)" subtitle="Supports HDFC, ICICI, SBI & Axis cheque leaf formats">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div>
              <p className="font-bold text-slate-900">CHQ-441082 — Sahyadri Fertilizers Ltd.</p>
              <p className="text-slate-500">HDFC Bank - 0042 • Amount: ₹1,85,000.00 • Account Payee Only</p>
            </div>
            <ActionButton
              icon={Printer}
              onClick={() => onOpenModal({ type: 'cheque', payee: 'Sahyadri Fertilizers Ltd.', amount: 185000, date: '24-12-2026' })}
            >
              Open Cheque Layout
            </ActionButton>
          </div>
        </Card>
      )}

      {tab === 'Deposit Slip & Payment Advice' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <Card title="Bank Deposit Slips" subtitle="Cash & cheque slips ready for branch">
            <div className="rounded-lg bg-slate-50 p-3.5">
              <p className="font-bold text-slate-900">ICICI Deposit Slip — CHQ-009814</p>
              <p className="mt-1 text-slate-600">Mahalaxmi Agro Mart • ₹1,42,000.00</p>
            </div>
          </Card>
          <Card title="Vendor Payment Advices" subtitle="Email/PDF settlement confirmations">
            <div className="rounded-lg bg-slate-50 p-3.5">
              <p className="font-bold text-slate-900">RTGS Advice — Deccan Seeds Pvt. Ltd.</p>
              <p className="mt-1 text-slate-600">UTR: HDFCR26357904 • ₹2,48,000.00</p>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export function PayrollManagementModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Salary Processing')
  const totalNet = EMPLOYEES.reduce((a, e) => a + e.netPay, 0)
  const totalPf = EMPLOYEES.reduce((a, e) => a + e.pf, 0)
  const totalEsi = EMPLOYEES.reduce((a, e) => a + e.esi, 0)
  const totalPt = EMPLOYEES.reduce((a, e) => a + e.pt, 0)

  return (
    <div>
      <ModuleHeader
        moduleNumber={9}
        title="Payroll Management"
        subtitle="Employees, Groups, Attendance, Pay Heads, Salary Structure, Payroll Voucher, Processing, PF, ESI & PT"
        shortcut="Alt+P"
        readOnly={readOnly}
        actions={
          <ActionButton icon={CheckCircle2} disabled={readOnly} onClick={() => onNotify('December 2026 payroll voucher generated for 6 employees.')}>
            Process Payroll Run
          </ActionButton>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Headcount" value={`${EMPLOYEES.length} Staff`} subtext="Field, Warehouse, Corporate" icon={Users} accent="pink" />
        <KpiCard title="Net Salary Payable" value={formatINR(totalNet)} subtext="December 2026 cycle" icon={IndianRupee} accent="navy" />
        <KpiCard title="PF Contribution" value={formatINR(totalPf)} subtext="EPF employee share" icon={ReceiptText} accent="teal" />
        <KpiCard title="ESI + Prof. Tax" value={formatINR(totalEsi + totalPt)} subtext="Statutory deductions" icon={CheckCircle2} accent="emerald" />
      </div>

      <SubTabBar
        tabs={['Salary Processing', 'Attendance', 'Pay Heads & Structure', 'PF / ESI / PT Statutory']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Salary Processing' && (
        <Card title="Employee Payroll Register — December 2026">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Employee</th>
                  <th className="py-2">Group</th>
                  <th className="py-2 text-right">Gross</th>
                  <th className="py-2 text-right">PF</th>
                  <th className="py-2 text-right">ESI</th>
                  <th className="py-2 text-right">PT</th>
                  <th className="py-2 text-right">Net Pay</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EMPLOYEES.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50">
                    <td className="py-2.5">
                      <p className="font-semibold text-slate-900">{e.name}</p>
                      <p className="text-[10px] text-slate-400">{e.empCode} • {e.designation}</p>
                    </td>
                    <td className="py-2.5 text-slate-600">{e.group}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(e.basic + e.hra + e.allowances)}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(e.pf)}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(e.esi)}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(e.pt)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(e.netPay)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={e.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Attendance' && (
        <Card title="Monthly Attendance Tracker (26 Working Days)">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 text-xs">
            {EMPLOYEES.map((e) => {
              const pct = Math.round((e.attendanceDays / e.totalDays) * 100)
              return (
                <div key={e.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-900">{e.name}</span>
                    <span className="font-mono font-bold text-teal-700">{pct}%</span>
                  </div>
                  <p className="text-[11px] text-slate-500">{e.attendanceDays} Present / {e.totalDays} Days</p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {tab === 'Pay Heads & Structure' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <Card title="Earnings Pay Heads">
            <div className="space-y-2">
              {['Basic Salary (Fixed)', 'House Rent Allowance (40% of Basic)', 'Conveyance & Field Allowance', 'Performance Incentive'].map((h) => (
                <div key={h} className="rounded-lg bg-emerald-50/70 p-3 font-semibold text-emerald-900">{h}</div>
              ))}
            </div>
          </Card>
          <Card title="Deduction Pay Heads">
            <div className="space-y-2">
              {['Provident Fund (EPF — Capped ₹1,800)', 'ESI Employee Contribution (0.75%)', 'Professional Tax (Maharashtra Slab)', 'Salary Advance Recovery'].map((h) => (
                <div key={h} className="rounded-lg bg-rose-50/70 p-3 font-semibold text-rose-900">{h}</div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'PF / ESI / PT Statutory' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
          <Card title="EPF / PF Summary" subtitle="Due 15-Jan-2027">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{formatINR(totalPf)}</p>
            <p className="mt-1 text-slate-500">Employee share • ECR file ready</p>
          </Card>
          <Card title="ESIC Summary" subtitle="Due 15-Jan-2027">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{formatINR(totalEsi)}</p>
            <p className="mt-1 text-slate-500">Applicable staff (Gross ≤ ₹21k)</p>
          </Card>
          <Card title="Professional Tax (PT)" subtitle="Maharashtra monthly slab">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{formatINR(totalPt)}</p>
            <p className="mt-1 text-slate-500">6 employees covered</p>
          </Card>
        </div>
      )}
    </div>
  )
}
