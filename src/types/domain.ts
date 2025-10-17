export type PlanCode = "STARTER" | "BUSINESS" | "ENTERPRISE";

export interface Plan {
  id: string;
  code: PlanCode;
  name: string;
  priceCents: number;
  currency: "BRL";
  maxUsers?: number | null;
  maxDevices?: number | null;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  planId?: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface CompanyLimits {
  companyId: string;
  maxUsers?: number | null;
  maxDevices?: number | null;
  updatedAt: string;
}

export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled";

export interface Subscription {
  id: string;
  companyId: string;
  provider: "asaas" | "stripe" | "manual";
  status: SubscriptionStatus;
  currentPeriodEnd?: string | null;
  createdAt: string;
}

export interface Member {
  companyId: string;
  userId: string;
  role: "admin" | "manager" | "agent" | "viewer";
  createdAt: string;
  user: {
    id: string;
    email: string;
    name?: string | null;
    avatarUrl?: string | null;
  };
}

export interface AuditLog {
  id: number;
  companyId?: string | null;
  schemaName?: string | null;
  tableName?: string | null;
  op: "INSERT" | "UPDATE" | "DELETE" | "LOGIN" | "PAYMENT" | "CONFIG";
  rowPk?: string | null;
  actorUserId?: string | null;
  at: string;
  details?: Record<string, any>;
}

export interface UsageSummary {
  companyId: string;
  usersCount: number;
  devicesCount: number;
  logsLast24h: number;
  invoicesOpen: number;
}

export interface PaymentItem {
  id: string;
  companyId: string;
  amountCents: number;
  status: "paid" | "pending" | "failed";
  dueDate: string;
  createdAt: string;
}

export interface Device {
  id: string;
  companyId: string;
  name: string;
  status: "active" | "inactive" | "maintenance";
  lastSeen?: string | null;
  createdAt: string;
}
