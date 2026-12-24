import { useState } from 'react'
import {
  Building2,
  Plus,
  Edit3,
  Power,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  Save,
} from 'lucide-react'
import { ACCOUNT_GROUPS, LEDGERS, VOUCHERS } from '../../data/mockData'
import type { CompanyInfo, VoucherRecord } from '../../types/tally'
import { formatCompactINR, formatINR } from '../../utils/format'
import {
  ActionButton,
  Card,
  KpiCard,
  ModuleHeader,
  ShortcutKey,
  StatusBadge,
  SubTabBar,
} from '../ui/Primitives'

export function CompanyManagementModule({
  companies,
  activeCompany,
  readOnly,
  onSelectCompany,
  onNotify,
}: {
  companies: CompanyInfo[]
  activeCompany: CompanyInfo
  readOnly: boolean
  onSelectCompany: (id: string) => void
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Select Company')
  const [features, setFeatures] = useState({
    gst: true,
    einvoice: true,
    eway: true,
    inventory: true,
    batches: true,
    bom: true,
    costCentres: true,
    payroll: true,
    multiCurrency: true,
    editLog: activeCompany.editLogEnabled,
    tallyVault: activeCompany.tallyVaultEnabled,
  })

  return (
    <div>
      <ModuleHeader
        moduleNumber={1}
        title="Company Management"
        subtitle="Create, alter, select, shut or delete companies, Financial Year setup, Features (F11) & Security Control"
        shortcut="Alt+K"
        readOnly={readOnly}
        actions={
          <ActionButton
            icon={Plus}
            disabled={readOnly}
            onClick={() => onNotify('New Company creation wizard opened (demo mode).')}
          >
            Create Company
          </ActionButton>
        }
      />

      <SubTabBar
        tabs={[
          'Select Company',
          'Create / Alter',
          'Company Features (F11)',
          'Configuration (F12)',
          'FY Setup & Security',
        ]}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Select Company' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {companies.map((c) => {
            const isSelected = c.id === activeCompany.id
            return (
              <Card key={c.id} className={isSelected ? 'ring-2 ring-[#0B2538]' : ''}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2538] text-amber-300">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{c.name}</h3>
                      <p className="font-mono text-[10px] text-slate-500">{c.gstin}</p>
                    </div>
                  </div>
                  <StatusBadge status={c.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-500">Revenue</p>
                    <p className="font-bold tabular-nums">{formatCompactINR(c.revenue)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Net Profit</p>
                    <p className="font-bold text-emerald-700 tabular-nums">{formatCompactINR(c.profit)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">State</p>
                    <p className="font-semibold">{c.state}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">FY Period</p>
                    <p className="font-semibold">{c.financialYear}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <ActionButton
                    variant={isSelected ? 'gold' : 'primary'}
                    className="flex-1 justify-center"
                    onClick={() => {
                      onSelectCompany(c.id)
                      onNotify(`Switched active company to ${c.name}`)
                    }}
                  >
                    {isSelected ? 'Active Company' : 'Select Company'}
                  </ActionButton>
                  <ActionButton
                    variant="secondary"
                    icon={Power}
                    disabled={readOnly}
                    onClick={() => onNotify(`${c.name} shut company action simulated.`)}
                  >
                    Shut
                  </ActionButton>
                  <ActionButton
                    variant="ghost"
                    icon={Trash2}
                    disabled={readOnly}
                    onClick={() => onNotify('Delete company requires Owner + TallyVault confirmation.')}
                  >
                    Del
                  </ActionButton>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {tab === 'Create / Alter' && (
        <Card
          title={`Alter Company — ${activeCompany.name}`}
          subtitle="Modify legal address, GST registration, base currency & books beginning date"
          right={<ActionButton icon={Edit3} disabled={readOnly} onClick={() => onNotify('Company details saved.')}>Save Changes</ActionButton>}
        >
          <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: 'Company Name', value: activeCompany.name },
              { label: 'Legal Entity Name', value: activeCompany.legalName },
              { label: 'GSTIN / UIN', value: activeCompany.gstin },
              { label: 'PAN / Income Tax No.', value: activeCompany.pan },
              { label: 'State & Code', value: `${activeCompany.state} (${activeCompany.stateCode})` },
              { label: 'Base Currency', value: activeCompany.baseCurrency },
              { label: 'Financial Year Begins', value: activeCompany.booksFrom },
              { label: 'Official Email', value: activeCompany.email },
              { label: 'Telephone', value: activeCompany.phone },
            ].map((field) => (
              <div key={field.label}>
                <label className="text-[11px] font-semibold text-slate-600">{field.label}</label>
                <input
                  readOnly={readOnly}
                  defaultValue={field.value}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>
            ))}
            <div className="sm:col-span-2 lg:col-span-3">
              <label className="text-[11px] font-semibold text-slate-600">Registered Address</label>
              <input
                readOnly={readOnly}
                defaultValue={activeCompany.address}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-teal-600 focus:bg-white"
              />
            </div>
          </div>
        </Card>
      )}

      {tab === 'Company Features (F11)' && (
        <Card title="Company Features Toggle (F11)" subtitle="Enable or disable statutory, inventory & accounting modules">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { key: 'gst', label: 'Enable GST Compliance', desc: 'CGST, SGST, IGST & Returns' },
              { key: 'einvoice', label: 'E-Invoicing (IRN)', desc: 'Auto-generate IRN & QR code' },
              { key: 'eway', label: 'E-Way Bill Integration', desc: 'Interstate transport bills' },
              { key: 'inventory', label: 'Maintain Inventory', desc: 'Integrated accounts & stock' },
              { key: 'batches', label: 'Batches & Expiry Dates', desc: 'FIFO / shelf-life tracking' },
              { key: 'bom', label: 'Manufacturing / BOM', desc: 'Bill of Materials assembly' },
              { key: 'costCentres', label: 'Cost Centres & Categories', desc: 'Department & project tracking' },
              { key: 'payroll', label: 'Payroll & Statutory (PF/ESI)', desc: 'Employee salaries & returns' },
              { key: 'multiCurrency', label: 'Multi-Currency Accounting', desc: 'USD, EUR, GBP forex gains' },
              { key: 'editLog', label: 'TallyPrime Edit Log', desc: 'MCA-compliant immutable trail' },
              { key: 'tallyVault', label: 'TallyVault Encryption', desc: 'AES-256 company vault lock' },
            ].map((item) => {
              const k = item.key as keyof typeof features
              const enabled = features[k]
              return (
                <button
                  key={item.key}
                  type="button"
                  disabled={readOnly}
                  onClick={() => {
                    setFeatures((p) => ({ ...p, [k]: !p[k] }))
                    onNotify(`${item.label} ${enabled ? 'disabled' : 'enabled'}.`)
                  }}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-colors hover:bg-white disabled:opacity-60"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.label}</p>
                    <p className="text-[11px] text-slate-500">{item.desc}</p>
                  </div>
                  <span
                    className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                      enabled ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white transition-transform ${
                        enabled ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              )
            })}
          </div>
        </Card>
      )}

      {(tab === 'Configuration (F12)' || tab === 'FY Setup & Security') && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card title="Financial Year & Numbering" subtitle="Current active period settings">
            <div className="space-y-3 text-xs">
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Current Financial Year</span><strong>{activeCompany.financialYear}</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Books Beginning From</span><strong>{activeCompany.booksFrom}</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Date Format</span><strong className="font-mono">DD-MMM-YYYY</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Numbering Format</span><strong>Indian (₹ XX,XX,XXX.00)</strong></div>
            </div>
          </Card>
          <Card title="Security Control & TallyVault" subtitle="Access protection status">
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-emerald-900">
                <span className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-4 w-4" /> Role-Based Access Control</span>
                <StatusBadge status="Active" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-teal-600" /> Edit Log Enforcement</span>
                <StatusBadge status={features.editLog ? 'Active' : 'Draft'} />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-teal-600" /> TallyVault Encryption</span>
                <StatusBadge status={features.tallyVault ? 'Active' : 'Pending'} />
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export function AccountingMastersModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Groups')
  const [search, setSearch] = useState('')

  const filteredLedgers = LEDGERS.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.group.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <ModuleHeader
        moduleNumber={2}
        title="Accounting Masters"
        subtitle="Chart of Accounts: Groups, Ledgers, Voucher Types, Cost Categories, Cost Centres, Budgets & Scenarios"
        shortcut="Alt+C"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Plus} disabled={readOnly} onClick={() => onNotify(`New ${tab.slice(0, -1)} creation dialog ready.`)}>
            Create Master
          </ActionButton>
        }
      />

      <SubTabBar
        tabs={['Groups', 'Ledgers', 'Voucher Types', 'Cost Categories & Centres', 'Budgets & Scenarios']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Groups' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ACCOUNT_GROUPS.map((g) => (
            <Card key={g.name}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 uppercase">
                    {g.nature}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900">{g.name}</h3>
                </div>
                <span className="text-[11px] font-semibold text-teal-700">{g.ledgerCount} ledgers</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.subGroups.map((sub) => (
                  <span key={sub} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {sub}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="text-slate-500">Closing Total</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatCompactINR(g.balance)} {g.balanceType}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'Ledgers' && (
        <Card
          title="All Accounting Ledgers"
          right={
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter ledger or group..."
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-teal-600"
            />
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Ledger Name</th>
                  <th className="py-2">Under Group</th>
                  <th className="py-2">GSTIN</th>
                  <th className="py-2 text-right">Opening Bal</th>
                  <th className="py-2 text-right">Closing Bal</th>
                  <th className="py-2 text-right">Cost Centre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLedgers.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-semibold text-slate-900">{l.name}</td>
                    <td className="py-2.5 text-slate-600">{l.group}</td>
                    <td className="py-2.5 font-mono text-[11px] text-slate-500">{l.gstin || '—'}</td>
                    <td className="py-2.5 text-right tabular-nums text-slate-600">{formatINR(l.openingBalance)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">
                      {formatINR(l.closingBalance)} <span className="text-[10px] text-slate-400">{l.balanceType}</span>
                    </td>
                    <td className="py-2.5 text-right">
                      <StatusBadge status={l.costCentreEnabled ? 'Active' : 'Draft'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Voucher Types' && (
        <Card title="Configured Voucher Types & Shortcuts">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { name: 'Contra', key: 'F4', prefix: 'CNT/26-27/' },
              { name: 'Payment', key: 'F5', prefix: 'PAY/26-27/' },
              { name: 'Receipt', key: 'F6', prefix: 'RCP/26-27/' },
              { name: 'Journal', key: 'F7', prefix: 'JRN/26-27/' },
              { name: 'Sales', key: 'F8', prefix: 'SAL/26-27/' },
              { name: 'Purchase', key: 'F9', prefix: 'PUR/26-27/' },
              { name: 'Debit Note', key: 'Alt+F5', prefix: 'DRN/26-27/' },
              { name: 'Credit Note', key: 'Alt+F6', prefix: 'CRN/26-27/' },
              { name: 'Memorandum', key: 'Ctrl+F10', prefix: 'MEM/26-27/' },
              { name: 'Reversing Journal', key: 'F10', prefix: 'REV/26-27/' },
            ].map((vt) => (
              <div key={vt.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{vt.name}</span>
                  <ShortcutKey label={vt.key} />
                </div>
                <p className="mt-2 font-mono text-[10px] text-slate-500">Prefix: {vt.prefix}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-emerald-700">Auto-Numbering ON</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Cost Categories & Centres' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card title="Cost Categories">
            <div className="space-y-2 text-xs">
              {['Regional Sales Divisions', 'Warehouse Locations', 'Capital Projects FY27'].map((cat) => (
                <div key={cat} className="flex items-center justify-between rounded-lg bg-slate-50 p-3 font-semibold text-slate-800">
                  <span>{cat}</span>
                  <StatusBadge status="Active" />
                </div>
              ))}
            </div>
          </Card>
          <Card title="Cost Centres">
            <div className="space-y-2 text-xs">
              {['Pune West Region', 'Gujarat Region', 'Central Godown', 'Nashik Hub', 'Digital ERP Upgrade'].map((cc) => (
                <div key={cc} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                  <span className="font-semibold text-slate-800">{cc}</span>
                  <span className="text-[11px] text-teal-700">Revenue + Expense</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'Budgets & Scenarios' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card title="Active Budgets">
            <div className="space-y-2.5 text-xs">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Annual Operating Budget FY 2026-27</p>
                <p className="text-slate-500">Total Cap: ₹75.70 L • Tracked across 6 departments</p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Q4 Marketing & Dealer Meet Budget</p>
                <p className="text-slate-500">Total Cap: ₹9.50 L • 74% utilized</p>
              </div>
            </div>
          </Card>
          <Card title="Forecast Scenarios">
            <div className="space-y-2.5 text-xs">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Provisional P&L (Incl. Reversing Journals)</p>
                <p className="text-slate-500">Includes Memorandum & Reversing vouchers for month-end preview</p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">Best-Case Revenue Scenario (+15%)</p>
                <p className="text-slate-500">Used for working capital & bank OD planning</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export function AccountingVouchersModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const types: Array<{ type: VoucherRecord['type']; key: string }> = [
    { type: 'Contra', key: 'F4' },
    { type: 'Payment', key: 'F5' },
    { type: 'Receipt', key: 'F6' },
    { type: 'Journal', key: 'F7' },
    { type: 'Sales', key: 'F8' },
    { type: 'Purchase', key: 'F9' },
    { type: 'Debit Note', key: 'Alt+F5' },
    { type: 'Credit Note', key: 'Alt+F6' },
    { type: 'Memorandum', key: 'Ctrl+F10' },
    { type: 'Reversing Journal', key: 'F10' },
  ]
  const [selectedType, setSelectedType] = useState<VoucherRecord['type']>('Payment')
  const [vouchers, setVouchers] = useState<VoucherRecord[]>(VOUCHERS)
  const [party, setParty] = useState('Sahyadri Fertilizers Ltd.')
  const [amount, setAmount] = useState('125000')
  const [narration, setNarration] = useState('Being NEFT payment released against pending invoice')

  const totalPosted = vouchers.reduce((a, b) => a + b.amount, 0)

  const handleSave = () => {
    const amt = Number(amount) || 0
    if (amt <= 0) return
    const next: VoucherRecord = {
      id: `v-${Date.now()}`,
      number: `${selectedType.slice(0, 3).toUpperCase()}/26-27/${Math.floor(1100 + Math.random() * 800)}`,
      date: '24-Dec-2026',
      type: selectedType,
      party,
      narration,
      amount: amt,
      gstAmount: selectedType === 'Sales' || selectedType === 'Purchase' ? Math.round(amt * 0.18) : 0,
      status: 'Posted',
      createdBy: 'Current User',
    }
    setVouchers([next, ...vouchers])
    onNotify(`${selectedType} voucher ${next.number} posted successfully (${formatINR(amt)}).`)
  }

  return (
    <div>
      <ModuleHeader
        moduleNumber={3}
        title="Accounting Vouchers"
        subtitle="Interactive voucher entry supporting all 10 TallyPrime voucher types with balanced Dr/Cr preview"
        shortcut="V"
        readOnly={readOnly}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="Total Vouchers Listed" value={`${vouchers.length}`} subtext="All 10 types active" icon={CheckCircle2} accent="navy" />
        <KpiCard title="Aggregate Value" value={formatCompactINR(totalPosted)} subtext="Current ledger window" icon={Building2} accent="teal" />
        <KpiCard title="Pending / Drafts" value={`${vouchers.filter((v) => v.status === 'Pending' || v.status === 'Draft').length}`} subtext="Awaiting final posting" icon={SlidersHorizontal} accent="amber" />
      </div>

      {/* Voucher Type Bar */}
      <div className="mb-5 flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-2">
        {types.map((t) => {
          const active = selectedType === t.type
          return (
            <button
              key={t.type}
              type="button"
              onClick={() => setSelectedType(t.type)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                active ? 'bg-[#0B2538] text-amber-300 shadow-xs' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{t.type}</span>
              <span className={`font-mono text-[9px] ${active ? 'text-white/75' : 'text-slate-400'}`}>{t.key}</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Live Voucher Entry Form */}
        <Card
          title={`${selectedType} Voucher Entry`}
          subtitle="Double-entry validated preview (Debit = Credit)"
          className="xl:col-span-5"
        >
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-600">Voucher Date</label>
                <input readOnly={readOnly} defaultValue="24-Dec-2026" className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono" />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Cost Centre</label>
                <select disabled={readOnly} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <option>Pune West Region</option>
                  <option>Central Godown</option>
                  <option>Gujarat Region</option>
                </select>
              </div>
            </div>
            <div>
              <label className="font-semibold text-slate-600">Party / Counter Ledger</label>
              <input
                readOnly={readOnly}
                value={party}
                onChange={(e) => setParty(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-teal-600"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-600">Amount (INR)</label>
              <input
                type="number"
                readOnly={readOnly}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono font-bold outline-none focus:border-teal-600"
              />
            </div>

            {/* Live Dr/Cr Balance Box */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="flex justify-between text-[11px]">
                <span className="font-bold text-emerald-900">Dr {party || 'Ledger'}</span>
                <span className="font-mono font-bold tabular-nums">{formatINR(Number(amount) || 0, true)}</span>
              </div>
              <div className="mt-1 flex justify-between text-[11px]">
                <span className="font-bold text-slate-700">Cr HDFC Bank Current A/c</span>
                <span className="font-mono font-bold tabular-nums">{formatINR(Number(amount) || 0, true)}</span>
              </div>
              <p className="mt-2 border-t border-emerald-200 pt-1.5 text-[10px] font-bold text-emerald-700">
                ✓ Balanced Entry — Difference: ₹0.00
              </p>
            </div>

            <div>
              <label className="font-semibold text-slate-600">Narration</label>
              <textarea
                rows={2}
                readOnly={readOnly}
                value={narration}
                onChange={(e) => setNarration(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-teal-600"
              />
            </div>

            <ActionButton
              icon={Save}
              disabled={readOnly}
              onClick={handleSave}
              className="w-full justify-center py-2.5"
            >
              Post {selectedType} Voucher (Ctrl+A)
            </ActionButton>
          </div>
        </Card>

        {/* Voucher Register */}
        <Card title="Recent Voucher Register" subtitle="All voucher types in FY 2026-27" className="xl:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Number</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Party / Particulars</th>
                  <th className="py-2 text-right">Amount</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vouchers.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-mono text-[11px] font-semibold text-slate-900">{v.number}</td>
                    <td className="py-2.5 text-slate-500">{v.date}</td>
                    <td className="py-2.5 font-medium text-teal-700">{v.type}</td>
                    <td className="py-2.5">
                      <p className="font-semibold text-slate-900">{v.party}</p>
                      <p className="max-w-[210px] truncate text-[10px] text-slate-400">{v.narration}</p>
                    </td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(v.amount)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={v.status} /></td>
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
