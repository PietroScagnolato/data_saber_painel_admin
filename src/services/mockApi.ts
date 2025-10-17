import type {
  Plan,
  Company,
  CompanyLimits,
  Subscription,
  Member,
  AuditLog,
  UsageSummary,
  PaymentItem,
  Device,
} from "@/types/domain";

// Utilitário para simular delay
const delay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ==================== SEED DATA ====================

export const PLANS: Plan[] = [
  {
    id: "plan-1",
    code: "STARTER",
    name: "Starter",
    priceCents: 9900,
    currency: "BRL",
    maxUsers: 5,
    maxDevices: 10,
  },
  {
    id: "plan-2",
    code: "BUSINESS",
    name: "Business",
    priceCents: 29900,
    currency: "BRL",
    maxUsers: 20,
    maxDevices: 50,
  },
  {
    id: "plan-3",
    code: "ENTERPRISE",
    name: "Enterprise",
    priceCents: 99900,
    currency: "BRL",
    maxUsers: null,
    maxDevices: null,
  },
];

export const COMPANIES: Company[] = [
  {
    id: "comp-1",
    name: "Tech Solutions Ltda",
    slug: "tech_solutions",
    planId: "plan-2",
    isActive: true,
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "comp-2",
    name: "Inovação Digital",
    slug: "inovacao_digital",
    planId: "plan-3",
    isActive: true,
    createdAt: "2024-02-20T14:30:00Z",
  },
  {
    id: "comp-3",
    name: "StartupXYZ",
    slug: "startupxyz",
    planId: "plan-1",
    isActive: true,
    createdAt: "2024-05-10T09:15:00Z",
  },
  {
    id: "comp-4",
    name: "Consultoria ABC",
    slug: "consultoria_abc",
    planId: "plan-1",
    isActive: false,
    createdAt: "2023-11-05T16:45:00Z",
  },
  {
    id: "comp-5",
    name: "Mega Corp",
    slug: "mega_corp",
    planId: "plan-3",
    isActive: true,
    createdAt: "2023-08-22T11:20:00Z",
  },
  {
    id: "comp-6",
    name: "Empresa Teste",
    slug: "empresa_teste",
    planId: "plan-1",
    isActive: false,
    createdAt: "2024-03-12T13:00:00Z",
  },
];

export const SUBSCRIPTIONS: Subscription[] = [
  {
    id: "sub-1",
    companyId: "comp-1",
    provider: "asaas",
    status: "active",
    currentPeriodEnd: "2025-11-15T23:59:59Z",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "sub-2",
    companyId: "comp-2",
    provider: "stripe",
    status: "active",
    currentPeriodEnd: "2025-11-20T23:59:59Z",
    createdAt: "2024-02-20T14:30:00Z",
  },
  {
    id: "sub-3",
    companyId: "comp-3",
    provider: "asaas",
    status: "past_due",
    currentPeriodEnd: "2025-10-10T23:59:59Z",
    createdAt: "2024-05-10T09:15:00Z",
  },
  {
    id: "sub-4",
    companyId: "comp-4",
    provider: "manual",
    status: "canceled",
    currentPeriodEnd: null,
    createdAt: "2023-11-05T16:45:00Z",
  },
  {
    id: "sub-5",
    companyId: "comp-5",
    provider: "stripe",
    status: "active",
    currentPeriodEnd: "2025-12-22T23:59:59Z",
    createdAt: "2023-08-22T11:20:00Z",
  },
  {
    id: "sub-6",
    companyId: "comp-6",
    provider: "asaas",
    status: "canceled",
    currentPeriodEnd: null,
    createdAt: "2024-03-12T13:00:00Z",
  },
];

