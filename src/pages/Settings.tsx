import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/ui";
import { Sun, Moon } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme } = useUIStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">
          Preferências do painel administrativo
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Aparência</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Tema</p>
              <p className="text-sm text-muted-foreground">
                Escolha entre tema claro ou escuro
              </p>
            </div>
            <Button
              variant="outline"
              onClick={toggleTheme}
              className="flex items-center gap-2"
            >
              {theme === "light" ? (
                <>
                  <Moon className="h-4 w-4" />
                  Escuro
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" />
                  Claro
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sobre</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm">
            <strong>Painel Admin SaaS Multi-empresa</strong>
          </p>
          <p className="text-sm text-muted-foreground">
            Versão: 1.0.0
          </p>
          <p className="text-sm text-muted-foreground">
            Stack: React + TypeScript + Vite + shadcn/ui + ECharts
          </p>
          <p className="text-sm text-muted-foreground">
            Desenvolvido com ❤️ usando mocks (pronto para integrar com API real)
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
