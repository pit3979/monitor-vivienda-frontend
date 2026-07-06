"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ClipboardCheck, Smartphone, ShieldCheck, Database, Gauge, Droplets, Zap, HeartPulse, Route, Leaf } from "lucide-react";
import { useTranslation } from "@/context/language-context";
import { TALLY_LINKS } from '@/translations';

export default function Home() {
  const { t, language } = useTranslation();
  const tallyUrl = TALLY_LINKS[language];

  return (
    <div className="flex flex-col">
      <section className="cadastral-grid relative overflow-hidden border-b-2 border-primary bg-primary py-14 text-primary-foreground md:py-24">
        <div className="container relative z-10 mx-auto px-4 text-center">
          <p className="mb-5 inline-block border border-accent/60 px-3 py-1 font-code text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            Monitor Vivienda · Monitor 9.0
          </p>
          <h1 className="mx-auto mb-6 max-w-3xl font-headline text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {t('hero_title')}
          </h1>
          <div className="mx-auto mb-8 max-w-3xl space-y-4 text-start text-sm leading-relaxed opacity-90 md:text-center md:text-base">
            <p>{t('hero_text_1')}</p>
            <p>{t('hero_text_2')}</p>
            <p>{t('hero_text_3')}</p>
            <p>{t('hero_text_4')}</p>
            <p className="font-semibold text-primary-foreground">{t('hero_text_5')}</p>
          </div>
          <p className="mb-6 font-code text-xs uppercase tracking-wide opacity-70">{t('hero_cta_hint')}</p>
          <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="h-14 rounded-full bg-accent px-8 text-lg text-accent-foreground shadow-lg transition-transform hover:scale-105 hover:bg-accent/90">
              <a href={tallyUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                {t('hero_cta_start')} <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="h-14 rounded-full border-2 border-primary-foreground/30 bg-transparent px-8 text-lg text-primary-foreground transition-transform hover:scale-105 hover:bg-primary-foreground/10" asChild>
              <Link href="/capacidad"><Gauge className="mr-2 h-5 w-5" />{t('hero_cta_capacity')}</Link>
            </Button>
          </div>
          <div className="stamp-border mx-auto max-w-xl bg-primary/40 p-4 text-accent/90 backdrop-blur-sm">
            <p className="mt-1 font-code text-[10px] tracking-wide opacity-90 md:text-xs">{t('legal_notice')}</p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <FeatureCard icon={<ClipboardCheck className="h-6 w-6" />} title={t('features_1_title')} text={t('features_1_text')} />
            <FeatureCard icon={<Smartphone className="h-6 w-6" />} title={t('features_2_title')} text={t('features_2_text')} accent />
            <FeatureCard icon={<Database className="h-6 w-6" />} title={t('features_3_title')} text={t('features_3_text')} />
            <FeatureCard icon={<Gauge className="h-6 w-6" />} title={t('features_4_title')} text={t('features_4_text')} accent />
          </div>
        </div>
      </section>

      <section className="border-y bg-card py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">{t('capacity_section_eyebrow')}</p>
              <h2 className="text-3xl font-bold text-primary md:text-4xl">{t('capacity_section_title')}</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{t('capacity_section_text')}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="rounded-full"><Link href="/capacidad">{t('hero_cta_capacity')}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                <Button asChild variant="outline" className="rounded-full"><Link href="/dashboard">{t('hero_cta_dashboard')}</Link></Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {[
                [Droplets, t('capacity_resource_water')],
                [Zap, t('capacity_resource_energy')],
                [HeartPulse, t('capacity_resource_services')],
                [Route, t('capacity_resource_mobility')],
                [Leaf, t('capacity_resource_environment')],
                [Gauge, t('capacity_resource_capacity')],
              ].map(([Icon, label]) => {
                const ItemIcon = Icon as React.ComponentType<{ className?: string }>;
                return (
                  <div key={String(label)} className="rounded-xl border bg-background p-5 text-center shadow-sm">
                    <ItemIcon className="mx-auto h-6 w-6 text-primary" />
                    <p className="mt-3 text-sm font-semibold">{String(label)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-slate-950 py-14 text-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-3 md:grid-cols-6">
            {[
              t('matrix_step_1'), t('matrix_step_2'), t('matrix_step_3'), t('matrix_step_4'), t('matrix_step_5'), t('matrix_step_6'),
            ].map((step, index) => (
              <div key={step} className="relative rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold">{index + 1}</span>
                <p className="mt-3 text-xs font-semibold">{step}</p>
                {index < 5 && <ArrowRight className="absolute -right-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-white/30 md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-20">
        <div className="container mx-auto flex flex-col items-center gap-12 px-4 md:flex-row">
          <div className="flex-1">
            <h2 className="mb-6 text-3xl font-bold text-primary">{t('privacy_title')}</h2>
            <div className="flex gap-4">
              <ShieldCheck className="h-10 w-10 shrink-0 text-accent" />
              <div><h4 className="text-lg font-bold">{t('privacy_subtitle')}</h4><p className="text-muted-foreground">{t('privacy_text')}</p></div>
            </div>
          </div>
          <div className="flex aspect-video flex-1 items-center justify-center rounded-2xl border border-dashed bg-background p-8">
            <div className="text-center"><p className="mb-2 text-2xl font-bold text-primary">{t('stats_status_val')}</p><p className="font-medium text-muted-foreground">{t('stats_collection_val')}</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, text, accent = false }: { icon: React.ReactNode; title: string; text: string; accent?: boolean }) {
  return (
    <Card className="border-none bg-card shadow-sm">
      <CardContent className="pt-8">
        <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${accent ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>{icon}</div>
        <h3 className="mb-3 text-xl font-bold">{title}</h3>
        <p className="leading-relaxed text-muted-foreground">{text}</p>
      </CardContent>
    </Card>
  );
}
