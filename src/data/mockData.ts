import type {
  AuditLogEntry,
  BankTxn,
  BillOutstanding,
  CompanyInfo,
  EmployeeRecord,
  InvoiceRecord,
  LedgerRecord,
  PurchaseRecord,
  StockItemRecord,
  VoucherRecord,
} from '../types/tally'

export const COMPANIES: CompanyInfo[] = [
  {
    id: 'comp-1',
    name: 'Bharat Agro Traders Pvt. Ltd.',
    legalName: 'Bharat Agro Traders Private Limited',
    gstin: '27AABCB1234F1Z5',
    pan: 'AABCB1234F',
    state: 'Maharashtra',
    stateCode: '27',
    financialYear: 'FY 2026-27',
    booksFrom: '01-Apr-2026',
    baseCurrency: 'INR (₹)',
    email: 'accounts@bharatagro.in',
    phone: '+91 20 6721 4400',
    address: 'Plot 14, Market Yard, Gultekdi, Pune - 411037, Maharashtra',
    status: 'Active',
    editLogEnabled: true,
    tallyVaultEnabled: true,
    revenue: 48650000,
    profit: 8420000,
    cashBalance: 6480000,
    receivables: 5120000,
    payables: 3290000,
    stockValue: 11840000,
  },
  {
    id: 'comp-2',
    name: 'Sunrise Electronics LLP',
    legalName: 'Sunrise Electronics Limited Liability Partnership',
    gstin: '24AADFS8821K1Z9',
    pan: 'AADFS8821K',
    state: 'Gujarat',
    stateCode: '24',
    financialYear: 'FY 2026-27',
    booksFrom: '01-Apr-2026',
    baseCurrency: 'INR (₹)',
    email: 'finance@sunriseelec.in',
    phone: '+91 79 4012 8890',
    address: '402 Titanium Heights, SG Highway, Ahmedabad - 380015, Gujarat',
    status: 'Active',
    editLogEnabled: true,
    tallyVaultEnabled: false,
    revenue: 31200000,
    profit: 4910000,
    cashBalance: 4120000,
    receivables: 2890000,
    payables: 1940000,
    stockValue: 7450000,
  },
  {
    id: 'comp-3',
    name: 'Apex Textiles India',
    legalName: 'Apex Textiles India Proprietorship',
    gstin: '29AGHPT4410N1Z2',
    pan: 'AGHPT4410N',
    state: 'Karnataka',
    stateCode: '29',
    financialYear: 'FY 2026-27',
    booksFrom: '01-Apr-2026',
    baseCurrency: 'INR (₹)',
    email: 'billing@apextextiles.in',
    phone: '+91 80 2298 1140',
    address: '88 Industrial Suburb, Yeshwanthpur, Bengaluru - 560022, Karnataka',
    status: 'Shut',
    editLogEnabled: false,
    tallyVaultEnabled: true,
    revenue: 18450000,
    profit: 2640000,
    cashBalance: 1980000,
    receivables: 1410000,
    payables: 980000,
    stockValue: 4920000,
  },
]

export const MONTHLY_REVENUE_DATA = [
  { month: 'Apr', sales: 3250000, purchase: 2140000, profit: 640000, gstOut: 485000, itc: 342000 },
  { month: 'May', sales: 3680000, purchase: 2380000, profit: 720000, gstOut: 532000, itc: 389000 },
  { month: 'Jun', sales: 4120000, purchase: 2690000, profit: 810000, gstOut: 618000, itc: 441000 },
  { month: 'Jul', sales: 3890000, purchase: 2510000, profit: 760000, gstOut: 576000, itc: 415000 },
  { month: 'Aug', sales: 4460000, purchase: 2820000, profit: 910000, gstOut: 669000, itc: 468000 },
  { month: 'Sep', sales: 4980000, purchase: 3110000, profit: 1080000, gstOut: 747000, itc: 512000 },
  { month: 'Oct', sales: 5620000, purchase: 3490000, profit: 1240000, gstOut: 843000, itc: 598000 },
  { month: 'Nov', sales: 5190000, purchase: 3260000, profit: 1120000, gstOut: 778000, itc: 546000 },
  { month: 'Dec', sales: 5840000, purchase: 3620000, profit: 1340000, gstOut: 876000, itc: 614000 },
]

