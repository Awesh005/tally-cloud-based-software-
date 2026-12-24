import { useState } from 'react'
import {
  Boxes,
  AlertTriangle,
  Warehouse,
  ArrowRightLeft,
  Plus,
  Printer,
  MessageCircle,
  ShoppingCart,
  TrendingUp,
  Clock,
  Tag,
} from 'lucide-react'
import { PURCHASE_DOCS, SALES_INVOICES, STOCK_ITEMS } from '../../data/mockData'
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

export function InventoryManagementModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('Stock Items')
  const totalVal = STOCK_ITEMS.reduce((a, s) => a + s.qty * s.rate, 0)
  const lowCount = STOCK_ITEMS.filter((s) => s.qty < s.reorderLevel).length

  return (
    <div>
      <ModuleHeader
        moduleNumber={4}
        title="Inventory Management"
        subtitle="Stock Groups, Categories, Items, Units, Godowns, Stock Journal, Physical Stock, Transfer, Batch/Expiry & BOM"
        shortcut="Alt+I"
        readOnly={readOnly}
        actions={
          <div className="flex gap-2">
            <ActionButton variant="secondary" icon={ArrowRightLeft} disabled={readOnly} onClick={() => onNotify('Stock Transfer voucher (Alt+F7) ready.')}>
              Transfer Stock
            </ActionButton>
            <ActionButton icon={Plus} disabled={readOnly} onClick={() => onNotify('Create Stock Item modal ready.')}>
              Add Stock Item
            </ActionButton>
          </div>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Stock Valuation" value={formatCompactINR(totalVal)} subtext={`${STOCK_ITEMS.length} active SKUs`} icon={Boxes} accent="amber" />
        <KpiCard title="Low Stock Alerts" value={`${lowCount} SKUs`} trend="Reorder now" trendUp={false} subtext="Below minimum level" icon={AlertTriangle} accent="rose" />
        <KpiCard title="Active Godowns" value="4 Locations" subtext="Pune, Nashik, Central, Ahd" icon={Warehouse} accent="teal" />
        <KpiCard title="BOM Manufacturing" value="3 Items" subtext="Enabled assemblies" icon={Tag} accent="navy" />
      </div>

      <SubTabBar
        tabs={['Stock Items', 'Groups & Categories', 'Godowns / Locations', 'Batch & Expiry', 'Stock Journal & BOM']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Stock Items' && (
        <Card title="Stock Summary & Item Master" subtitle="Includes HSN, UoM, GST %, reorder thresholds & valuation">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Item / SKU</th>
                  <th className="py-2">Group / Category</th>
                  <th className="py-2">HSN</th>
                  <th className="py-2">Godown</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Valuation</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STOCK_ITEMS.map((s) => {
                  const low = s.qty < s.reorderLevel
                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-2.5">
                        <p className="font-semibold text-slate-900">{s.name}</p>
                        <p className="font-mono text-[10px] text-slate-400">{s.sku} • GST {s.gstRate}%</p>
                      </td>
                      <td className="py-2.5 text-slate-600">{s.group} / {s.category}</td>
                      <td className="py-2.5 font-mono text-[11px]">{s.hsn}</td>
                      <td className="py-2.5 text-slate-600">{s.godown}</td>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{s.qty} {s.unit}</td>
                      <td className="py-2.5 text-right tabular-nums">{formatINR(s.rate)}</td>
                      <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(s.qty * s.rate)}</td>
                      <td className="py-2.5 text-right"><StatusBadge status={low ? 'Overdue' : 'Active'} /></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'Groups & Categories' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {['Seeds', 'Fertilizers', 'Equipment', 'Crop Care', 'Storage'].map((grp) => {
            const items = STOCK_ITEMS.filter((s) => s.group === grp)
            const val = items.reduce((a, b) => a + b.qty * b.rate, 0)
            return (
              <Card key={grp}>
                <p className="text-xs font-bold text-slate-900">{grp}</p>
                <p className="mt-1 text-[11px] text-slate-500">{items.length} stock item(s)</p>
                <p className="mt-3 text-lg font-extrabold text-teal-700 tabular-nums">{formatCompactINR(val)}</p>
              </Card>
            )
          })}
        </div>
      )}

      {tab === 'Godowns / Locations' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {['Pune Main Godown', 'Central Godown', 'Nashik Hub', 'Ahmedabad Depot'].map((gd) => {
            const items = STOCK_ITEMS.filter((s) => s.godown === gd)
            const val = items.reduce((a, b) => a + b.qty * b.rate, 0)
            return (
              <Card key={gd} title={gd} subtitle={`${items.length} SKU lots stored`}>
                <p className="text-xl font-extrabold text-slate-900 tabular-nums">{formatCompactINR(val)}</p>
                <div className="mt-3 space-y-1 text-[11px] text-slate-600">
                  {items.map((i) => (
                    <div key={i.id} className="flex justify-between">
                      <span className="truncate pr-2">{i.name}</span>
                      <span className="font-semibold tabular-nums">{i.qty} {i.unit}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {tab === 'Batch & Expiry' && (
        <Card title="Batch Management & Expiry Date Monitor" subtitle="FIFO allocation alerts for perishable inventory">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {STOCK_ITEMS.map((s) => (
              <div key={s.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <div className="flex items-start justify-between">
                  <p className="font-bold text-slate-900">{s.name}</p>
                  <StatusBadge status={s.expiryDate.includes('Jan') || s.expiryDate.includes('Feb') ? 'Pending' : 'Active'} />
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-600">Batch: <strong>{s.batchNo}</strong></p>
                <p className="mt-0.5 text-[11px] text-slate-600">Expiry: <strong>{s.expiryDate}</strong></p>
                <p className="mt-0.5 text-[11px] text-slate-500">Godown: {s.godown} • {s.qty} {s.unit}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Stock Journal & BOM' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card title="Manufacturing / Bill of Materials (BOM)" subtitle="Active production recipes">
            <div className="space-y-3 text-xs">
              {STOCK_ITEMS.filter((s) => s.bomEnabled).map((b) => (
                <div key={b.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <div className="flex justify-between">
                    <p className="font-bold text-slate-900">{b.name}</p>
                    <span className="rounded bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700">BOM Active</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">Output Unit: {b.unit} • Raw inputs tracked automatically via Stock Journal (Alt+F7)</p>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Physical Stock Verification" subtitle="Variance audit snapshot">
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between rounded-lg bg-emerald-50 p-3 text-emerald-900"><span>Last Physical Count Date</span><strong>20-Dec-2026</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Book vs Physical Variance</span><strong className="text-amber-700">-4 Bags (₹5,680)</strong></div>
              <div className="flex justify-between rounded-lg bg-slate-50 p-3"><span>Units of Measurement (UoM)</span><strong>Bags, Sets, Nos, Cans, Kg, Ltr</strong></div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export function SalesManagementModule({
  readOnly,
  onOpenModal,
  onNotify,
}: {
  readOnly: boolean
  onOpenModal: (m: ModalPreviewState) => void
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('All Documents')
  const tabs = ['All Documents', 'Sales Invoice', 'Sales Order', 'Quotation', 'Delivery Note', 'Price List & Discounts', 'Customers']
  const filtered =
    tab === 'All Documents' ? SALES_INVOICES : SALES_INVOICES.filter((i) => i.type === tab || (tab === 'Sales Invoice' && (i.type === 'Credit Sales' || i.type === 'Cash Sales')))

  return (
    <div>
      <ModuleHeader
        moduleNumber={5}
        title="Sales Management"
        subtitle="Sales Invoice, Orders, Quotations, Delivery Notes, Returns, Credit/Cash Sales, Price List, Discounts & Customers"
        shortcut="F8"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Plus} disabled={readOnly} onClick={() => onNotify('New GST Sales Invoice (F8) draft initialized.')}>
            New Sales Invoice
          </ActionButton>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Gross Sales (Shown)" value={formatCompactINR(SALES_INVOICES.reduce((a, b) => a + b.total, 0))} trend="+12.5%" icon={TrendingUp} accent="emerald" />
        <KpiCard title="Pending / Overdue" value={formatCompactINR(SALES_INVOICES.filter((x) => x.status === 'Pending' || x.status === 'Overdue').reduce((a, b) => a + b.total, 0))} icon={Clock} accent="rose" />
        <KpiCard title="Active Customers" value="48 Parties" subtext="B2B GST registered" icon={Boxes} accent="teal" />
        <KpiCard title="E-Invoice Ready" value="5 / 5 Tax Inv" subtext="IRN & QR generated" icon={Printer} accent="navy" />
      </div>

      <SubTabBar tabs={tabs} activeTab={tab} onChange={setTab} />

      {tab === 'Price List & Discounts' ? (
        <Card title="Customer Price Levels & Discount Rules">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
            {[
              { tier: 'Distributor Tier A', disc: '12% trade discount', credit: '45 Days Credit', minOrder: '₹2,50,000' },
              { tier: 'Wholesale Dealer', disc: '8% trade discount', credit: '30 Days Credit', minOrder: '₹1,00,000' },
              { tier: 'Retail / Cash Counter', disc: '2% prompt cash off', credit: 'Immediate Cash/UPI', minOrder: 'No Minimum' },
            ].map((p) => (
              <div key={p.tier} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-900">{p.tier}</p>
                <p className="mt-2 font-semibold text-emerald-700">{p.disc}</p>
                <p className="mt-1 text-slate-600">{p.credit} • Min: {p.minOrder}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : tab === 'Customers' ? (
        <Card title="Customer Directory (Sundry Debtors)">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 text-xs">
            {Array.from(new Set(SALES_INVOICES.map((i) => i.party))).map((party) => {
              const docs = SALES_INVOICES.filter((i) => i.party === party)
              const vol = docs.reduce((a, b) => a + b.total, 0)
              return (
                <div key={party} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-bold text-slate-900">{party}</p>
                  <p className="font-mono text-[10px] text-slate-500">GSTIN: {docs[0].gstin}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2">
                    <span className="text-slate-500">{docs.length} documents</span>
                    <span className="font-bold text-teal-700 tabular-nums">{formatINR(vol)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      ) : (
        <Card title={`${tab} Register`} subtitle="Click Print or WhatsApp icons to preview tax invoice & messaging templates">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Doc No</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2 text-right">Taxable</th>
                  <th className="py-2 text-right">GST</th>
                  <th className="py-2 text-right">Total</th>
                  <th className="py-2 text-right">Status</th>
                  <th className="py-2 text-right">Share / Print</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-mono text-[11px] font-semibold text-slate-900">{inv.invoiceNo}</td>
                    <td className="py-2.5 text-slate-500">{inv.date}</td>
                    <td className="py-2.5 text-slate-600">{inv.type}</td>
                    <td className="py-2.5">
                      <p className="font-semibold text-slate-900">{inv.party}</p>
                      <p className="font-mono text-[10px] text-slate-400">{inv.gstin}</p>
                    </td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(inv.taxable)}</td>
                    <td className="py-2.5 text-right tabular-nums text-slate-600">{formatINR(inv.cgst + inv.sgst + inv.igst)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(inv.total)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={inv.status} /></td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => onOpenModal({ type: 'invoice', invoice: inv })} className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100" title="Print Tax Invoice">
                          <Printer className="h-3.5 w-3.5" />
                        </button>
                        <button type="button" onClick={() => onOpenModal({ type: 'whatsapp', partyName: inv.party })} className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50" title="Send via WhatsApp">
                          <MessageCircle className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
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

export function PurchaseManagementModule({
  readOnly,
  onNotify,
}: {
  readOnly: boolean
  onNotify: (msg: string) => void
}) {
  const [tab, setTab] = useState('All Purchases')
  const filtered =
    tab === 'All Purchases' || tab === 'Suppliers' ? PURCHASE_DOCS : PURCHASE_DOCS.filter((p) => p.type === tab)

  return (
    <div>
      <ModuleHeader
        moduleNumber={6}
        title="Purchase Management"
        subtitle="Purchase Invoice, Purchase Order, Receipt Note (GRN), Purchase Return, Supplier Management, Tracking & Debit Note"
        shortcut="F9"
        readOnly={readOnly}
        actions={
          <ActionButton icon={Plus} disabled={readOnly} onClick={() => onNotify('New Purchase Order / Invoice entry ready.')}>
            Create Purchase
          </ActionButton>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard title="Purchase Value (Active)" value={formatCompactINR(PURCHASE_DOCS.reduce((a, b) => a + b.total, 0))} icon={ShoppingCart} accent="navy" />
        <KpiCard title="Input GST Credit" value={formatCompactINR(PURCHASE_DOCS.reduce((a, b) => a + b.gst, 0))} subtext="Eligible for ITC" icon={Tag} accent="emerald" />
        <KpiCard title="Open Tracking Refs" value="5 Shipments" subtext="Linked PO → GRN → Bill" icon={Clock} accent="amber" />
      </div>

      <SubTabBar
        tabs={['All Purchases', 'Purchase Invoice', 'Purchase Order', 'Receipt Note', 'Debit Note', 'Suppliers']}
        activeTab={tab}
        onChange={setTab}
      />

      {tab === 'Suppliers' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 text-xs">
          {Array.from(new Set(PURCHASE_DOCS.map((p) => p.supplier))).map((sup) => {
            const docs = PURCHASE_DOCS.filter((p) => p.supplier === sup)
            return (
              <Card key={sup} title={sup} subtitle={`GSTIN: ${docs[0].gstin}`}>
                <div className="flex justify-between">
                  <span className="text-slate-500">{docs.length} linked bill(s)</span>
                  <span className="font-bold tabular-nums">{formatINR(docs.reduce((a, b) => a + b.total, 0))}</span>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card title="Procurement & Tracking Register">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-[10px] text-slate-500 uppercase">
                <tr>
                  <th className="py-2">Doc No</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Supplier</th>
                  <th className="py-2">Tracking Ref</th>
                  <th className="py-2 text-right">Taxable</th>
                  <th className="py-2 text-right">GST</th>
                  <th className="py-2 text-right">Total</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-mono text-[11px] font-semibold">{p.docNo}</td>
                    <td className="py-2.5 text-slate-500">{p.date}</td>
                    <td className="py-2.5 text-teal-700 font-medium">{p.type}</td>
                    <td className="py-2.5 font-semibold text-slate-900">{p.supplier}</td>
                    <td className="py-2.5 font-mono text-[11px] text-slate-500">{p.trackingRef}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(p.taxable)}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatINR(p.gst)}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums">{formatINR(p.total)}</td>
                    <td className="py-2.5 text-right"><StatusBadge status={p.status} /></td>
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
