export type RoleId =
  | 'owner'
  | 'accountant'
  | 'sales'
  | 'inventory'
  | 'tax'
  | 'finance'
  | 'hr'
  | 'auditor'

export type ModuleId =
  | 'dashboard'
  | 'workflow'
  | 'company'
  | 'masters'
  | 'vouchers'
  | 'inventory'
  | 'sales'
  | 'purchase'
  | 'gst'
  | 'banking'
  | 'payroll'
  | 'financials'
  | 'outstanding'
  | 'cost_budget'
  | 'mis_reports'
  | 'data_security'
  | 'export_comm'
  | 'advanced'

export type PermissionAction = 'view' | 'create' | 'alter' | 'delete' | 'export' | 'audit'

export interface RoleDefinition {
  id: RoleId
  name: string
  shortName: string
  badge: string
  tagline: string
  description: string
  userName: string
  email: string
  avatarInitials: string
  colorHex: string
  accentBg: string
  accentText: string
  accentBorder: string
  dashboardTitle: string
  dashboardSubtitle: string
  defaultModule: ModuleId
  allowedModules: ModuleId[]
  readOnlyModules: ModuleId[]
  permissions: Record<PermissionAction, boolean>
  moduleActions: Partial<Record<ModuleId, PermissionAction[]>>
  kpiFocus: string[]
  securityLevel: string
}

export interface ModuleMeta {
  id: ModuleId
  number?: number
  label: string
  shortLabel: string
  category:
    | 'Overview'
    | 'Setup & Masters'
    | 'Daily Operations'
    | 'Tax & Treasury'
    | 'People & Control'
    | 'Reports & Analytics'
    | 'Admin & Platform'
  shortcut?: string
  description: string
  subFeatures: string[]
}

export interface CompanyInfo {
  id: string
  name: string
  legalName: string
  gstin: string
  pan: string
  state: string
  stateCode: string
  financialYear: string
  booksFrom: string
  baseCurrency: string
  email: string
  phone: string
  address: string
  status: 'Active' | 'Shut'
  editLogEnabled: boolean
  tallyVaultEnabled: boolean
  revenue: number
  profit: number
  cashBalance: number
  receivables: number
  payables: number
  stockValue: number
}

export interface VoucherRecord {
  id: string
  number: string
  date: string
  type:
    | 'Contra'
    | 'Payment'
    | 'Receipt'
    | 'Journal'
    | 'Sales'
    | 'Purchase'
    | 'Debit Note'
    | 'Credit Note'
    | 'Memorandum'
    | 'Reversing Journal'
  party: string
  narration: string
  amount: number
  gstAmount: number
  status: 'Posted' | 'Pending' | 'Draft' | 'Reconciled'
  createdBy: string
  costCentre?: string
}

export interface StockItemRecord {
  id: string
  name: string
  sku: string
  group: string
  category: string
  hsn: string
  godown: string
  qty: number
  reorderLevel: number
  unit: string
  rate: number
  gstRate: number
  batchNo: string
  expiryDate: string
  bomEnabled: boolean
}

export interface InvoiceRecord {
  id: string
  invoiceNo: string
  date: string
  party: string
  gstin: string
  type: 'Sales Invoice' | 'Sales Order' | 'Quotation' | 'Delivery Note' | 'Sales Return' | 'Credit Sales' | 'Cash Sales'
  taxable: number
  cgst: number
  sgst: number
  igst: number
  total: number
  dueDate: string
  status: 'Paid' | 'Pending' | 'Overdue' | 'Converted' | 'Dispatched'
  irn?: string
  ewayBill?: string
}

export interface PurchaseRecord {
  id: string
  docNo: string
  date: string
  supplier: string
  gstin: string
  type: 'Purchase Invoice' | 'Purchase Order' | 'Receipt Note' | 'Purchase Return' | 'Debit Note'
  taxable: number
  gst: number
  total: number
  dueDate: string
  status: 'Received' | 'Pending' | 'Approved' | 'Matched' | 'Returned'
  trackingRef: string
}

export interface EmployeeRecord {
  id: string
  empCode: string
  name: string
  department: string
  designation: string
  group: string
  basic: number
  hra: number
  allowances: number
  pf: number
  esi: number
  pt: number
  netPay: number
  attendanceDays: number
  totalDays: number
  status: 'Processed' | 'Pending' | 'On Hold'
}

export interface LedgerRecord {
  id: string
  name: string
  group: string
  openingBalance: number
  closingBalance: number
  balanceType: 'Dr' | 'Cr'
  gstin?: string
  costCentreEnabled: boolean
}

export interface BillOutstanding {
  id: string
  billNo: string
  party: string
  kind: 'Receivable' | 'Payable'
  billDate: string
  dueDate: string
  amount: number
  pending: number
  overdueDays: number
  bucket: '0-30 Days' | '31-60 Days' | '61-90 Days' | '90+ Days'
  followUpStatus: 'Not Started' | 'Reminder Sent' | 'Promised' | 'Escalated'
}

export interface BankTxn {
  id: string
  date: string
  particulars: string
  voucherType: string
  instrumentNo: string
  bankName: string
  debit: number
  credit: number
  bankDate: string | null
  status: 'Reconciled' | 'Unreconciled' | 'Cheque Printed' | 'Deposit Pending'
}

export interface AuditLogEntry {
  id: string
  timestamp: string
  user: string
  role: string
  action: 'Created' | 'Altered' | 'Deleted' | 'Exported' | 'Login' | 'Approved' | 'Backup'
  module: string
  target: string
  version: string
  detail: string
  ip: string
}

export interface ModalPreviewState {
  type: 'invoice' | 'cheque' | 'whatsapp' | 'email' | null
  title?: string
  invoice?: InvoiceRecord
  amount?: number
  payee?: string
  date?: string
  partyName?: string
  message?: string
}