export const CASH_FLOW_DATA = [
  { month: 'Jul', inflow: 4210000, outflow: 3450000 },
  { month: 'Aug', inflow: 4680000, outflow: 3890000 },
  { month: 'Sep', inflow: 5120000, outflow: 4180000 },
  { month: 'Oct', inflow: 5940000, outflow: 4520000 },
  { month: 'Nov', inflow: 5340000, outflow: 4380000 },
  { month: 'Dec', inflow: 6180000, outflow: 4690000 },
]

export const AGEING_DATA = [
  { bucket: '0-30 Days', receivable: 2840000, payable: 1920000 },
  { bucket: '31-60 Days', receivable: 1260000, payable: 840000 },
  { bucket: '61-90 Days', receivable: 680000, payable: 390000 },
  { bucket: '90+ Days', receivable: 340000, payable: 140000 },
]

export const DEPARTMENT_BUDGET_DATA = [
  { dept: 'Sales & Marketing', budget: 1800000, actual: 1620000 },
  { dept: 'Operations & Logistics', budget: 2400000, actual: 2580000 },
  { dept: 'Procurement', budget: 1200000, actual: 1090000 },
  { dept: 'IT & Cloud ERP', budget: 650000, actual: 590000 },
  { dept: 'HR & Admin', budget: 980000, actual: 940000 },
  { dept: 'Finance & Compliance', budget: 540000, actual: 515000 },
]

export const ACCOUNT_GROUPS = [
  {
    name: 'Capital Account',
    nature: 'Liabilities',
    subGroups: ['Reserves & Surplus', 'Share Capital'],
    ledgerCount: 4,
    balance: 18500000,
    balanceType: 'Cr' as const,
  },
  {
    name: 'Current Liabilities',
    nature: 'Liabilities',
    subGroups: ['Sundry Creditors', 'Duties & Taxes', 'Provisions'],
    ledgerCount: 38,
    balance: 5420000,
    balanceType: 'Cr' as const,
  },
  {
    name: 'Fixed Assets',
    nature: 'Assets',
    subGroups: ['Land & Building', 'Plant & Machinery', 'Vehicles', 'Computers'],
    ledgerCount: 12,
    balance: 14280000,
    balanceType: 'Dr' as const,
  },
  {
    name: 'Current Assets',
    nature: 'Assets',
    subGroups: ['Sundry Debtors', 'Cash-in-Hand', 'Bank Accounts', 'Stock-in-Hand'],
    ledgerCount: 64,
    balance: 23440000,
    balanceType: 'Dr' as const,
  },
  {
    name: 'Sales Accounts',
    nature: 'Income',
    subGroups: ['Local GST Sales', 'Interstate IGST Sales', 'Export Sales'],
    ledgerCount: 7,
    balance: 48650000,
    balanceType: 'Cr' as const,
  },
  {
    name: 'Purchase Accounts',
    nature: 'Expenses',
    subGroups: ['Local GST Purchases', 'Interstate Purchases', 'Import Purchases'],
    ledgerCount: 9,
    balance: 28920000,
    balanceType: 'Dr' as const,
  },
  {
    name: 'Indirect Expenses',
    nature: 'Expenses',
    subGroups: ['Salaries & Wages', 'Office Rent', 'Electricity', 'Depreciation'],
    ledgerCount: 24,
    balance: 6840000,
    balanceType: 'Dr' as const,
  },
]

