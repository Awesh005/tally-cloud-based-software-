import { useEffect, useState } from 'react'
import { Lock, ArrowLeft } from 'lucide-react'
import { LoginScreen } from './components/auth/LoginScreen'
import { AppShell } from './components/layout/AppShell'
import { CommandPalette } from './components/layout/CommandPalette'
import { RoleDashboard } from './components/dashboards/RoleDashboards'
import { WorkflowView } from './components/modules/WorkflowView'
import {
  AccountingMastersModule,
  AccountingVouchersModule,
  CompanyManagementModule,
} from './components/modules/CoreAccountingModules'
import {
  InventoryManagementModule,
  PurchaseManagementModule,
  SalesManagementModule,
} from './components/modules/TradeModules'
import {
  BankingManagementModule,
  GstTaxationModule,
  PayrollManagementModule,
} from './components/modules/ComplianceFinanceModules'
import {
  CostBudgetModule,
  FinancialAccountingModule,
  MisReportsModule,
  OutstandingManagementModule,
} from './components/modules/ReportsSecurityModules'
import {
  AdvancedFeaturesModule,
  DataSecurityModule,
  ExportCommModule,
} from './components/modules/AdminAdvancedModules'
import { InvoicePreviewModal } from './components/ui/InvoicePreviewModal'
import { ActionButton, Card, ToastBanner } from './components/ui/Primitives'
import { COMPANIES } from './data/mockData'
import { ROLES, canAccessModule, getModuleMeta, isReadOnly } from './data/rbac'
import type { ModalPreviewState, ModuleId, RoleId } from './types/tally'

export function App() {
  const [roleId, setRoleId] = useState<RoleId | null>(null)
  const [companyId, setCompanyId] = useState<string>(COMPANIES[0].id)
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard')
  const [commandOpen, setCommandOpen] = useState(false)
  const [modal, setModal] = useState<ModalPreviewState>({ type: null })
  const [toast, setToast] = useState<string | null>(null)

  const notify = (msg: string) => {
    setToast(msg)
  }

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key.toLowerCase() === 'g') || (e.ctrlKey && e.key.toLowerCase() === 'k')) {
        if (roleId) {
          e.preventDefault()
          setCommandOpen((v) => !v)
        }
      } else if (e.key === 'Escape') {
        setCommandOpen(false)
        setModal({ type: null })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [roleId])

  if (!roleId) {
    return (
      <LoginScreen
        onLogin={(selectedRole) => {
          setRoleId(selectedRole)
          setActiveModule(ROLES[selectedRole].defaultModule)
          notify(`Signed in as ${ROLES[selectedRole].name}`)
        }}
      />
    )
  }

  const role = ROLES[roleId]
  const activeCompany = COMPANIES.find((c) => c.id === companyId) || COMPANIES[0]
  const allowed = canAccessModule(role, activeModule)
  const readOnly = isReadOnly(role, activeModule)

  const handleSwitchRole = (nextRole: RoleId) => {
    setRoleId(nextRole)
    const targetRole = ROLES[nextRole]
    setActiveModule(
      canAccessModule(targetRole, activeModule) ? activeModule : targetRole.defaultModule
    )
    notify(`Switched workspace to ${targetRole.name} Dashboard`)
  }

  const renderModule = () => {
    if (!allowed) {
      const meta = getModuleMeta(activeModule)
      return (
        <Card className="mx-auto max-w-lg py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">Access Restricted by Role</h2>
          <p className="mt-1 text-xs text-slate-500">
            Your current role (<strong>{role.name}</strong>) does not have permission to open{' '}
            <strong>{meta.label}</strong>.
          </p>
          <div className="mt-5">
            <ActionButton icon={ArrowLeft} onClick={() => setActiveModule('dashboard')}>
              Return to {role.shortName} Dashboard
            </ActionButton>
          </div>
        </Card>
      )
    }

    switch (activeModule) {
      case 'dashboard':
        return (
          <RoleDashboard
            role={role}
            company={activeCompany}
            onNavigate={setActiveModule}
            onOpenModal={setModal}
          />
        )
      case 'workflow':
        return <WorkflowView role={role} onNavigate={setActiveModule} />
      case 'company':
        return (
          <CompanyManagementModule
            companies={COMPANIES}
            activeCompany={activeCompany}
            readOnly={readOnly}
            onSelectCompany={setCompanyId}
            onNotify={notify}
          />
        )
      case 'masters':
        return <AccountingMastersModule readOnly={readOnly} onNotify={notify} />
      case 'vouchers':
        return <AccountingVouchersModule readOnly={readOnly} onNotify={notify} />
      case 'inventory':
        return <InventoryManagementModule readOnly={readOnly} onNotify={notify} />
      case 'sales':
        return (
          <SalesManagementModule
            readOnly={readOnly}
            onOpenModal={setModal}
            onNotify={notify}
          />
        )
      case 'purchase':
        return <PurchaseManagementModule readOnly={readOnly} onNotify={notify} />
      case 'gst':
        return <GstTaxationModule company={activeCompany} readOnly={readOnly} onNotify={notify} />
      case 'banking':
        return (
          <BankingManagementModule
            readOnly={readOnly}
            onOpenModal={setModal}
            onNotify={notify}
          />
        )
      case 'payroll':
        return <PayrollManagementModule readOnly={readOnly} onNotify={notify} />
      case 'financials':
        return <FinancialAccountingModule readOnly={readOnly} onNotify={notify} />
      case 'outstanding':
        return <OutstandingManagementModule readOnly={readOnly} onOpenModal={setModal} />
      case 'cost_budget':
        return <CostBudgetModule readOnly={readOnly} />
      case 'mis_reports':
        return <MisReportsModule readOnly={readOnly} onNotify={notify} />
      case 'data_security':
        return <DataSecurityModule activeRole={role} readOnly={readOnly} onNotify={notify} />
      case 'export_comm':
        return <ExportCommModule onOpenModal={setModal} onNotify={notify} />
      case 'advanced':
        return <AdvancedFeaturesModule readOnly={readOnly} />
      default:
        return null
    }
  }

  return (
    <>
      <AppShell
        role={role}
        companies={COMPANIES}
        activeCompany={activeCompany}
        activeModule={activeModule}
        onSelectCompany={setCompanyId}
        onSelectModule={setActiveModule}
        onSwitchRole={handleSwitchRole}
        onLogout={() => {
          setRoleId(null)
          setActiveModule('dashboard')
        }}
        onOpenCommand={() => setCommandOpen(true)}
      >
        {renderModule()}
      </AppShell>

      <CommandPalette
        open={commandOpen}
        role={role}
        onClose={() => setCommandOpen(false)}
        onNavigate={setActiveModule}
      />

      <InvoicePreviewModal
        modal={modal}
        company={activeCompany}
        onClose={() => setModal({ type: null })}
        onNotify={notify}
      />

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </>
  )
}

export default App
