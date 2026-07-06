"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users, MapPin, Building2, Clock, AlertCircle, Gauge, ArrowRight, Network } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTranslation } from "@/context/language-context";
import { SpainMap } from "@/components/SpainMap";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Datos simulados para el panel público (Anónimos y agregados)
const SIMULATED_DATA = [
  { id: '1', province: 'Madrid', operation: 'comprar', housing: 'piso', timeframe: 'Fase inicial' },
  { id: '2', province: 'Barcelona', operation: 'alquilar', housing: 'piso', timeframe: 'Fase inicial' },
  { id: '3', province: 'Valencia', operation: 'comprar', housing: 'casa', timeframe: 'Fase inicial' },
  { id: '4', province: 'Málaga', operation: 'alquilar', housing: 'estudio', timeframe: 'Fase inicial' },
  { id: '5', province: 'Sevilla', operation: 'vivienda asequible', housing: 'piso', timeframe: 'Fase inicial' },
];

export default function DashboardPage() {
  const { t } = useTranslation();
  
  const operationData = [
    { name: t('stats_status_val'), value: 100 },
  ];

  const COLORS = ['#1B52B3', '#12C1CC', '#94A3B8'];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-primary mb-2">{t('dashboard_title')}</h1>
        <p className="text-muted-foreground">{t('dashboard_subtitle')}</p>
      </div>

      <Alert className="mb-8 border-accent/50 bg-accent/5">
        <AlertCircle className="h-5 w-5 text-accent" />
        <AlertTitle className="font-bold">{t('dashboard_alert_title')}</AlertTitle>
        <AlertDescription>
          {t('dashboard_alert_text')}
        </AlertDescription>
      </Alert>

      <Card className="mb-8 overflow-hidden border-none bg-slate-950 text-white shadow-lg">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-4">
              <div className="h-fit rounded-xl bg-accent/15 p-3 text-accent"><Gauge className="h-6 w-6" /></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Nueva capa territorial</p>
                <h2 className="mt-2 text-2xl font-bold">Demanda de vivienda + capacidad real de acogida</h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">El panel incorpora agua, energía, saneamiento, servicios públicos, movilidad, empleo, suelo, riesgos ambientales, finanzas municipales y estacionalidad. La demanda ya no se interpreta aislada del territorio.</p>
              </div>
            </div>
            <Button asChild className="shrink-0 rounded-full bg-accent text-white hover:bg-accent/90"><Link href="/capacidad">Abrir capacidad territorial<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard title={t('stats_status')} value={t('stats_status_val')} icon={<Users />} />
        <StatCard title={t('stats_scope')} value={t('stats_scope_val')} icon={<MapPin />} />
        <StatCard title={t('stats_collection')} value={t('stats_collection_val')} icon={<Building2 />} />
        <StatCard title={t('stats_type')} value={t('stats_type_val')} icon={<Clock />} />
      </div>

      {/* Mapa de Demanda Habitacional */}
      <div className="mb-12">
        <SpainMap />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('hero_cta_dashboard')} ({t('stats_status_val')})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('table_header_id')}</TableHead>
                  <TableHead>{t('table_header_province')}</TableHead>
                  <TableHead>{t('table_header_op')}</TableHead>
                  <TableHead>{t('table_header_housing')}</TableHead>
                  <TableHead>{t('table_header_term')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SIMULATED_DATA.map((h, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-mono text-xs">REG-***</TableCell>
                    <TableCell>{h.province}</TableCell>
                    <TableCell className="capitalize">{h.operation}</TableCell>
                    <TableCell className="capitalize">{h.housing}</TableCell>
                    <TableCell><Badge variant="outline" className="bg-muted text-muted-foreground border-border">{h.timeframe}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('stats_type_val')}</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={operationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {operationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={() => [t('stats_status_val'), t('dashboard_alert_title')]} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) {
  return (
    <Card className="shadow-sm border-none bg-white">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
          <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center text-primary">
            {icon}
          </div>
        </div>
        <div className="text-xl font-bold text-primary">{value}</div>
      </CardContent>
    </Card>
  );
}
