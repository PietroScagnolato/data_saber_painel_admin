import { Moon, Sun, Search, User, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUIStore } from "@/store/ui";
import { NotificationCenter } from "@/components/shared/NotificationCenter";
import { useTranslation } from 'react-i18next';

export default function Header() {
  const { theme, toggleTheme } = useUIStore();
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <Search className="h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder={t('search.placeholder')}
          className="w-full"
        />
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleLanguage}
          aria-label="Alternar idioma"
          title={i18n.language === 'pt' ? 'Switch to English' : 'Mudar para Português'}
        >
          <Languages className="h-5 w-5" />
        </Button>

        <NotificationCenter />

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Alternar tema"
        >
          {theme === "light" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </Button>

        <Button variant="ghost" size="icon" aria-label="Perfil do usuário">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