export const COMPANY_LIMITS: CompanyLimits[] = [
  {
    companyId: "comp-1",
    maxUsers: 20,
    maxDevices: 50,
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    companyId: "comp-2",
    maxUsers: null,
    maxDevices: null,
    updatedAt: "2024-02-20T14:30:00Z",
  },
  {
    companyId: "comp-3",
    maxUsers: 5,
    maxDevices: 10,
    updatedAt: "2024-05-10T09:15:00Z",
  },
  {
    companyId: "comp-4",
    maxUsers: 5,
    maxDevices: 10,
    updatedAt: "2023-11-05T16:45:00Z",
  },
  {
    companyId: "comp-5",
    maxUsers: null,
    maxDevices: null,
    updatedAt: "2023-08-22T11:20:00Z",
  },
  {
    companyId: "comp-6",
    maxUsers: 5,
    maxDevices: 10,
    updatedAt: "2024-03-12T13:00:00Z",
  },
];

export const MEMBERS: Member[] = [
  {
    companyId: "comp-1",
    userId: "user-1",
    role: "admin",
    createdAt: "2024-01-15T10:00:00Z",
    user: {
      id: "user-1",
      email: "admin@techsolutions.com",
      name: "João Silva",
      avatarUrl: null,
    },
  },
  {
    companyId: "comp-1",
    userId: "user-2",
    role: "manager",
    createdAt: "2024-02-01T10:00:00Z",
    user: {
      id: "user-2",
      email: "maria@techsolutions.com",
      name: "Maria Santos",
      avatarUrl: null,
    },
  },
  {
    companyId: "comp-2",
    userId: "user-3",
    role: "admin",
    createdAt: "2024-02-20T14:30:00Z",
    user: {
      id: "user-3",
      email: "carlos@inovacao.com",
      name: "Carlos Oliveira",
      avatarUrl: null,
    },
  },
  {
    companyId: "comp-3",
    userId: "user-4",
    role: "admin",
    createdAt: "2024-05-10T09:15:00Z",
    user: {
      id: "user-4",
      email: "ana@startupxyz.com",
      name: "Ana Costa",
      avatarUrl: null,
    },
  },
  {
    companyId: "comp-5",
    userId: "user-5",
    role: "admin",
    createdAt: "2023-08-22T11:20:00Z",
    user: {
      id: "user-5",
      email: "pedro@megacorp.com",
      name: "Pedro Almeida",
      avatarUrl: null,
    },
  },
];

export const DEVICES: Device[] = [
  {
    id: "dev-1",
    companyId: "comp-1",
    name: "Servidor Principal",
    status: "active",
    lastSeen: "2025-10-16T18:30:00Z",
    createdAt: "2024-01-20T10:00:00Z",
  },
  {
    id: "dev-2",
    companyId: "comp-1",
    name: "Gateway IoT 01",
    status: "active",
    lastSeen: "2025-10-16T19:00:00Z",
    createdAt: "2024-02-10T14:00:00Z",
  },
  {
    id: "dev-3",
    companyId: "comp-2",
    name: "Sensor Temperatura",
    status: "active",
    lastSeen: "2025-10-16T19:15:00Z",
    createdAt: "2024-03-01T09:00:00Z",
  },
  {
    id: "dev-4",
    companyId: "comp-3",
    name: "Dispositivo Teste",
    status: "inactive",
    lastSeen: "2025-09-20T10:00:00Z",
    createdAt: "2024-05-15T11:00:00Z",
  },
];

