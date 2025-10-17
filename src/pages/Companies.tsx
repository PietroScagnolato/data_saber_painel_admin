import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { listCompanies, listPlans, createCompany, toggleCompanyActive } from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusPill } from "@/components/shared/StatusPills";
import { formatDate } from "@/lib/format";
import { exportToCSV } from "@/lib/export";
import { useDebounce } from "@/hooks/useDebounce";
import { CompaniesTableSkeleton } from "@/components/shared/CompaniesTableSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { Plus, Search, Eye, Edit, Ban, CheckCircle, Download, Building2 } from "lucide-react";
import toast from "react-hot-toast";
import type { Company } from "@/types/domain";

export default function CompaniesPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [planFilter, setPlanFilter] = useState("");
  const [page, setPage] = useState(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { data: companiesData, isLoading } = useQuery({
    queryKey: ["companies", debouncedSearch, statusFilter, planFilter, page],
    queryFn: () =>
      listCompanies({
        search: debouncedSearch,
        status: statusFilter,
        planId: planFilter || undefined,
        page,
        limit: 10,
      }),
  });

  const { data: plans } = useQuery({
    queryKey: ["plans"],
    queryFn: listPlans,
  });

  const toggleActiveMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleCompanyActive(id, !isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      toast.success("Status da empresa atualizado!");
    },
  });

  const handleToggleActive = (company: Company) => {
    if (
      confirm(
        `Deseja ${company.isActive ? "bloquear" : "ativar"} a empresa ${company.name}?`
      )
    ) {
      toggleActiveMutation.mutate({
        id: company.id,
        isActive: company.isActive,
      });
    }
  };

  const handleExport = () => {
    if (!companiesData?.data.length) {
      toast.error("Nenhuma empresa para exportar");
      return;
    }

    exportToCSV(
      companiesData.data,
      "empresas",
      [
        { key: "name", label: "Nome" },
        { key: "slug", label: "Slug" },
        { key: "isActive", label: "Status" },
        { key: "createdAt", label: "Criado em" },
      ]
    );

    toast.success("Empresas exportadas com sucesso!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Empresas</h1>
          <p className="text-muted-foreground">
            Gerencie todas as empresas do sistema
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
          <Button onClick={() => setIsDrawerOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Criar Empresa
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou slug..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | "active" | "inactive")
              }
            >
              <option value="all">Todos os Status</option>
              <option value="active">Ativos</option>
              <option value="inactive">Inativos</option>
            </Select>
            <Select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
            >
              <option value="">Todos os Planos</option>
              {plans?.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name}
                </option>
              ))}
            </Select>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
                setPlanFilter("");
              }}
            >
              Limpar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabela */}
      <Card>
        <CardHeader>
          <CardTitle>
            {companiesData?.total || 0} empresa(s) encontrada(s)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <CompaniesTableSkeleton />
          ) : !companiesData?.data.length ? (
            <EmptyState
              icon={Building2}
              title="Nenhuma empresa encontrada"
              description="Comece criando sua primeira empresa ou ajuste os filtros de busca."
              actionLabel="Criar Empresa"
              onAction={() => setIsDrawerOpen(true)}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companiesData?.data.map((company) => {
                  const plan = plans?.find((p) => p.id === company.planId);
                  return (
                    <TableRow key={company.id}>
                      <TableCell className="font-medium">
                        {company.name}
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted px-2 py-1 rounded">
                          {company.slug}
                        </code>
                      </TableCell>
                      <TableCell>{plan?.name || "-"}</TableCell>
                      <TableCell>
                        <StatusPill isActive={company.isActive} />
                      </TableCell>
                      <TableCell>{formatDate(company.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate(`/companies/${company.id}`)}
                            title="Ver detalhes"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => navigate(`/companies/${company.id}`)}
                            title="Editar"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleActive(company)}
                            title={
                              company.isActive ? "Bloquear" : "Desbloquear"
                            }
                          >
                            {company.isActive ? (
                              <Ban className="h-4 w-4 text-destructive" />
                            ) : (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}

          {/* Paginação simples */}
          {companiesData && companiesData.total > 10 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Página {page} de {Math.ceil(companiesData.total / 10)}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={
                    page >= Math.ceil(companiesData.total / 10)
                  }
                >
                  Próxima
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Drawer de criação */}
      {isDrawerOpen && (
        <CompanyDrawer
          onClose={() => setIsDrawerOpen(false)}
          plans={plans || []}
        />
      )}
    </div>
  );
}

// Drawer Component
function CompanyDrawer({
  onClose,
  plans,
}: {
  onClose: () => void;
  plans: any[];
}) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    planId: "",
    isActive: true,
  });

  const createMutation = useMutation({
    mutationFn: createCompany,
    onSuccess: (newCompany) => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      toast.success("Empresa criada com sucesso!");
      onClose();
      navigate(`/companies/${newCompany.id}`);
    },
    onError: () => {
      toast.error("Erro ao criar empresa");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.name.length < 3) {
      toast.error("Nome deve ter pelo menos 3 caracteres");
      return;
    }

    if (formData.slug.length < 3 || /\s/.test(formData.slug)) {
      toast.error("Slug deve ter pelo menos 3 caracteres e não conter espaços");
      return;
    }

    createMutation.mutate(formData);
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-lg overflow-y-auto z-50">
        <div className="sticky top-0 flex items-center justify-between p-6 border-b bg-background">
          <h2 className="text-lg font-semibold">Criar Nova Empresa</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            ✕
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Nome *</label>
            <Input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Nome da empresa"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium">Slug *</label>
            <Input
              value={formData.slug}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  slug: e.target.value.toLowerCase().replace(/\s/g, "_"),
                })
              }
              placeholder="slug_empresa"
              required
            />
            <p className="text-xs text-muted-foreground mt-1">
              Usado no schema do banco (tenant_&#123;slug&#125;)
            </p>
          </div>
          <div>
            <label className="text-sm font-medium">Plano</label>
            <Select
              value={formData.planId}
              onChange={(e) =>
                setFormData({ ...formData, planId: e.target.value })
              }
            >
              <option value="">Selecionar plano...</option>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name} - R$ {(plan.priceCents / 100).toFixed(2)}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="flex-1" disabled={createMutation.isPending}>
              {createMutation.isPending ? "Criando..." : "Criar Empresa"}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
