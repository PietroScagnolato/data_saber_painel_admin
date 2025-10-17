import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  getCompany,
  getCompanySummary,
  getSubscription,
  listPlans,
} from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { StatusPill, SubscriptionPill } from "@/components/shared/StatusPills";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import GeneralTab from "@/pages/company-tabs/GeneralTab";
import MembersTab from "@/pages/company-tabs/MembersTab";
import DevicesTab from "@/pages/company-tabs/DevicesTab";
import LimitsPlanTab from "@/pages/company-tabs/LimitsPlanTab";
import LogsTab from "@/pages/company-tabs/LogsTab";
import { useState } from "react";

export default function CompanyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("general");

  const { data: company } = useQuery({
    queryKey: ["company", id],
    queryFn: () => getCompany(id!),
  });

  const { data: summary } = useQuery({
    queryKey: ["companySummary", id],
    queryFn: () => getCompanySummary(id!),
  });

  const { data: subscription } = useQuery({
    queryKey: ["subscription", id],
    queryFn: () => getSubscription(id!),
  });

  const { data: plans } = useQuery({
    queryKey: ["plans"],
    queryFn: listPlans,
  });

  if (!company) {
    return <div className="p-6">Carregando...</div>;
  }

  const isPastDue =
    subscription?.status === "past_due" || subscription?.status === "canceled";

  const tabs = [
    { id: "general", label: "Geral" },
    { id: "members", label: "Usuários" },
    { id: "devices", label: "Dispositivos" },
    { id: "limits", label: "Limites e Plano" },
    { id: "logs", label: "Logs" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{company.name}</h1>
          <p className="text-muted-foreground">
            <code className="text-xs bg-muted px-2 py-1 rounded">
              {company.slug}
            </code>
          </p>
        </div>
        <StatusPill isActive={company.isActive} />
        {subscription && <SubscriptionPill status={subscription.status} />}
      </div>

      {/* Banner de cobrança */}
      {isPastDue && (
        <Alert variant="warning">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Pendência Financeira</AlertTitle>
          <AlertDescription>
            Esta empresa possui pagamentos pendentes ou a assinatura foi
            cancelada.{" "}
            <Link
              to={`/companies/${id}/billing`}
              className="underline font-medium"
            >
              Ver detalhes da cobrança
            </Link>
          </AlertDescription>
        </Alert>
      )}

      {/* Tabs */}
      <Card>
        <div className="border-b">
          <nav className="flex gap-4 p-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-6">
          {activeTab === "general" && (
            <GeneralTab
              companyId={id!}
              summary={summary!}
              isBlocked={isPastDue}
            />
          )}
          {activeTab === "members" && (
            <MembersTab companyId={id!} isBlocked={isPastDue} />
          )}
          {activeTab === "devices" && (
            <DevicesTab companyId={id!} isBlocked={isPastDue} />
          )}
          {activeTab === "limits" && (
            <LimitsPlanTab
              companyId={id!}
              currentPlanId={company.planId}
              plans={plans || []}
            />
          )}
          {activeTab === "logs" && <LogsTab companyId={id!} />}
        </div>
      </Card>
    </div>
  );
}
