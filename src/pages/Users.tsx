import { useQuery } from "@tanstack/react-query";
import { listAllUsers, listCompanies } from "@/services/mockApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";

export default function UsersPage() {
  const { data: users } = useQuery({
    queryKey: ["allUsers"],
    queryFn: listAllUsers,
  });

  const { data: companiesData } = useQuery({
    queryKey: ["companies"],
    queryFn: () => listCompanies({}),
  });

  const getCompanyName = (companyId: string) => {
    return (
      companiesData?.data.find((c) => c.id === companyId)?.name || companyId
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Usuários Globais</h1>
        <p className="text-muted-foreground">
          Todos os usuários de todas as empresas
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{users?.length || 0} usuário(s)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Permissão</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users?.map((member) => (
                <TableRow key={`${member.companyId}-${member.userId}`}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">
                        {member.user.name || member.user.email.split("@")[0]}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{member.user.email}</TableCell>
                  <TableCell>{getCompanyName(member.companyId)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{member.role}</Badge>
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
