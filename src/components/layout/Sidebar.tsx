import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  Settings,
  X,
} from "lucide-react";
import { useUIStore } from "@/store/ui";
import { Button } from "@/components/ui/button";
import { useTranslation } from 'react-i18next';

const navigation = [
  { name: "Dashboard", nameKey: "nav.dashboard", href: "/", icon: LayoutDashboard },
  { name: "Empresas", nameKey: "nav.companies", href: "/companies", icon: Building2 },
  { name: "Usuários", nameKey: "nav.users", href: "/users", icon: Users },
  { name: "Audit Logs", nameKey: "nav.audit", href: "/audit", icon: FileText },
  { name: "Configurações", nameKey: "nav.settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  isMobile?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isMobile = false, onClose }: SidebarProps) {
  const location = useLocation();
  const { sidebarCollapsed } = useUIStore();
  const { t } = useTranslation();

  const content = (
    <>
      <div className="flex h-16 items-center border-b px-6 justify-between">
        <h1 className={cn(
          "text-xl font-bold text-primary transition-all",
          sidebarCollapsed && !isMobile && "hidden"
        )}>
          {sidebarCollapsed && !isMobile ? "PA" : "Painel Admin"}
        </h1>
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href || 
            (item.href !== "/" && location.pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => isMobile && onClose?.()}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                sidebarCollapsed && !isMobile && "justify-center"
              )}
              title={sidebarCollapsed && !isMobile ? t(item.nameKey) : undefined}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {(!sidebarCollapsed || isMobile) && (
                <span>{t(item.nameKey)}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="border-t p-4">
        {(!sidebarCollapsed || isMobile) && (
          <p className="text-xs text-muted-foreground">
            © 2025 Painel Admin SaaS
          </p>
        )}
      </div>
    </>
  );

  if (isMobile) {
    return (
      <div className="flex w-64 h-screen flex-col border-r bg-card">
        {content}
      </div>
    );
  }

  return (
    <div className={cn(
      "hidden lg:flex flex-col border-r bg-card transition-all duration-300",
      sidebarCollapsed ? "w-20" : "w-64"
    )}>
      {content}
    </div>
  );
}
