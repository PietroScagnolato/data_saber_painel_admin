import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listMembers, addMember, updateMemberRole, removeMember } from "@/services/mockApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Trash2, User } from "lucide-react";
import toast from "react-hot-toast";
import type { Member } from "@/types/domain";

interface MembersTabProps {
  companyId: string;
  isBlocked: boolean;
}

export default function MembersTab({ companyId, isBlocked }: MembersTabProps) {
  const queryClient = useQueryClient();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<Member["role"]>("viewer");

  const { data: members } = useQuery({
    queryKey: ["members", companyId],
    queryFn: () => listMembers(companyId),
  });

  const addMutation = useMutation({
    mutationFn: ({ email, role }: { email: string; role: Member["role"] }) =>
      addMember(companyId, email, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", companyId] });
      toast.success("Membro adicionado!");
      setIsAddDialogOpen(false);
      setNewMemberEmail("");
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: Member["role"] }) =>
      updateMemberRole(companyId, userId, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", companyId] });
      toast.success("Permissão atualizada!");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (userId: string) => removeMember(companyId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", companyId] });
      toast.success("Membro removido!");
    },
  });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Membros da Empresa</h3>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          disabled={isBlocked}
          title={isBlocked ? "Empresa bloqueada por pendência financeira" : ""}
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Membro
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Usuário</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Permissão</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members?.map((member) => (
            <TableRow key={member.userId}>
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
              <TableCell>
                <Select
                  value={member.role}
                  onChange={(e) =>
                    updateRoleMutation.mutate({
                      userId: member.userId,
                      role: e.target.value as Member["role"],
                    })
                  }
                  className="w-32"
                >
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="agent">Agent</option>
                  <option value="viewer">Viewer</option>
                </Select>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    if (confirm("Remover este membro?")) {
                      removeMutation.mutate(member.userId);
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog de adicionar membro */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Novo Membro</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium">Email *</label>
              <Input
                type="email"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                placeholder="usuario@email.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Permissão</label>
              <Select
                value={newMemberRole}
                onChange={(e) => setNewMemberRole(e.target.value as Member["role"])}
              >
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="agent">Agent</option>
                <option value="viewer">Viewer</option>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() =>
                  addMutation.mutate({
                    email: newMemberEmail,
                    role: newMemberRole,
                  })
                }
                disabled={!newMemberEmail || addMutation.isPending}
                className="flex-1"
              >
                Adicionar
              </Button>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
