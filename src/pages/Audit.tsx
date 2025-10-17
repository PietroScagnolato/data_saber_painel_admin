import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { listAuditLogs } from "@/services/mockApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/format";
import type { AuditLog } from "@/types/domain";

export default function AuditPage() {
  const [opFilter, setOpFilter] = useState<AuditLog["op"] | "">("");

  const { data: logsData } = useQuery({
    queryKey: ["allAuditLogs", opFilter],
    queryFn: () =>
      listAuditLogs({
        op: opFilter || undefined,
        limit: 100,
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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Audit Logs Globais</h1>
        <p className="text-muted-foreground">
          Timeline de todas as operações do sistema
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>{logsData?.data.length || 0} log(s) encontrados</CardTitle>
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
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {logsData?.data.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <Badge variant="outline" className={opColors[log.op]}>
                  {log.op}
                </Badge>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">
                      {log.tableName || "Sistema"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(log.at)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Schema: {log.schemaName || "Global"} • Autor:{" "}
                    {log.actorUserId || "Sistema"}
                  </p>
                  {log.details && (
                    <details className="mt-2 text-xs">
                      <summary className="cursor-pointer text-primary">
                        Ver detalhes
                      </summary>
                      <pre className="mt-2 p-2 bg-muted rounded overflow-x-auto">
                        {JSON.stringify(log.details, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