export const LEDGERS: LedgerRecord[] = [
  { id: 'l-1', name: 'HDFC Bank Current A/c - 0042', group: 'Bank Accounts', openingBalance: 3250000, closingBalance: 4820000, balanceType: 'Dr', costCentreEnabled: false },
  { id: 'l-2', name: 'ICICI Bank OD A/c - 8910', group: 'Bank Accounts', openingBalance: 1400000, closingBalance: 1180000, balanceType: 'Dr', costCentreEnabled: false },
  { id: 'l-3', name: 'Cash-in-Hand (Main Office)', group: 'Cash-in-Hand', openingBalance: 410000, closingBalance: 480000, balanceType: 'Dr', costCentreEnabled: false },
  { id: 'l-4', name: 'Mahalaxmi Agro Mart', group: 'Sundry Debtors', openingBalance: 640000, closingBalance: 1485000, balanceType: 'Dr', gstin: '27AABCM2210H1Z8', costCentreEnabled: true },
  { id: 'l-5', name: 'Kisan Feeds & Co.', group: 'Sundry Debtors', openingBalance: 320000, closingBalance: 960000, balanceType: 'Dr', gstin: '24AAKFK7712M1Z3', costCentreEnabled: true },
  { id: 'l-6', name: 'Sahyadri Fertilizers Ltd.', group: 'Sundry Creditors', openingBalance: 810000, closingBalance: 1420000, balanceType: 'Cr', gstin: '27AABCS4418K1Z1', costCentreEnabled: true },
  { id: 'l-7', name: 'Deccan Seeds Pvt. Ltd.', group: 'Sundry Creditors', openingBalance: 490000, closingBalance: 925000, balanceType: 'Cr', gstin: '29AABCD1190F1Z5', costCentreEnabled: false },
  { id: 'l-8', name: 'Output CGST @ 9%', group: 'Duties & Taxes', openingBalance: 0, closingBalance: 618000, balanceType: 'Cr', costCentreEnabled: false },
  { id: 'l-9', name: 'Output SGST @ 9%', group: 'Duties & Taxes', openingBalance: 0, closingBalance: 618000, balanceType: 'Cr', costCentreEnabled: false },
  { id: 'l-10', name: 'Input IGST @ 18%', group: 'Duties & Taxes', openingBalance: 140000, closingBalance: 892000, balanceType: 'Dr', costCentreEnabled: false },
  { id: 'l-11', name: 'Salaries & Allowances', group: 'Indirect Expenses', openingBalance: 0, closingBalance: 4120000, balanceType: 'Dr', costCentreEnabled: true },
  { id: 'l-12', name: 'Factory & Godown Rent', group: 'Indirect Expenses', openingBalance: 0, closingBalance: 1440000, balanceType: 'Dr', costCentreEnabled: true },
]

export const VOUCHERS: VoucherRecord[] = [
  { id: 'v-1', number: 'SAL/26-27/1048', date: '24-Dec-2026', type: 'Sales', party: 'Mahalaxmi Agro Mart', narration: 'Supply of Hybrid Maize Seeds - 120 Bags', amount: 424800, gstAmount: 64800, status: 'Posted', createdBy: 'Vikram Deshmukh', costCentre: 'Pune West' },
  { id: 'v-2', number: 'PUR/26-27/0612', date: '24-Dec-2026', type: 'Purchase', party: 'Sahyadri Fertilizers Ltd.', narration: 'Bulk Urea & DAP procurement - PO/418', amount: 619500, gstAmount: 94500, status: 'Posted', createdBy: 'Sandeep Patel', costCentre: 'Central Godown' },
  { id: 'v-3', number: 'RCP/26-27/0891', date: '23-Dec-2026', type: 'Receipt', party: 'Kisan Feeds & Co.', narration: 'NEFT receipt against INV/1021', amount: 315000, gstAmount: 0, status: 'Reconciled', createdBy: 'Rohit Verma', costCentre: 'Gujarat Region' },
  { id: 'v-4', number: 'PAY/26-27/0744', date: '23-Dec-2026', type: 'Payment', party: 'Deccan Seeds Pvt. Ltd.', narration: 'RTGS settlement for bill DS/988', amount: 248000, gstAmount: 0, status: 'Posted', createdBy: 'Rohit Verma', costCentre: 'Procurement' },
  { id: 'v-5', number: 'CNT/26-27/0118', date: '22-Dec-2026', type: 'Contra', party: 'HDFC Bank → Cash-in-Hand', narration: 'Cash withdrawal for petty office expenses', amount: 85000, gstAmount: 0, status: 'Posted', createdBy: 'CA Meera Nair' },
  { id: 'v-6', number: 'JRN/26-27/0294', date: '22-Dec-2026', type: 'Journal', party: 'Depreciation A/c', narration: 'Monthly depreciation provision on machinery', amount: 112500, gstAmount: 0, status: 'Pending', createdBy: 'CA Meera Nair', costCentre: 'Operations' },
  { id: 'v-7', number: 'DRN/26-27/0056', date: '21-Dec-2026', type: 'Debit Note', party: 'Sahyadri Fertilizers Ltd.', narration: 'Shortage claim on damaged 8 bags', amount: 28320, gstAmount: 4320, status: 'Posted', createdBy: 'Sandeep Patel' },
  { id: 'v-8', number: 'CRN/26-27/0081', date: '20-Dec-2026', type: 'Credit Note', party: 'GreenValley Organics', narration: 'Volume discount credit note Q3', amount: 41300, gstAmount: 6300, status: 'Posted', createdBy: 'Vikram Deshmukh' },
  { id: 'v-9', number: 'MEM/26-27/0019', date: '20-Dec-2026', type: 'Memorandum', party: 'Staff Tour Advance', narration: 'Provisional memo entry for Nashik dealer meet', amount: 45000, gstAmount: 0, status: 'Draft', createdBy: 'CA Meera Nair' },
  { id: 'v-10', number: 'REV/26-27/0012', date: '19-Dec-2026', type: 'Reversing Journal', party: 'Accrued Electricity Bill', narration: 'Month-end power provision auto-reverse 01-Jan', amount: 64200, gstAmount: 0, status: 'Pending', createdBy: 'CA Meera Nair' },
]

