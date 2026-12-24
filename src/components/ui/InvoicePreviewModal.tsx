import { X, Printer, MessageCircle, Mail, CheckCircle2, QrCode, Send } from 'lucide-react'
import type { CompanyInfo, ModalPreviewState } from '../../types/tally'
import { formatINR } from '../../utils/format'

export function InvoicePreviewModal({
  modal,
  company,
  onClose,
  onNotify,
}: {
  modal: ModalPreviewState
  company: CompanyInfo
  onClose: () => void
  onNotify: (msg: string) => void
}) {
  if (!modal.type) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl animate-fade-in">
        {/* Modal Header */}
        <div className="no-print flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">
            {modal.title ||
              (modal.type === 'invoice'
                ? 'GST Tax Invoice — Print Preview (A4)'
                : modal.type === 'cheque'
                  ? 'Cheque Printing Preview (CTS-2010)'
                  : modal.type === 'whatsapp'
                    ? 'WhatsApp Sharing Preview'
                    : 'Email Report Composer')}
          </h3>
          <div className="flex items-center gap-2">
            {modal.type === 'invoice' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2538] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#143954]"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* GST Tax Invoice Preview */}
        {modal.type === 'invoice' && modal.invoice && (
          <div className="p-6 text-xs text-slate-800">
            <div className="rounded-lg border-2 border-slate-800 p-5">
              <div className="flex flex-wrap justify-between gap-4 border-b border-slate-300 pb-4">
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-teal-700 uppercase">
                    Tax Invoice (Original for Recipient)
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-900">{company.name}</h2>
                  <p className="max-w-xs text-[11px] text-slate-600">{company.address}</p>
                  <p className="mt-1 font-mono text-[11px] font-semibold">
                    GSTIN: {company.gstin} • State: {company.state} ({company.stateCode})
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-slate-300 bg-slate-50">
                    <QrCode className="h-11 w-11 text-slate-800" />
                  </div>
                  <p className="mt-1 font-mono text-[9px] text-slate-500">
                    IRN: {modal.invoice.irn || 'Pending Generation'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-slate-300 py-3">
                <div>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase">Buyer (Bill To)</p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{modal.invoice.party}</p>
                  <p className="font-mono text-[11px] text-slate-600">GSTIN: {modal.invoice.gstin}</p>
                </div>
                <div className="text-right">
                  <p>
                    <span className="text-slate-500">Invoice No:</span>{' '}
                    <span className="font-mono font-bold">{modal.invoice.invoiceNo}</span>
                  </p>
                  <p className="mt-0.5">
                    <span className="text-slate-500">Date:</span>{' '}
                    <span className="font-semibold">{modal.invoice.date}</span>
                  </p>
                  <p className="mt-0.5">
                    <span className="text-slate-500">Due Date:</span>{' '}
                    <span className="font-semibold">{modal.invoice.dueDate}</span>
                  </p>
                  {modal.invoice.ewayBill && (
                    <p className="mt-0.5 font-mono text-[10px] text-teal-700">
                      E-Way Bill: {modal.invoice.ewayBill}
                    </p>
                  )}
                </div>
              </div>

              <table className="mt-3 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-50 text-[10px] uppercase">
                    <th className="py-2 pl-2">Description of Goods</th>
                    <th className="py-2">HSN/SAC</th>
                    <th className="py-2 text-right">Qty</th>
                    <th className="py-2 text-right">Rate</th>
                    <th className="py-2 pr-2 text-right">Taxable Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="py-2.5 pl-2 font-medium">Agro Supplies — Standard Order Lot</td>
                    <td className="py-2.5 font-mono">10051000</td>
                    <td className="py-2.5 text-right tabular-nums">120 Bags</td>
                    <td className="py-2.5 text-right tabular-nums">
                      {formatINR(Math.round(modal.invoice.taxable / 120))}
                    </td>
                    <td className="py-2.5 pr-2 text-right font-semibold tabular-nums">
                      {formatINR(modal.invoice.taxable, true)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 flex justify-end">
                <div className="w-64 space-y-1.5 text-right">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Taxable Subtotal</span>
                    <span className="font-semibold tabular-nums">{formatINR(modal.invoice.taxable, true)}</span>
                  </div>
                  {modal.invoice.cgst > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">CGST Output</span>
                        <span className="tabular-nums">{formatINR(modal.invoice.cgst, true)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">SGST Output</span>
                        <span className="tabular-nums">{formatINR(modal.invoice.sgst, true)}</span>
                      </div>
                    </>
                  )}
                  {modal.invoice.igst > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">IGST Output</span>
                      <span className="tabular-nums">{formatINR(modal.invoice.igst, true)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t-2 border-slate-800 pt-2 text-sm font-extrabold">
                    <span>Grand Total</span>
                    <span className="tabular-nums">{formatINR(modal.invoice.total, true)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-500">
                <div>
                  <p className="font-semibold text-slate-700">Bank: HDFC Bank Ltd • A/c: 50200011220042</p>
                  <p>IFSC: HDFC0000412 • Branch: Market Yard, Pune</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">For {company.name}</p>
                  <p className="mt-5 border-t border-slate-400 pt-0.5">Authorised Signatory</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cheque Printing Preview */}
        {modal.type === 'cheque' && (
          <div className="p-6">
            <div className="relative overflow-hidden rounded-xl border-2 border-teal-800/40 bg-gradient-to-br from-sky-50 via-white to-emerald-50/70 p-6 font-mono shadow-inner">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-extrabold tracking-wide text-blue-900">HDFC BANK LTD</p>
                  <p className="text-[10px] text-slate-500">Market Yard Branch, Pune - 411037 • IFSC: HDFC0000412</p>
                </div>
                <div className="flex items-center gap-1 rounded border border-slate-400 bg-white px-2.5 py-1 text-xs font-bold tracking-widest text-slate-800">
                  {modal.date || '24-12-2026'}
                </div>
              </div>
              <div className="mt-6 space-y-4 text-xs">
                <div className="flex items-baseline gap-2 border-b border-dashed border-slate-400 pb-1">
                  <span className="text-[10px] text-slate-500 uppercase">Pay</span>
                  <span className="text-sm font-bold text-slate-900">
                    {modal.payee || 'Sahyadri Fertilizers Ltd.'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 border-b border-dashed border-slate-400 pb-1 text-[11px] font-semibold text-slate-700">
                    Rupees One Lakh Eighty-Five Thousand Only
                  </div>
                  <div className="rounded border-2 border-slate-700 bg-white px-4 py-1.5 text-sm font-extrabold text-slate-900 tabular-nums">
                    {formatINR(modal.amount || 185000, true)}/-
                  </div>
                </div>
              </div>
              <div className="mt-7 flex items-end justify-between text-[10px]">
                <span className="rounded bg-slate-100 px-2 py-1 tracking-widest text-slate-600">
                  ⑈441082⑈ 411240012⑆ 50200011220042⑈ 29
                </span>
                <div className="text-right">
                  <p className="font-sans text-[11px] font-bold text-slate-800">For {company.name}</p>
                  <p className="mt-4 border-t border-slate-400 pt-0.5 text-slate-500">Authorised Signatory</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  onNotify('Cheque layout sent to CTS-2010 printer queue.')
                  onClose()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2538] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143954]"
              >
                <Printer className="h-3.5 w-3.5" /> Print Cheque Leaf
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Share Preview */}
        {modal.type === 'whatsapp' && (
          <div className="p-6">
            <div className="rounded-xl border border-emerald-200 bg-[#E7F8EE] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-800">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Business Template • {modal.partyName || 'Valued Partner'}
              </div>
              <div className="rounded-lg bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-xs">
                <p>
                  Namaste <strong>{modal.partyName || 'Mahalaxmi Agro Mart'}</strong> 🙏
                </p>
                <p className="mt-2">
                  {modal.message ||
                    `Please find attached your GST Tax Invoice from ${company.name}. Kindly process payment before the due date via NEFT/RTGS/UPI.`}
                </p>
                <p className="mt-2 font-mono text-[11px] text-emerald-700">
                  📎 PDF Attached • Verified TallyPrime E-Invoice
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  onNotify(`WhatsApp message queued for ${modal.partyName || 'customer'}.`)
                  onClose()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Send className="h-3.5 w-3.5" /> Send via WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* Email Report Preview */}
        {modal.type === 'email' && (
          <div className="space-y-3 p-6 text-xs">
            <div>
              <label className="font-semibold text-slate-600">To</label>
              <input
                type="text"
                defaultValue="accounts@mahalaxmiagro.in"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-600">Subject</label>
              <input
                type="text"
                defaultValue={modal.title || `${company.name} — Financial Statement & Ledger Export`}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-600">Message</label>
              <textarea
                rows={4}
                defaultValue={
                  modal.message ||
                  `Dear Sir/Madam,\n\nPlease find attached the latest TallyPrime report exported in PDF and Excel formats for FY 2026-27.\n\nRegards,\n${company.name}`
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none focus:border-teal-500"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> 2 attachments ready (PDF + XLSX)
              </span>
              <button
                type="button"
                onClick={() => {
                  onNotify('Email dispatched via TallyPrime SMTP relay.')
                  onClose()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2538] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143954]"
              >
                <Mail className="h-3.5 w-3.5" /> Send Email
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
