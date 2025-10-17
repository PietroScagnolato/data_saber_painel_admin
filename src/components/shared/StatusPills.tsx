import { Badge } from "@/components/ui/badge";

interface StatusPillProps {
  isActive: boolean;
}

export function StatusPill({ isActive }: StatusPillProps) {
  return (
    <Badge variant={isActive ? "success" : "destructive"}>
      {isActive ? "Ativo" : "Inativo"}
    </Badge>
  );
}

interface PaymentPillProps {
  status: "paid" | "pending" | "failed";
}

export function PaymentPill({ status }: PaymentPillProps) {
  const variants = {
    paid: { variant: "success" as const, label: "Pago" },
    pending: { variant: "warning" as const, label: "Pendente" },
    failed: { variant: "destructive" as const, label: "Falhou" },
  };

  const config = variants[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}

interface SubscriptionPillProps {
  status: "active" | "trialing" | "past_due" | "canceled";
}

export function SubscriptionPill({ status }: SubscriptionPillProps) {
  const variants = {
    active: { variant: "success" as const, label: "Ativa" },
    trialing: { variant: "secondary" as const, label: "Trial" },
    past_due: { variant: "warning" as const, label: "Vencida" },
    canceled: { variant: "destructive" as const, label: "Cancelada" },
  };

  const config = variants[status];

  return <Badge variant={config.variant}>{config.label}</Badge>;
}