export const STOCK_ITEMS: StockItemRecord[] = [
  { id: 's-1', name: 'Hybrid Maize Seeds (25 kg)', sku: 'AGR-MZ-25', group: 'Seeds', category: 'High Yield', hsn: '10051000', godown: 'Pune Main Godown', qty: 480, reorderLevel: 150, unit: 'Bags', rate: 1850, gstRate: 5, batchNo: 'BM-2609A', expiryDate: '15-Jun-2027', bomEnabled: false },
  { id: 's-2', name: 'Organic NPK Bio-Fertilizer (50 kg)', sku: 'FRT-NPK-50', group: 'Fertilizers', category: 'Organic', hsn: '31052000', godown: 'Pune Main Godown', qty: 68, reorderLevel: 120, unit: 'Bags', rate: 1420, gstRate: 5, batchNo: 'BN-2604F', expiryDate: '28-Jan-2027', bomEnabled: true },
  { id: 's-3', name: 'Drip Irrigation Kit (1 Acre)', sku: 'IRR-DRP-01', group: 'Equipment', category: 'Precision Farming', hsn: '84248200', godown: 'Nashik Hub', qty: 42, reorderLevel: 25, unit: 'Sets', rate: 14800, gstRate: 12, batchNo: 'DI-2611K', expiryDate: 'N/A', bomEnabled: true },
  { id: 's-4', name: 'Neem Coated Urea (45 kg)', sku: 'FRT-UR-45', group: 'Fertilizers', category: 'Standard', hsn: '31021000', godown: 'Central Godown', qty: 840, reorderLevel: 300, unit: 'Bags', rate: 620, gstRate: 5, batchNo: 'UR-2610Z', expiryDate: '30-Nov-2027', bomEnabled: false },
  { id: 's-5', name: 'Solar Water Pump 5HP', sku: 'EQP-SLR-5H', group: 'Equipment', category: 'Solar', hsn: '84137010', godown: 'Ahmedabad Depot', qty: 14, reorderLevel: 20, unit: 'Nos', rate: 68500, gstRate: 12, batchNo: 'SP-2608X', expiryDate: 'N/A', bomEnabled: false },
  { id: 's-6', name: 'Bio-Pesticide Neem Oil (5 Ltr)', sku: 'PST-NM-05', group: 'Crop Care', category: 'Organic', hsn: '38089199', godown: 'Nashik Hub', qty: 95, reorderLevel: 80, unit: 'Cans', rate: 980, gstRate: 18, batchNo: 'NO-2603C', expiryDate: '12-Jan-2027', bomEnabled: true },
  { id: 's-7', name: 'HDPE Tarpaulin Sheet (18x24)', sku: 'STR-TRP-18', group: 'Storage', category: 'Heavy Duty', hsn: '39269099', godown: 'Pune Main Godown', qty: 165, reorderLevel: 60, unit: 'Nos', rate: 2150, gstRate: 18, batchNo: 'TP-2612M', expiryDate: 'N/A', bomEnabled: false },
  { id: 's-8', name: 'Soybean Certified Seed (30 kg)', sku: 'AGR-SY-30', group: 'Seeds', category: 'Certified', hsn: '12011000', godown: 'Central Godown', qty: 32, reorderLevel: 100, unit: 'Bags', rate: 2450, gstRate: 0, batchNo: 'SB-2605E', expiryDate: '05-Feb-2027', bomEnabled: false },
]

