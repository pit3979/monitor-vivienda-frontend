"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, FileText, ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import Link from 'next/link';
import { useTranslation } from "@/context/language-context";
import { TALLY_LINKS } from '@/translations';
import FormWritten from '@/components/FormWritten';

export default function RegistroPage() {
  const { t, language } = useTranslation();
  const tallyUrl = TALLY_LINKS[language];
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  if (mostrarFormulario) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <FormWritten onCancel={() => setMostrarFormulario(false)} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-primary">{t('registro_title')}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('registro_subtitle')}
        </p>
      </div>

      <Card className="shadow-sm border-primary/30 bg-primary/5 mb-8">
        <CardHeader className="text-center pt-10">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-2xl">Registro directo (recomendado)</CardTitle>
          <CardDescription className="text-base pt-2">
            Tu ficha se guarda de forma anónima y se cruza en tiempo real con la capacidad territorial de tu municipio.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-10 flex justify-center">
          <Button size="lg" className="rounded-full px-8 h-12 gap-2" onClick={() => setMostrarFormulario(true)}>
            Empezar registro
          </Button>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground mb-4">También puedes usar el formulario externo (Tally), si lo prefieres:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-sm border-primary/20">
          <CardHeader className="text-center pt-10">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="text-2xl">{t('form_standard_title')}</CardTitle>
            <CardDescription className="text-base pt-2">
              {t('form_standard_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-10 flex justify-center">
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 h-12 gap-2">
              <a href={tallyUrl} target="_blank" rel="noopener noreferrer">
                {t('form_standard_btn')} <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-accent/20">
          <CardHeader className="text-center pt-10">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-10 h-10 text-accent" />
            </div>
            <CardTitle className="text-2xl">{t('form_mobile_title')}</CardTitle>
            <CardDescription className="text-base pt-2">
              {t('form_mobile_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-10 flex justify-center">
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white rounded-full px-8 h-12 gap-2">
              <a href={tallyUrl} target="_blank" rel="noopener noreferrer">
                {t('form_mobile_btn')} <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-10 border-accent/30 bg-accent/5">
        <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Antes de elegir municipio</p>
            <h2 className="mt-2 text-xl font-bold text-primary">Consulta la capacidad real de acogida de la zona donde quieres vivir</h2>
            <p className="mt-2 text-sm text-muted-foreground">Comprueba agua, energía, saneamiento, servicios, movilidad, suelo, empleo, riesgos y estacionalidad mediante el modelo territorial de Monitor 9.0.</p>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full border-accent text-accent hover:bg-accent hover:text-white">
            <Link href="/capacidad">Abrir capacidad territorial</Link>
          </Button>
        </CardContent>
      </Card>

      <div className="mt-12 text-center space-y-4">
        <div className="pt-4">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className={`w-4 h-4 mr-2 ${language === 'ar' ? 'rotate-180' : ''}`} /> {t('back_to_start')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
