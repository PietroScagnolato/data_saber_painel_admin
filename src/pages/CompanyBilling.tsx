import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCompany,
  getSubscription,
  listPayments,
  markPaymentPaid,
} from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SubscriptionPill, PaymentPill } from "@/components/shared/StatusPills";
import { formatCurrency, formatDate } from "@/lib/format";
import { ArrowLeft, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function CompanyBillingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: company } = useQuery({
    queryKey: ["company", id],
    queryFn: () => getCompany(id!),
  });

  const { data: subscription } = useQuery({
    queryKey: ["subscription", id],
    queryFn: () => getSubscription(id!),
  });

  const { data: payments } = useQuery({
    queryKey: ["payments", id],
    queryFn: () => listPayments(id!),
  });

  const markPaidMutation = useMutation({
    mutationFn: markPaymentPaid,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments", id] });
      toast.success("Pagamento marcado como pago!");
    },
  });

  if (!company) {
    return <div className="p-6">Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Cobrança - {company.name}</h1>
          <p className="text-muted-foreground">Gerenciar pagamentos e assinatura</p>
        </div>
      </div>

      {/* Resumo da Assinatura */}
      {subscription && (
        <Card>
          <CardHeader>
            <CardTitle>Assinatura</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Provider:</span>
              <span className="text-sm">{subscription.provider}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Status:</span>
              <SubscriptionPill status={subscription.status} />
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Fim do Período:</span>
              <span className="text-sm">
                {subscription.currentPeriodEnd
                  ? formatDate(subscription.currentPeriodEnd)
                  : "N/A"}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Pagamentos */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Pagamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data de Criação</TableHead>
                <TableHead>Vencimento</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments?.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{formatDate(payment.createdAt)}</TableCell>
                  <TableCell>{formatDate(payment.dueDate)}</TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(payment.amountCents)}
                  </TableCell>
                  <TableCell>
                    <PaymentPill status={payment.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    {payment.status !== "paid" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markPaidMutation.mutate(payment.id)}
                        disabled={markPaidMutation.isPending}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Marcar como Pago
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