export const SALES_INVOICES: InvoiceRecord[] = [
  { id: 'inv-1', invoiceNo: 'BAT/26-27/1048', date: '24-Dec-2026', party: 'Mahalaxmi Agro Mart', gstin: '27AABCM2210H1Z8', type: 'Sales Invoice', taxable: 360000, cgst: 32400, sgst: 32400, igst: 0, total: 424800, dueDate: '23-Jan-2027', status: 'Pending', irn: '9f4a21c8...e912a', ewayBill: '241598442100' },
  { id: 'inv-2', invoiceNo: 'BAT/26-27/1047', date: '23-Dec-2026', party: 'Kisan Feeds & Co.', gstin: '24AAKFK7712M1Z3', type: 'Credit Sales', taxable: 520000, cgst: 0, sgst: 0, igst: 62400, total: 582400, dueDate: '22-Jan-2027', status: 'Dispatched', irn: '6d8b14a2...b441f', ewayBill: '241598442087' },
  { id: 'inv-3', invoiceNo: 'BAT/26-27/1046', date: '22-Dec-2026', party: 'GreenValley Organics', gstin: '27AABCG5519P1Z4', type: 'Sales Invoice', taxable: 245000, cgst: 14700, sgst: 14700, igst: 0, total: 274400, dueDate: '21-Jan-2027', status: 'Paid', irn: '1c3e88f0...d220a' },
  { id: 'inv-4', invoiceNo: 'SO/26-27/0392', date: '21-Dec-2026', party: 'Narmada Farm Solutions', gstin: '23AAACN9912R1Z6', type: 'Sales Order', taxable: 810000, cgst: 0, sgst: 0, igst: 97200, total: 907200, dueDate: '05-Jan-2027', status: 'Converted' },
  { id: 'inv-5', invoiceNo: 'QTN/26-27/0184', date: '20-Dec-2026', party: 'Krishi Vikas Kendra', gstin: '27AAACK3320D1Z1', type: 'Quotation', taxable: 465000, cgst: 27900, sgst: 27900, igst: 0, total: 520800, dueDate: '31-Dec-2026', status: 'Pending' },
  { id: 'inv-6', invoiceNo: 'BAT/26-27/1039', date: '10-Nov-2026', party: 'Pragati Seeds Depot', gstin: '27AABCP8831L1Z9', type: 'Sales Invoice', taxable: 192000, cgst: 17280, sgst: 17280, igst: 0, total: 226560, dueDate: '10-Dec-2026', status: 'Overdue', irn: '3a7f90d1...a881e' },
  { id: 'inv-7', invoiceNo: 'CSH/26-27/0219', date: '24-Dec-2026', party: 'Walk-in Cash Customer', gstin: 'Unregistered', type: 'Cash Sales', taxable: 42000, cgst: 2520, sgst: 2520, igst: 0, total: 47040, dueDate: '24-Dec-2026', status: 'Paid' },
  { id: 'inv-8', invoiceNo: 'DN/26-27/0411', date: '22-Dec-2026', party: 'Mahalaxmi Agro Mart', gstin: '27AABCM2210H1Z8', type: 'Delivery Note', taxable: 360000, cgst: 32400, sgst: 32400, igst: 0, total: 424800, dueDate: '22-Dec-2026', status: 'Dispatched' },
]

