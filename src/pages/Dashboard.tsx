import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getGlobalStats,
  getCompaniesGrowth,
  listAuditLogs,
  listCompanies,
} from "@/services/mockApi";
import MetricCard from "@/components/shared/MetricCard";
import CompaniesGrowthChart from "@/components/charts/CompaniesGrowthChart";
import { PlanDistributionChart } from "@/components/charts/PlanDistributionChart";
import { CompanyStatusChart } from "@/components/charts/CompanyStatusChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { formatDateTime } from "@/lib/format";
import { Building2, Users, HardDrive, CreditCard } from "lucide-react";

type Period = '7d' | '30d' | '90d' | '1y';

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>('30d');

  const { data: stats } = useQuery({
    queryKey: ["globalStats"],
    queryFn: getGlobalStats,
  });

  const { data: growth } = useQuery({
    queryKey: ["companiesGrowth", period],
    queryFn: getCompaniesGrowth,
  });

  const { data: logsData } = useQuery({
    queryKey: ["recentLogs"],
    queryFn: () => listAuditLogs({ limit: 10 }),
  });

  const { data: companiesData } = useQuery({
    queryKey: ["companies"],
    queryFn: () => listCompanies({ limit: 100 }),
  });

  const opColors: Record<string, string> = {
    INSERT: "bg-green-500",
    UPDATE: "bg-blue-500",
    DELETE: "bg-red-500",
    LOGIN: "bg-purple-500",
    PAYMENT: "bg-yellow-500",
    CONFIG: "bg-gray-500",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral do seu painel administrativo
        </p>
      </div>

      {/* Métricas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Empresas Ativas"
          value={stats?.activeCompanies || 0}
          icon={<Building2 className="h-4 w-4" />}
          trend="+2 este mês"
        />
        <MetricCard
          title="Usuários Totais"
          value={stats?.totalUsers || 0}
          icon={<Users className="h-4 w-4" />}
          trend="Em todas as empresas"
        />
        <MetricCard
          title="Dispositivos Totais"
          value={stats?.totalDevices || 0}
          icon={<HardDrive className="h-4 w-4" />}
          trend="Ativos no sistema"
        />
        <MetricCard
          title="Pagamentos Pendentes"
          value={stats?.pendingPayments || 0}
          icon={<CreditCard className="h-4 w-4" />}
          trend="Aguardando confirmação"
        />
      </div>

      {/* Gráfico de crescimento */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>Empresas Ativas por Mês</CardTitle>
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
            className="w-32"
          >
            <option value="7d">7 dias</option>
            <option value="30d">30 dias</option>
            <option value="90d">90 dias</option>
            <option value="1y">1 ano</option>
          </Select>
        </CardHeader>
        <CardContent>
          {growth && <CompaniesGrowthChart data={growth} />}
        </CardContent>
      </Card>

      {/* Novos gráficos */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Plano</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            {companiesData && (
              <PlanDistributionChart
                data={[
                  {
                    name: 'Starter',
                    value: companiesData.data.filter((c) => c.planId === 'starter').length,
                  },
                  {
                    name: 'Professional',
                    value: companiesData.data.filter((c) => c.planId === 'professional')
                      .length,
                  },
                  {
                    name: 'Enterprise',
                    value: companiesData.data.filter((c) => c.planId === 'enterprise')
                      .length,
                  },
                ]}
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status das Empresas</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            {companiesData && (
              <CompanyStatusChart
                data={[
                  {
                    name: 'Ativas',
                    value: companiesData.data.filter((c) => c.isActive).length,
                    color: '#10b981',
                  },
                  {
                    name: 'Inativas',
                    value: companiesData.data.filter((c) => !c.isActive).length,
                    color: '#ef4444',
                  },
                ]}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Últimos logs */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Últimas Atividades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {logsData?.data.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between border-b pb-3 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={`${opColors[log.op]} text-white border-0`}
                  >
                    {log.op}
                  </Badge>
                  <div>
                    <p className="text-sm font-medium">
                      {log.tableName || "Sistema"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {log.schemaName || "Global"}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(log.at)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {log.actorUserId || "Sistema"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