export const AUDIT_LOGS: AuditLog[] = [
  {
    id: 1,
    companyId: "comp-1",
    schemaName: "tenant_tech_solutions",
    tableName: "users",
    op: "INSERT",
    rowPk: "user-2",
    actorUserId: "user-1",
    at: "2025-10-16T15:30:00Z",
    details: { email: "maria@techsolutions.com", role: "manager" },
  },
  {
    id: 2,
    companyId: "comp-3",
    schemaName: "tenant_startupxyz",
    tableName: "devices",
    op: "UPDATE",
    rowPk: "dev-4",
    actorUserId: "user-4",
    at: "2025-10-16T14:20:00Z",
    details: { status: "inactive" },
  },
  {
    id: 3,
    companyId: null,
    schemaName: "public",
    tableName: "subscriptions",
    op: "PAYMENT",
    rowPk: "sub-1",
    actorUserId: "system",
    at: "2025-10-16T10:00:00Z",
    details: { amountCents: 29900, status: "paid" },
  },
  {
    id: 4,
    companyId: "comp-2",
    schemaName: "tenant_inovacao_digital",
    tableName: "auth",
    op: "LOGIN",
    rowPk: "user-3",
    actorUserId: "user-3",
    at: "2025-10-16T08:45:00Z",
    details: { ip: "192.168.1.100" },
  },
  {
    id: 5,
    companyId: "comp-1",
    schemaName: "tenant_tech_solutions",
    tableName: "settings",
    op: "CONFIG",
    rowPk: "settings-1",
    actorUserId: "user-1",
    at: "2025-10-15T16:30:00Z",
    details: { notificationsEnabled: true },
  },
];

export const PAYMENTS: PaymentItem[] = [
  {
    id: "pay-1",
    companyId: "comp-1",
    amountCents: 29900,
    status: "paid",
    dueDate: "2025-10-15T23:59:59Z",
    createdAt: "2025-09-15T10:00:00Z",
  },
  {
    id: "pay-2",
    companyId: "comp-2",
    amountCents: 99900,
    status: "paid",
    dueDate: "2025-10-20T23:59:59Z",
    createdAt: "2025-09-20T10:00:00Z",
  },
  {
    id: "pay-3",
    companyId: "comp-3",
    amountCents: 9900,
    status: "pending",
    dueDate: "2025-10-10T23:59:59Z",
    createdAt: "2025-09-10T10:00:00Z",
  },
  {
    id: "pay-4",
    companyId: "comp-5",
    amountCents: 99900,
    status: "paid",
    dueDate: "2025-09-22T23:59:59Z",
    createdAt: "2025-08-22T10:00:00Z",
  },
  {
    id: "pay-5",
    companyId: "comp-3",
    amountCents: 9900,
    status: "failed",
    dueDate: "2025-09-10T23:59:59Z",
    createdAt: "2025-08-10T10:00:00Z",
  },
];

// ==================== API FUNCTIONS ====================

export async function listPlans(): Promise<Plan[]> {
  await delay();
  return [...PLANS];
}

interface ListCompaniesParams {
  search?: string;
  status?: "active" | "inactive" | "all";
  planId?: string;
  page?: number;
  limit?: number;
}

export async function listCompanies(
  params: ListCompaniesParams = {}
): Promise<{ data: Company[]; total: number }> {
  await delay();

  let filtered = [...COMPANIES];

  if (params.search) {
    const search = params.search.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.slug.toLowerCase().includes(search)
    );
  }

  if (params.status && params.status !== "all") {
    const isActive = params.status === "active";
    filtered = filtered.filter((c) => c.isActive === isActive);
  }

  if (params.planId) {
    filtered = filtered.filter((c) => c.planId === params.planId);
  }

  const total = filtered.length;
  const page = params.page || 1;
  const limit = params.limit || 10;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return { data, total };
}

export async function getCompany(id: string): Promise<Company | null> {
  await delay();
  return COMPANIES.find((c) => c.id === id) || null;
}

export async function getCompanySummary(id: string): Promise<UsageSummary> {
  await delay();

  const usersCount = MEMBERS.filter((m) => m.companyId === id).length;
  const devicesCount = DEVICES.filter((d) => d.companyId === id).length;
  const logsLast24h = AUDIT_LOGS.filter(
    (log) => log.companyId === id
  ).length;
  const invoicesOpen = PAYMENTS.filter(
    (p) => p.companyId === id && p.status === "pending"
  ).length;

  return {
    companyId: id,
    usersCount,
    devicesCount,
    logsLast24h,
    invoicesOpen,
  };
}

export async function getCompanyLimits(
  id: string
): Promise<CompanyLimits | null> {
  await delay();
  return COMPANY_LIMITS.find((l) => l.companyId === id) || null;
}