export const PURCHASE_DOCS: PurchaseRecord[] = [
  { id: 'p-1', docNo: 'PUR/26-27/0612', date: '24-Dec-2026', supplier: 'Sahyadri Fertilizers Ltd.', gstin: '27AABCS4418K1Z1', type: 'Purchase Invoice', taxable: 525000, gst: 94500, total: 619500, dueDate: '23-Jan-2027', status: 'Matched', trackingRef: 'TRK-PO-418' },
  { id: 'p-2', docNo: 'PO/26-27/0422', date: '23-Dec-2026', supplier: 'Deccan Seeds Pvt. Ltd.', gstin: '29AABCD1190F1Z5', type: 'Purchase Order', taxable: 380000, gst: 19000, total: 399000, dueDate: '08-Jan-2027', status: 'Approved', trackingRef: 'TRK-PO-422' },
  { id: 'p-3', docNo: 'GRN/26-27/0319', date: '22-Dec-2026', supplier: 'Gujarat Solar Pumps Co.', gstin: '24AAACG4512F1Z2', type: 'Receipt Note', taxable: 685000, gst: 82200, total: 767200, dueDate: '21-Jan-2027', status: 'Received', trackingRef: 'TRK-PO-409' },
  { id: 'p-4', docNo: 'DRN/26-27/0056', date: '21-Dec-2026', supplier: 'Sahyadri Fertilizers Ltd.', gstin: '27AABCS4418K1Z1', type: 'Debit Note', taxable: 24000, gst: 4320, total: 28320, dueDate: '21-Dec-2026', status: 'Returned', trackingRef: 'TRK-PO-411' },
  { id: 'p-5', docNo: 'PUR/26-27/0604', date: '18-Dec-2026', supplier: 'Navbharat Bio-Chem', gstin: '27AAACN2214Q1Z7', type: 'Purchase Invoice', taxable: 294000, gst: 52920, total: 346920, dueDate: '17-Jan-2027', status: 'Pending', trackingRef: 'TRK-PO-405' },
]

export const EMPLOYEES: EmployeeRecord[] = [
  { id: 'e-1', empCode: 'EMP-001', name: 'Vikram Deshmukh', department: 'Sales', designation: 'Regional Sales Lead', group: 'Field Staff', basic: 48000, hra: 19200, allowances: 12000, pf: 1800, esi: 0, pt: 200, netPay: 77200, attendanceDays: 26, totalDays: 26, status: 'Processed' },
  { id: 'e-2', empCode: 'EMP-002', name: 'Sandeep Patel', department: 'Operations', designation: 'Inventory Manager', group: 'Warehouse', basic: 42000, hra: 16800, allowances: 9500, pf: 1800, esi: 0, pt: 200, netPay: 66300, attendanceDays: 25, totalDays: 26, status: 'Processed' },
  { id: 'e-3', empCode: 'EMP-003', name: 'Ananya Iyer', department: 'Finance', designation: 'GST Compliance Officer', group: 'Corporate', basic: 52000, hra: 20800, allowances: 11000, pf: 1800, esi: 0, pt: 200, netPay: 81800, attendanceDays: 26, totalDays: 26, status: 'Processed' },
  { id: 'e-4', empCode: 'EMP-004', name: 'Ramesh Jadhav', department: 'Operations', designation: 'Godown Supervisor', group: 'Warehouse', basic: 18000, hra: 7200, allowances: 3500, pf: 1800, esi: 215, pt: 200, netPay: 26485, attendanceDays: 24, totalDays: 26, status: 'Pending' },
  { id: 'e-5', empCode: 'EMP-005', name: 'Sneha Kulkarni', department: 'HR & Admin', designation: 'HR Executive', group: 'Corporate', basic: 32000, hra: 12800, allowances: 6000, pf: 1800, esi: 0, pt: 200, netPay: 48800, attendanceDays: 26, totalDays: 26, status: 'Processed' },
  { id: 'e-6', empCode: 'EMP-006', name: 'Mahesh Bhosale', department: 'Sales', designation: 'Billing Associate', group: 'Field Staff', basic: 16500, hra: 6600, allowances: 2400, pf: 1800, esi: 191, pt: 200, netPay: 23309, attendanceDays: 22, totalDays: 26, status: 'On Hold' },
]

