"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getTempFormData, clearTempFormData } from '@/lib/storage';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Edit2, ShieldAlert } from "lucide-react";
import { HousingDemandForm } from '@/ai/flows/voice-form-assistant-flow';

export default function ResumenPage() {
  const router = useRouter();
  const [data, setData] = useState<Partial<HousingDemandForm> | null>(null);

  useEffect(() => {
    const stored = getTempFormData();
    if (!stored) {
      router.push('/registro');
    } else {
      setData(stored);
    }
  }, [router]);

  if (!data) return null;

  const handleConfirm = () => {
    router.push('/registro/gracias');
  };

  const Field = ({ label, value }: { label: string; value: any }) => (
    <div className="py-3 border-b last:border-0 flex flex-col sm:flex-row sm:justify-between sm:items-center">
      <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{label}</span>
      <span className="text-lg font-medium text-primary">{value || 'N/A'}</span>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-4xl font-bold text-primary">Revisa tus Datos</h1>
        <p className="text-lg text-muted-foreground mt-2">Confirma que la información introducida es correcta antes de finalizar.</p>
      </div>

      <Card className="shadow-xl">
        <CardHeader className="bg-primary text-primary-foreground flex flex-row items-center justify-between">
          <CardTitle>Resumen del Registro</CardTitle>
          <Button variant="ghost" className="text-white hover:bg-white/20 h-8 gap-2" onClick={() => router.push('/registro')}>
            <Edit2 className="w-4 h-4" /> Editar
          </Button>
        </CardHeader>
        <CardContent className="pt-8">
          <div className="space-y-1">
            <Field label="Nombre" value={data.name} />
            <Field label="Email" value={data.email} />
            <Field label="Idioma Preferido" value={data.preferredLanguage} />
            <Field label="Edad" value={data.ageRange} />
            <Field label="Origen" value={`${data.currentMunicipality}, ${data.currentProvince}`} />
            <Field label="Zona Deseada" value={data.desiredLocation} />
            <Field label="Operación" value={data.operationType} />
            {data.maxRentBudget && <Field label="Presupuesto Alquiler" value={`${data.maxRentBudget}€`} />}
            {data.maxPurchaseBudget && <Field label="Presupuesto Compra" value={`${data.maxPurchaseBudget}€`} />}
            <Field label="Tipo Vivienda" value={data.housingType} />
            <Field label="Plazo Mudanza" value={data.moveInTimeframe} />
          </div>

          <div className="mt-8 p-4 bg-muted rounded-xl flex gap-4">
            <ShieldAlert className="w-6 h-6 text-primary shrink-0" />
            <div>
              <h4 className="font-bold text-sm">Información Legal</h4>
              <p className="text-xs text-muted-foreground">
                Has aceptado el tratamiento de tus datos según el RGPD. Monitor 9.0 garantiza que tus datos serán usados exclusivamente para análisis estadístico y de planificación urbana. No se solicitan ni almacenan datos sobre origen, etnia o situación administrativa.
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-6 bg-muted/30 border-t gap-4">
          <Button size="lg" className="flex-1 h-14 rounded-full text-lg shadow-lg" onClick={handleConfirm}>
            Confirmar y Enviar Registro
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
