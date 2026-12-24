export function formatINR(value: number, showDecimals = false): string {
  const abs = Math.abs(value)
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(abs)
  return value < 0 ? `-${formatted}` : formatted
}

export function formatCompactINR(value: number): string {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)} K`
  return `${sign}₹${abs.toFixed(0)}`
}

export function formatNumberIN(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value)
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

export const STATUS_STYLES: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Posted: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Reconciled: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Matched: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Processed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Received: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Approved: 'bg-teal-50 text-teal-700 ring-teal-600/20',
  Converted: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  Dispatched: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  'Cheque Printed': 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  Promised: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  'Reminder Sent': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Unreconciled: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'Deposit Pending': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Draft: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  'Not Started': 'bg-slate-100 text-slate-600 ring-slate-500/20',
  Shut: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  'On Hold': 'bg-orange-50 text-orange-700 ring-orange-600/20',
  Returned: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  Overdue: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  Escalated: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}