export const OUTSTANDING_BILLS: BillOutstanding[] = [
  { id: 'b-1', billNo: 'BAT/26-27/1048', party: 'Mahalaxmi Agro Mart', kind: 'Receivable', billDate: '24-Dec-2026', dueDate: '23-Jan-2027', amount: 424800, pending: 424800, overdueDays: 0, bucket: '0-30 Days', followUpStatus: 'Not Started' },
  { id: 'b-2', billNo: 'BAT/26-27/1029', party: 'Kisan Feeds & Co.', kind: 'Receivable', billDate: '02-Nov-2026', dueDate: '02-Dec-2026', amount: 640000, pending: 480000, overdueDays: 22, bucket: '31-60 Days', followUpStatus: 'Promised' },
  { id: 'b-3', billNo: 'BAT/26-27/0998', party: 'Pragati Seeds Depot', kind: 'Receivable', billDate: '04-Oct-2026', dueDate: '03-Nov-2026', amount: 340000, pending: 340000, overdueDays: 51, bucket: '61-90 Days', followUpStatus: 'Reminder Sent' },
  { id: 'b-4', billNo: 'BAT/26-27/0912', party: 'Godavari Agri Corp', kind: 'Receivable', billDate: '20-Aug-2026', dueDate: '19-Sep-2026', amount: 280000, pending: 215000, overdueDays: 96, bucket: '90+ Days', followUpStatus: 'Escalated' },
  { id: 'b-5', billNo: 'SF/26-27/0881', party: 'Sahyadri Fertilizers Ltd.', kind: 'Payable', billDate: '15-Nov-2026', dueDate: '15-Dec-2026', amount: 619500, pending: 619500, overdueDays: 9, bucket: '31-60 Days', followUpStatus: 'Promised' },
  { id: 'b-6', billNo: 'NB/26-27/0419', party: 'Navbharat Bio-Chem', kind: 'Payable', billDate: '18-Dec-2026', dueDate: '17-Jan-2027', amount: 346920, pending: 346920, overdueDays: 0, bucket: '0-30 Days', followUpStatus: 'Not Started' },
]

export const BANK_TXNS: BankTxn[] = [
  { id: 'bk-1', date: '24-Dec-2026', particulars: 'Kisan Feeds & Co. (NEFT)', voucherType: 'Receipt', instrumentNo: 'HDFCN26358011', bankName: 'HDFC Bank - 0042', debit: 315000, credit: 0, bankDate: '24-Dec-2026', status: 'Reconciled' },
  { id: 'bk-2', date: '23-Dec-2026', particulars: 'Deccan Seeds Pvt. Ltd. (RTGS)', voucherType: 'Payment', instrumentNo: 'HDFCR26357904', bankName: 'HDFC Bank - 0042', debit: 0, credit: 248000, bankDate: '23-Dec-2026', status: 'Reconciled' },
  { id: 'bk-3', date: '22-Dec-2026', particulars: 'Sahyadri Fertilizers Ltd.', voucherType: 'Payment', instrumentNo: 'CHQ-441082', bankName: 'HDFC Bank - 0042', debit: 0, credit: 185000, bankDate: null, status: 'Cheque Printed' },
  { id: 'bk-4', date: '21-Dec-2026', particulars: 'Mahalaxmi Agro Mart', voucherType: 'Receipt', instrumentNo: 'CHQ-009814', bankName: 'ICICI Bank - 8910', debit: 142000, credit: 0, bankDate: null, status: 'Deposit Pending' },
  { id: 'bk-5', date: '20-Dec-2026', particulars: 'MSEDCL Power Utility', voucherType: 'Payment', instrumentNo: 'AUTO-ECS-19', bankName: 'HDFC Bank - 0042', debit: 0, credit: 62400, bankDate: null, status: 'Unreconciled' },
  { id: 'bk-6', date: '19-Dec-2026', particulars: 'GreenValley Organics (UPI)', voucherType: 'Receipt', instrumentNo: 'UPI635398120', bankName: 'ICICI Bank - 8910', debit: 274400, credit: 0, bankDate: '19-Dec-2026', status: 'Reconciled' },
]

