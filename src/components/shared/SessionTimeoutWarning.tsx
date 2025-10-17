import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useSessionTimeout } from '@/hooks/useSessionTimeout';
import { Clock } from 'lucide-react';

export function SessionTimeoutWarning() {
  const { showWarning, timeLeft, extendSession, logout } = useSessionTimeout();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AlertDialog open={showWarning}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-warning" />
            <AlertDialogTitle>Sessão prestes a expirar</AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-base">
            Sua sessão expirará em <strong className="text-destructive font-bold">{formatTime(timeLeft)}</strong> por inatividade.
            <br />
            <br />
            Deseja continuar conectado?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={logout}>Sair agora</AlertDialogCancel>
          <AlertDialogAction onClick={extendSession}>
            Continuar conectado
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
