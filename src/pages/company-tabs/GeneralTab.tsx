import { useQuery } from "@tanstack/react-query";
import { getCompanyUsageHistory } from "@/services/mockApi";
import MetricCard from "@/components/shared/MetricCard";
import UsageChart from "@/components/charts/UsageChart";
import { Users, HardDrive, FileText, CreditCard } from "lucide-react";
import type { UsageSummary } from "@/types/domain";

interface GeneralTabProps {
  companyId: string;
  summary: UsageSummary;
  isBlocked: boolean;
}

export default function GeneralTab({
  companyId,
  summary,
}: GeneralTabProps) {
  const { data: usageHistory } = useQuery({
    queryKey: ["companyUsage", companyId],
    queryFn: () => getCompanyUsageHistory(companyId),
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Usuários"
          value={summary.usersCount}
          icon={<Users className="h-4 w-4" />}
        />
        <MetricCard
          title="Dispositivos"
          value={summary.devicesCount}
          icon={<HardDrive className="h-4 w-4" />}
        />
        <MetricCard
          title="Logs (24h)"
          value={summary.logsLast24h}
          icon={<FileText className="h-4 w-4" />}
        />
        <MetricCard
          title="Pagamentos Pendentes"
          value={summary.invoicesOpen}
          icon={<CreditCard className="h-4 w-4" />}
        />
      </div>

      {usageHistory && (
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Uso nos Últimos 30 Dias
          </h3>
          <UsageChart data={usageHistory} />
        </div>
      )}
    </div>
  );
}
