"use client";

import { useTranslation } from "@/context/language-context";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t py-12">
      <div className="container mx-auto px-4 text-center space-y-4">
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          {t('footer_text')}
        </p>
        <div className="text-xs text-muted-foreground opacity-60">
          © {new Date().getFullYear()} Monitor Vivienda España.
        </div>
      </div>
    </footer>
  );
}