export async function updateCompany(
  id: string,
  patch: Partial<Company>
): Promise<Company> {
  await delay();

  const index = COMPANIES.findIndex((c) => c.id === id);
  if (index === -1) throw new Error("Company not found");

  COMPANIES[index] = { ...COMPANIES[index], ...patch };
  return COMPANIES[index];
}

export async function toggleCompanyActive(
  id: string,
  isActive: boolean
): Promise<Company> {
  await delay();

  const company = await updateCompany(id, { isActive });

  // Se bloquear, cancelar assinatura
  if (!isActive) {
    const subIndex = SUBSCRIPTIONS.findIndex((s) => s.companyId === id);
    if (subIndex !== -1) {
      SUBSCRIPTIONS[subIndex].status = "canceled";
    }
  }

  return company;
}

export async function createCompany(
  data: Omit<Company, "id" | "createdAt">
): Promise<Company> {
  await delay(500);

  const newCompany: Company = {
    ...data,
    id: `comp-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  COMPANIES.push(newCompany);

  // Criar limites padrão
  if (data.planId) {
    const plan = PLANS.find((p) => p.id === data.planId);
    if (plan) {
      COMPANY_LIMITS.push({
        companyId: newCompany.id,
        maxUsers: plan.maxUsers,
        maxDevices: plan.maxDevices,
        updatedAt: new Date().toISOString(),
      });
    }
  }

  // Criar assinatura padrão
  SUBSCRIPTIONS.push({
    id: `sub-${Date.now()}`,
    companyId: newCompany.id,
    provider: "manual",
    status: "trialing",
    currentPeriodEnd: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    ).toISOString(),
    createdAt: new Date().toISOString(),
  });

  return newCompany;
}

export async function updatePlanAndLimits(
  companyId: string,
  planId: string,
  limits: Partial<CompanyLimits>
): Promise<{ company: Company; limits: CompanyLimits }> {
  await delay();

  const company = await updateCompany(companyId, { planId });

  const limitsIndex = COMPANY_LIMITS.findIndex(
    (l) => l.companyId === companyId
  );
  if (limitsIndex !== -1) {
    COMPANY_LIMITS[limitsIndex] = {
      ...COMPANY_LIMITS[limitsIndex],
      ...limits,
      updatedAt: new Date().toISOString(),
    };
  }

  return {
    company,
    limits: COMPANY_LIMITS[limitsIndex],
  };
}

// ==================== MEMBERS ====================

export async function listMembers(companyId: string): Promise<Member[]> {
  await delay();
  return MEMBERS.filter((m) => m.companyId === companyId);
}

export async function addMember(
  companyId: string,
  email: string,
  role: Member["role"]
): Promise<Member> {
  await delay(500);

  const newMember: Member = {
    companyId,
    userId: `user-${Date.now()}`,
    role,
    createdAt: new Date().toISOString(),
    user: {
      id: `user-${Date.now()}`,
      email,
      name: email.split("@")[0],
      avatarUrl: null,
    },
  };

  MEMBERS.push(newMember);
  return newMember;
}

export async function updateMemberRole(
  companyId: string,
  userId: string,
  role: Member["role"]
): Promise<Member> {
  await delay();

  const index = MEMBERS.findIndex(
    (m) => m.companyId === companyId && m.userId === userId
  );
  if (index === -1) throw new Error("Member not found");

  MEMBERS[index].role = role;
  return MEMBERS[index];
}

export async function removeMember(
  companyId: string,
  userId: string
): Promise<void> {
  await delay();

  const index = MEMBERS.findIndex(
    (m) => m.companyId === companyId && m.userId === userId
  );
  if (index !== -1) {
    MEMBERS.splice(index, 1);
  }
}

// ==================== DEVICES ====================

export async function listDevices(companyId: string): Promise<Device[]> {
  await delay();
  return DEVICES.filter((d) => d.companyId === companyId);
}

export async function addDevice(
  companyId: string,
  name: string
): Promise<Device> {
  await delay(500);

  const newDevice: Device = {
    id: `dev-${Date.now()}`,
    companyId,
    name,
    status: "active",
    lastSeen: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };

  DEVICES.push(newDevice);
  return newDevice;
}

// ==================== AUDIT LOGS ====================

interface ListAuditLogsParams {
  companyId?: string;
  op?: AuditLog["op"];
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export async function listAuditLogs(
  params: ListAuditLogsParams = {}
): Promise<{ data: AuditLog[]; total: number }> {
  await delay();

  let filtered = [...AUDIT_LOGS].sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
  );

  if (params.companyId) {
    filtered = filtered.filter((log) => log.companyId === params.companyId);
  }

  if (params.op) {
    filtered = filtered.filter((log) => log.op === params.op);
  }

  const total = filtered.length;
  const page = params.page || 1;
  const limit = params.limit || 20;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return { data, total };
}

// ==================== PAYMENTS ====================

export async function listPayments(companyId: string): Promise<PaymentItem[]> {
  await delay();
  return PAYMENTS.filter((p) => p.companyId === companyId).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function markPaymentPaid(paymentId: string): Promise<PaymentItem> {
  await delay(500);

  const index = PAYMENTS.findIndex((p) => p.id === paymentId);
  if (index === -1) throw new Error("Payment not found");

  PAYMENTS[index].status = "paid";
  return PAYMENTS[index];
}

// ==================== SUBSCRIPTIONS ====================

export async function getSubscription(
  companyId: string
): Promise<Subscription | null> {
  await delay();
  return SUBSCRIPTIONS.find((s) => s.companyId === companyId) || null;
}

export async function updateSubscriptionStatus(
  companyId: string,
  status: Subscription["status"]
): Promise<Subscription> {
  await delay();

  const index = SUBSCRIPTIONS.findIndex((s) => s.companyId === companyId);
  if (index === -1) throw new Error("Subscription not found");

  SUBSCRIPTIONS[index].status = status;
  return SUBSCRIPTIONS[index];
}

// ==================== GLOBAL STATS ====================

export async function getGlobalStats() {
  await delay();

  const activeCompanies = COMPANIES.filter((c) => c.isActive).length;
  const totalUsers = MEMBERS.length;
  const totalDevices = DEVICES.length;
  const pendingPayments = PAYMENTS.filter((p) => p.status === "pending").length;

  return {
    activeCompanies,
    totalUsers,
    totalDevices,
    pendingPayments,
  };
}

// Mock: empresas ativas por mês (últimos 12 meses)
export async function getCompaniesGrowth() {
  await delay();

  const months = [
    "Nov/24",
    "Dez/24",
    "Jan/25",
    "Fev/25",
    "Mar/25",
    "Abr/25",
    "Mai/25",
    "Jun/25",
    "Jul/25",
    "Ago/25",
    "Set/25",
    "Out/25",
  ];
  const values = [2, 3, 3, 4, 5, 5, 4, 4, 4, 4, 4, 4];

  return months.map((month, i) => ({ month, active: values[i] }));
}

// Mock: uso diário (30 dias) de usuários e dispositivos para uma empresa
export async function getCompanyUsageHistory(companyId: string) {
  await delay();

  const days: string[] = [];
  const users: number[] = [];
  const devices: number[] = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }));

    // Simular variação de uso
    const baseUsers = MEMBERS.filter((m) => m.companyId === companyId).length;
    const baseDevices = DEVICES.filter((d) => d.companyId === companyId).length;

    users.push(Math.max(1, baseUsers + Math.floor(Math.random() * 3) - 1));
    devices.push(Math.max(1, baseDevices + Math.floor(Math.random() * 5) - 2));
  }

  return days.map((day, i) => ({
    day,
    users: users[i],
    devices: devices[i],
  }));
}

// ==================== USERS GLOBAL ====================

export async function listAllUsers(): Promise<Member[]> {
  await delay();
  return [...MEMBERS];
}