export const AUDIT_LOGS: AuditLogEntry[] = [
  { id: 'a-1', timestamp: '24-Dec-2026 17:42:18', user: 'CA Meera Nair', role: 'Accountant', action: 'Altered', module: 'Vouchers', target: 'JRN/26-27/0294', version: 'v3', detail: 'Updated depreciation ledger amount from ₹1,08,000 to ₹1,12,500', ip: '10.14.22.108' },
  { id: 'a-2', timestamp: '24-Dec-2026 16:18:05', user: 'Vikram Deshmukh', role: 'Sales', action: 'Created', module: 'Sales', target: 'BAT/26-27/1048', version: 'v1', detail: 'Generated GST Tax Invoice + E-Invoice IRN for Mahalaxmi Agro Mart', ip: '10.14.22.144' },
  { id: 'a-3', timestamp: '24-Dec-2026 14:09:41', user: 'Ananya Iyer', role: 'GST & Tax', action: 'Exported', module: 'GST & Tax', target: 'GSTR-1 (Dec-2026)', version: 'v1', detail: 'Exported JSON return payload (148 B2B invoices) for portal upload', ip: '10.14.22.119' },
  { id: 'a-4', timestamp: '24-Dec-2026 11:30:02', user: 'Rajesh Kulkarni', role: 'Owner', action: 'Approved', module: 'Purchase', target: 'PO/26-27/0422', version: 'v2', detail: 'Approved purchase order worth ₹3,99,000 for Deccan Seeds Pvt. Ltd.', ip: '10.14.22.001' },
  { id: 'a-5', timestamp: '23-Dec-2026 22:00:00', user: 'System Scheduler', role: 'System', action: 'Backup', module: 'Security', target: 'BAT_FY2627_20261223.zip', version: 'v1', detail: 'Encrypted auto-backup synced to TallyDrive Cloud Vault (142 MB)', ip: '127.0.0.1' },
  { id: 'a-6', timestamp: '23-Dec-2026 18:11:27', user: 'Rajesh Kulkarni', role: 'Owner', action: 'Deleted', module: 'Vouchers', target: 'MEM/26-27/0014', version: 'v2', detail: 'Removed duplicate draft memorandum entry after review', ip: '10.14.22.001' },
]

export const GST_RETURNS = [
  { returnName: 'GSTR-1 (Outward Supplies)', period: 'Dec 2026', dueDate: '11-Jan-2027', invoices: 148, taxableValue: 5840000, taxAmount: 876000, status: 'Pending' as const },
  { returnName: 'GSTR-2B (Auto-Drafted ITC)', period: 'Nov 2026', dueDate: '14-Dec-2026', invoices: 94, taxableValue: 3260000, taxAmount: 546000, status: 'Matched' as const },
  { returnName: 'GSTR-3B (Monthly Summary)', period: 'Nov 2026', dueDate: '20-Dec-2026', invoices: 242, taxableValue: 5190000, taxAmount: 232000, status: 'Paid' as const },
  { returnName: 'TDS Form 26Q (Q3)', period: 'Oct–Dec 2026', dueDate: '31-Jan-2027', invoices: 19, taxableValue: 1840000, taxAmount: 92400, status: 'Pending' as const },
  { returnName: 'TCS Return 27EQ (Q3)', period: 'Oct–Dec 2026', dueDate: '15-Jan-2027', invoices: 8, taxableValue: 640000, taxAmount: 6400, status: 'Approved' as const },
]

export const RATIO_METRICS = [
  { label: 'Current Ratio', value: '2.48 : 1', benchmark: 'Ideal > 2.0', status: 'Healthy' },
  { label: 'Quick Ratio', value: '1.31 : 1', benchmark: 'Ideal > 1.0', status: 'Healthy' },
  { label: 'Debt to Equity', value: '0.36 : 1', benchmark: 'Low Leverage', status: 'Healthy' },
  { label: 'Gross Profit %', value: '26.8%', benchmark: 'Prev: 24.9%', status: 'Improving' },
  { label: 'Net Profit %', value: '17.3%', benchmark: 'Prev: 15.8%', status: 'Improving' },
  { label: 'Inventory Turnover', value: '4.1x', benchmark: '89 days avg', status: 'Watch' },
  { label: 'Return on Equity', value: '22.4%', benchmark: 'Strong', status: 'Healthy' },
  { label: 'Receivable Days', value: '38 Days', benchmark: 'Target ≤ 35', status: 'Watch' },
]

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 1, base: true },
  { code: 'USD', symbol: '$', name: 'US Dollar', rate: 84.35, base: false },
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 91.20, base: false },
  { code: 'GBP', symbol: '£', name: 'British Pound', rate: 106.85, base: false },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 22.96, base: false },
]
