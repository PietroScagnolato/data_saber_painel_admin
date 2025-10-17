import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { listAuditLogs } from "@/services/mockApi";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateTime } from "@/lib/format";
import type { AuditLog } from "@/types/domain";

interface LogsTabProps {
  companyId: string;
}

export default function LogsTab({ companyId }: LogsTabProps) {
  const [opFilter, setOpFilter] = useState<AuditLog["op"] | "">("");

  const { data: logsData } = useQuery({
    queryKey: ["auditLogs", companyId, opFilter],
    queryFn: () =>
      listAuditLogs({
        companyId,
        op: opFilter || undefined,
        limit: 50,
      }),
  });

  const opColors: Record<string, string> = {
    INSERT: "bg-green-500 text-white border-0",
    UPDATE: "bg-blue-500 text-white border-0",
    DELETE: "bg-red-500 text-white border-0",
    LOGIN: "bg-purple-500 text-white border-0",
    PAYMENT: "bg-yellow-500 text-white border-0",
    CONFIG: "bg-gray-500 text-white border-0",
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Logs de Auditoria</h3>
        <Select
          value={opFilter}
          onChange={(e) => setOpFilter(e.target.value as AuditLog["op"] | "")}
          className="w-48"
        >
          <option value="">Todos os tipos</option>
          <option value="INSERT">INSERT</option>
          <option value="UPDATE">UPDATE</option>
          <option value="DELETE">DELETE</option>
          <option value="LOGIN">LOGIN</option>
          <option value="PAYMENT">PAYMENT</option>
          <option value="CONFIG">CONFIG</option>
        </Select>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Data/Hora</TableHead>
            <TableHead>Operação</TableHead>
            <TableHead>Tabela</TableHead>
            <TableHead>Autor</TableHead>
            <TableHead>Detalhes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logsData?.data.map((log) => (
            <TableRow key={log.id}>
              <TableCell className="text-sm">
                {formatDateTime(log.at)}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={opColors[log.op]}>
                  {log.op}
                </Badge>
              </TableCell>
              <TableCell>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  {log.tableName || "-"}
                </code>
              </TableCell>
              <TableCell className="text-sm">
                {log.actorUserId || "Sistema"}
              </TableCell>
              <TableCell>
                {log.details && (
                  <details className="text-xs">
                    <summary className="cursor-pointer text-primary">
                      Ver JSON
                    </summary>
                    <pre className="mt-2 p-2 bg-muted rounded overflow-x-auto">
                      {JSON.stringify(log.details, null, 2)}
                    </pre>
                  </details>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
