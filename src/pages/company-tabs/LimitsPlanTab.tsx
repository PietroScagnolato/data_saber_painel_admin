import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCompanyLimits, getCompanySummary, updatePlanAndLimits } from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import toast from "react-hot-toast";
import type { Plan } from "@/types/domain";

interface LimitsPlanTabProps {
  companyId: string;
  currentPlanId?: string | null;
  plans: Plan[];
}

export default function LimitsPlanTab({
  companyId,
  currentPlanId,
  plans,
}: LimitsPlanTabProps) {
  const queryClient = useQueryClient();
  const [selectedPlanId, setSelectedPlanId] = useState(currentPlanId || "");
  const [maxUsers, setMaxUsers] = useState<string>("");
  const [maxDevices, setMaxDevices] = useState<string>("");

  const { data: limits } = useQuery({
    queryKey: ["companyLimits", companyId],
    queryFn: () => getCompanyLimits(companyId),
  });

  // Update form when limits load
  if (limits && !maxUsers && !maxDevices) {
    setMaxUsers(limits.maxUsers?.toString() || "");
    setMaxDevices(limits.maxDevices?.toString() || "");
  }

  const { data: summary } = useQuery({
    queryKey: ["companySummary", companyId],
    queryFn: () => getCompanySummary(companyId),
  });

  const updateMutation = useMutation({
    mutationFn: () => {
      const limitsData: any = {};
      if (maxUsers) limitsData.maxUsers = parseInt(maxUsers) || null;
      if (maxDevices) limitsData.maxDevices = parseInt(maxDevices) || null;
      
      return updatePlanAndLimits(companyId, selectedPlanId, limitsData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companyLimits", companyId] });
      queryClient.invalidateQueries({ queryKey: ["company", companyId] });
      toast.success("Limites e plano atualizados!");
    },
  });

  const selectedPlan = plans.find((p) => p.id === selectedPlanId);
  const usersUsage = summary && limits
    ? limits.maxUsers
      ? (summary.usersCount / limits.maxUsers) * 100
      : 0
    : 0;
  const devicesUsage = summary && limits
    ? limits.maxDevices
      ? (summary.devicesCount / limits.maxDevices) * 100
      : 0
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Plano e Limites</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium">Plano</label>
            <Select
              value={selectedPlanId}
              onChange={(e) => {
                setSelectedPlanId(e.target.value);
                const plan = plans.find((p) => p.id === e.target.value);
                if (plan) {
                  setMaxUsers(plan.maxUsers?.toString() || "");
                  setMaxDevices(plan.maxDevices?.toString() || "");
                }
              }}
            >
              <option value="">Selecionar plano...</option>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name} - {formatCurrency(plan.priceCents)}
                </option>
              ))}
            </Select>
            {selectedPlan && (
              <p className="text-xs text-muted-foreground mt-1">
                {selectedPlan.maxUsers
                  ? `Até ${selectedPlan.maxUsers} usuários`
                  : "Usuários ilimitados"}
                {" • "}
                {selectedPlan.maxDevices
                  ? `${selectedPlan.maxDevices} dispositivos`
                  : "Dispositivos ilimitados"}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Máximo de Usuários</label>
          <Input
            type="number"
            value={maxUsers}
            onChange={(e) => setMaxUsers(e.target.value)}
            placeholder="Ilimitado"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Máximo de Dispositivos</label>
          <Input
            type="number"
            value={maxDevices}
            onChange={(e) => setMaxDevices(e.target.value)}
            placeholder="Ilimitado"
          />
        </div>
      </div>

      <Button onClick={() => updateMutation.mutate()} disabled={updateMutation.isPending}>
        Salvar Alterações
      </Button>

      {/* Progress visual */}
      {summary && limits && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Uso Atual</h3>
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Usuários</span>
                  <span className="text-sm text-muted-foreground">
                    {summary.usersCount} / {limits.maxUsers || "∞"}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${Math.min(usersUsage, 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Dispositivos</span>
                  <span className="text-sm text-muted-foreground">
                    {summary.devicesCount} / {limits.maxDevices || "∞"}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${Math.min(devicesUsage, 100)}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
