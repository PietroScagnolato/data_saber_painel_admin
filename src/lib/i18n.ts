import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      // Header
      'search.placeholder': 'Buscar...',
      'logout': 'Sair',
      
      // Sidebar
      'nav.dashboard': 'Dashboard',
      'nav.companies': 'Empresas',
      'nav.users': 'Usuários',
      'nav.audit': 'Auditoria',
      'nav.settings': 'Configurações',
      
      // Dashboard
      'dashboard.title': 'Dashboard',
      'dashboard.totalCompanies': 'Total de Empresas',
      'dashboard.activeCompanies': 'Empresas Ativas',
      'dashboard.totalUsers': 'Total de Usuários',
      'dashboard.totalRevenue': 'Receita Total',
      'dashboard.companiesGrowth': 'Crescimento de Empresas',
      'dashboard.recentActivity': 'Atividade Recente',
      
      // Companies
      'companies.title': 'Empresas',
      'companies.add': 'Adicionar Empresa',
      'companies.search': 'Buscar por nome ou CNPJ...',
      'companies.status': 'Status',
      'companies.plan': 'Plano',
      'companies.allStatus': 'Todos os Status',
      'companies.allPlans': 'Todos os Planos',
      'companies.export': 'Exportar CSV',
      'companies.empty.title': 'Nenhuma empresa encontrada',
      'companies.empty.description': 'Comece adicionando sua primeira empresa ao sistema.',
      
      // Status
      'status.active': 'Ativa',
      'status.inactive': 'Inativa',
      'status.trial': 'Trial',
      'status.suspended': 'Suspensa',
      
      // Plans
      'plan.starter': 'Starter',
      'plan.professional': 'Professional',
      'plan.enterprise': 'Enterprise',
      
      // Actions
      'action.edit': 'Editar',
      'action.delete': 'Excluir',
      'action.view': 'Ver Detalhes',
      'action.cancel': 'Cancelar',
      'action.save': 'Salvar',
      'action.confirm': 'Confirmar',
      
      // Common
      'common.loading': 'Carregando...',
      'common.error': 'Erro',
      'common.success': 'Sucesso',
      'common.name': 'Nome',
      'common.email': 'E-mail',
      'common.phone': 'Telefone',
      'common.date': 'Data',
      'common.actions': 'Ações',
    },
  },
  en: {
    translation: {
      // Header
      'search.placeholder': 'Search...',
      'logout': 'Logout',
      
      // Sidebar
      'nav.dashboard': 'Dashboard',
      'nav.companies': 'Companies',
      'nav.users': 'Users',
      'nav.audit': 'Audit',
      'nav.settings': 'Settings',
      
      // Dashboard
      'dashboard.title': 'Dashboard',
      'dashboard.totalCompanies': 'Total Companies',
      'dashboard.activeCompanies': 'Active Companies',
      'dashboard.totalUsers': 'Total Users',
      'dashboard.totalRevenue': 'Total Revenue',
      'dashboard.companiesGrowth': 'Companies Growth',
      'dashboard.recentActivity': 'Recent Activity',
      
      // Companies
      'companies.title': 'Companies',
      'companies.add': 'Add Company',
      'companies.search': 'Search by name or CNPJ...',
      'companies.status': 'Status',
      'companies.plan': 'Plan',
      'companies.allStatus': 'All Status',
      'companies.allPlans': 'All Plans',
      'companies.export': 'Export CSV',
      'companies.empty.title': 'No companies found',
      'companies.empty.description': 'Start by adding your first company to the system.',
      
      // Status
      'status.active': 'Active',
      'status.inactive': 'Inactive',
      'status.trial': 'Trial',
      'status.suspended': 'Suspended',
      
      // Plans
      'plan.starter': 'Starter',
      'plan.professional': 'Professional',
      'plan.enterprise': 'Enterprise',
      
      // Actions
      'action.edit': 'Edit',
      'action.delete': 'Delete',
      'action.view': 'View Details',
      'action.cancel': 'Cancel',
      'action.save': 'Save',
      'action.confirm': 'Confirm',
      
      // Common
      'common.loading': 'Loading...',
      'common.error': 'Error',
      'common.success': 'Success',
      'common.name': 'Name',
      'common.email': 'Email',
      'common.phone': 'Phone',
      'common.date': 'Date',
      'common.actions': 'Actions',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'pt',
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
