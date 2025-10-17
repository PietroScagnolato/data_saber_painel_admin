import { useQuery } from "@tanstack/react-query";
import { listDevices } from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus } from "lucide-react";
import { formatDateTime } from "@/lib/format";

interface DevicesTabProps {
  companyId: string;
  isBlocked: boolean;
}

export default function DevicesTab({ companyId, isBlocked }: DevicesTabProps) {
  const { data: devices } = useQuery({
    queryKey: ["devices", companyId],
    queryFn: () => listDevices(companyId),
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Dispositivos</h3>
        <Button
          disabled={isBlocked}
          title={isBlocked ? "Empresa bloqueada por pendência financeira" : ""}
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Dispositivo
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Última Conexão</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices?.map((device) => (
            <TableRow key={device.id}>
              <TableCell>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  {device.id}
                </code>
              </TableCell>
              <TableCell className="font-medium">{device.name}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    device.status === "active"
                      ? "success"
                      : device.status === "inactive"
                      ? "destructive"
                      : "warning"
                  }
                >
                  {device.status === "active"
                    ? "Ativo"
                    : device.status === "inactive"
                    ? "Inativo"
                    : "Manutenção"}
                </Badge>
              </TableCell>
              <TableCell>
                {device.lastSeen ? formatDateTime(device.lastSeen) : "Nunca"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
