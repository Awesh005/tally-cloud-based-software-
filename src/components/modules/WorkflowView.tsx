import {
  Building2,
  BookOpen,
  ShoppingCart,
  Boxes,
  Landmark,
  PieChart,
  CheckCircle2,
  ArrowRight,
  Lock,
} from 'lucide-react'
import { canAccessModule } from '../../data/rbac'
import type { ModuleId, RoleDefinition } from '../../types/tally'
import { ActionButton, Card, ModuleHeader } from '../ui/Primitives'

const WORKFLOW_STEPS: Array<{
  step: number
  title: string
  subtitle: string
  icon: typeof Building2
  moduleId: ModuleId
  secondaryModule?: ModuleId
  status: string
  tasks: string[]
}> = [
  {
    step: 1,
    title: 'Company Creation',
    subtitle: 'Set up company profile, GSTIN, Financial Year, Features (F11) & Security Control',
    icon: Building2,
    moduleId: 'company',
    status: 'Completed',
    tasks: ['Create / Select Company', 'Configure FY 2026-27', 'Enable GST & Edit Log', 'Assign User Roles'],
  },
  {
    step: 2,
    title: 'Groups & Ledgers',
    subtitle: 'Build Chart of Accounts, Cost Centres, Budgets, Voucher Types & Scenarios',
    icon: BookOpen,
    moduleId: 'masters',
    status: 'Completed',
    tasks: ['Account Groups Tree', 'Customer & Vendor Ledgers', 'Tax & Bank Ledgers', 'Cost Categories & Centres'],
  },
  {
    step: 3,
    title: 'Purchase & Sales',
    subtitle: 'Execute Quotations, Orders, Receipt/Delivery Notes, Invoices & Debit/Credit Notes',
    icon: ShoppingCart,
    moduleId: 'sales',
    secondaryModule: 'purchase',
    status: 'Active Daily',
    tasks: ['Purchase Order → Invoice', 'Quotation → Sales Order', 'Tax Invoice Generation', 'Returns & Price Lists'],
  },
  {
    step: 4,
    title: 'Inventory & GST',
    subtitle: 'Track stock across godowns, batches, expiry, BOM, HSN/SAC, E-Invoice & GSTR filings',
    icon: Boxes,
    moduleId: 'inventory',
    secondaryModule: 'gst',
    status: 'In Progress',
    tasks: ['Godown Stock Transfer', 'Batch & Expiry Check', 'E-Invoice IRN & E-Way Bill', 'GSTR-1 & GSTR-3B Match'],
  },
  {
    step: 5,
    title: 'Payments & Receipts',
    subtitle: 'Post Contra, Payment, Receipt vouchers, print cheques, BRS & settle outstandings',
    icon: Landmark,
    moduleId: 'banking',
    secondaryModule: 'outstanding',
    status: 'Pending BRS',
    tasks: ['NEFT / RTGS / UPI Entries', 'CTS-2010 Cheque Printing', 'Bank Reconciliation (BRS)', 'Receivable Follow-up'],
  },
  {
    step: 6,
    title: 'Final Accounts & Reports',
    subtitle: 'Close books with Trial Balance, Trading, P&L, Balance Sheet, Ratios & MIS Exports',
    icon: PieChart,
    moduleId: 'financials',
    secondaryModule: 'mis_reports',
    status: 'Ready to Review',
    tasks: ['Trial Balance Validation', 'Trading & P&L Statement', 'Balance Sheet & Cash Flow', 'Export PDF / Excel / XML'],
  },
]

export function WorkflowView({
  role,
  onNavigate,
}: {
  role: RoleDefinition
  onNavigate: (m: ModuleId) => void
}) {
  return (
    <div>
      <ModuleHeader
        title="TallyPrime Complete Business Workflow"
        subtitle="Interactive 6-stage accounting lifecycle mapped directly to your role permissions"
        shortcut="Alt+W"
      />

      {/* Horizontal Progress Bar */}
      <div className="mb-6 rounded-2xl bg-[#0B2538] p-5 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
            End-to-End Flow Sequence
          </p>
          <span className="text-[11px] text-teal-200">
            Role: <strong className="text-white">{role.name}</strong>
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {WORKFLOW_STEPS.map((w, idx) => (
            <div key={w.step} className="relative rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <div className="flex items-center justify-between">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-[11px] font-extrabold text-[#0B2538]">
                  {w.step}
                </span>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-teal-300/60 lg:block" />
                )}
              </div>
              <p className="mt-2 text-xs font-bold text-white">{w.title}</p>
              <p className="mt-0.5 text-[10px] text-emerald-300">{w.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Stage Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {WORKFLOW_STEPS.map((w) => {
          const Icon = w.icon
          const primaryAllowed = canAccessModule(role, w.moduleId)
          const secondaryAllowed = w.secondaryModule ? canAccessModule(role, w.secondaryModule) : false

          return (
            <Card key={w.step} className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2538] text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-teal-700 uppercase">
                      Stage 0{w.step}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{w.title}</h3>
                  </div>
                </div>
                {primaryAllowed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" />
                )}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600">{w.subtitle}</p>

              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                {w.tasks.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <ActionButton
                  disabled={!primaryAllowed}
                  onClick={() => onNavigate(w.moduleId)}
                  className="flex-1 justify-center"
                >
                  {primaryAllowed ? `Open ${w.title.split(' ')[0]}` : 'Locked by Role'}
                </ActionButton>
                {w.secondaryModule && (
                  <ActionButton
                    variant="secondary"
                    disabled={!secondaryAllowed}
                    onClick={() => w.secondaryModule && onNavigate(w.secondaryModule)}
                  >
                    + Linked
                  </ActionButton>
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
