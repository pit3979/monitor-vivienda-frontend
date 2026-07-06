"use client";

import { Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/context/language-context";
import { TALLY_LINKS, Language } from "@/translations";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Header() {
  const { language, setLanguage, t } = useTranslation();

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
  };

  const tallyUrl = TALLY_LINKS[language];

  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <Logo className="w-10 h-10 text-primary transition-transform group-hover:scale-105" />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-primary">Monitor Vivienda</h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">España | Monitor 9.0</p>
            </div>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-2 h-9">
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {language === 'es' && "Español"}
                  {language === 'ar' && "العربية"}
                  {language === 'fr' && "Français"}
                  {language === 'en' && "English"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleLangChange('es')}>Español</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLangChange('ar')} className="text-right flex-row-reverse">العربية</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLangChange('fr')}>Français</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLangChange('en')}>English</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">{t('nav_home')}</Link>
            <a href={tallyUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition-colors">{t('nav_register')}</a>
            <Link href="/capacidad" className="text-sm font-medium hover:text-primary transition-colors">{t('nav_capacity')}</Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">{t('nav_dashboard')}</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
