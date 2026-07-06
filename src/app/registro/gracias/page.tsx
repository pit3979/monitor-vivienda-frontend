"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home, BarChart3 } from "lucide-react";
import { useTranslation } from "@/context/language-context";

export default function GraciasPage() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mb-8">
        <CheckCircle2 className="w-16 h-16 text-accent" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary tracking-tight">{t('thanks_title')}</h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
        {t('thanks_text')}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-md">
        <Button asChild size="lg" className="rounded-full h-14 text-lg">
          <Link href="/">
            <Home className="w-5 h-5 mr-2" /> {t('thanks_btn_home')}
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full h-14 text-lg border-primary text-primary hover:bg-primary/5">
          <Link href="/dashboard">
            <BarChart3 className="w-5 h-5 mr-2" /> {t('thanks_btn_dashboard')}
          </Link>
        </Button>
      </div>

      <div className="mt-16 pt-8 border-t w-full max-w-2xl text-sm text-muted-foreground">
        <p>
          {t('legal_notice')}
        </p>
      </div>
    </div>
  );
}
