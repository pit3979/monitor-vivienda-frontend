"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  Database,
  Droplets,
  Gauge,
  GraduationCap,
  HeartPulse,
  Info,
  LandPlot,
  Leaf,
  MapPinned,
  Network,
  Route,
  ShieldCheck,
  SunMedium,
  Users,
  Waves,
  Zap,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from '@/context/language-context';
import {
  calculateCapacityIndex,
  calculateConditionedCapacity,
  calculateCurrentCapacity,
  DOMAIN_LABELS,
  DOMAIN_SHORT_LABELS,
  getCapacityStatus,
  MUNICIPALITY_CAPACITY_DATA,
  simulateHousingScenario,
  type CapacityDomain,
  type CapacityDomainKey,
  type DataQuality,
} from '@/lib/capacity-data';

const ICONS: Record<CapacityDomainKey, React.ComponentType<{ className?: string }>> = {
  water: Droplets,
  energy: Zap,
  sanitation: Waves,
  publicServices: HeartPulse,
  mobility: Route,
  employment: Users,
  housingLand: LandPlot,
  environment: Leaf,
  municipalFinance: CircleDollarSign,
  seasonality: SunMedium,
};

const COPY = {
  es: {
    demoTitle: 'Datos de demostración — no son un diagnóstico oficial',
    demoText: 'Esta versión valida la arquitectura, el cálculo y la experiencia de uso. Los valores se sustituirán por fuentes verificadas, series históricas, sensores y datos administrativos trazables.',
    choose: 'Selecciona municipio o zona piloto',
    index: 'Índice IMCAH',
    current: 'Capacidad inmediata estimada',
    conditioned: 'Capacidad condicionada',
    coverage: 'Cobertura de datos',
    homes: 'viviendas adicionales',
    statusAvailable: 'Capacidad disponible',
    statusConditioned: 'Capacidad condicionada',
    statusLimited: 'Capacidad limitada',
    overview: 'Diagnóstico',
    simulator: 'Simulador',
    traceability: 'Trazabilidad',
    methodology: 'Método Monitor',
    score: 'Índice',
    immediate: 'Ahora',
    afterAction: 'Con actuaciones',
    bottleneck: 'Cuello de botella',
    requiredAction: 'Actuación necesaria',
    dataQuality: 'Calidad del dato',
    sources: 'fuentes contrastadas',
    simulateTitle: 'Simula nueva vivienda',
    simulateText: 'Selecciona cuántas viviendas se pretende incorporar. El sistema comprueba cada límite físico y de servicio.',
    requested: 'Viviendas del escenario',
    people: 'Población equivalente aproximada',
    resultNow: 'El escenario cabe con el margen actual del modelo.',
    resultInvestment: 'El escenario solo cabe si se ejecutan las actuaciones identificadas.',
    resultNo: 'El escenario supera incluso la capacidad condicionada del modelo.',
    blockers: 'Límites activados',
    noBlockers: 'Ningún límite estructural activado.',
    matrixTitle: 'Cadena de decisión Monitor 9.0',
    matrixText: 'La aplicación no decide quién puede vivir en un lugar. Determina qué infraestructuras y recursos necesita el territorio para acoger vivienda sin degradar servicios ni medio ambiente.',
    employmentNote: 'El desempleo nunca se utiliza para excluir población. Se analiza junto con vacantes, salarios, estructura productiva, formación y esfuerzo de acceso a la vivienda.',
    compareTitle: 'Comparación territorial demostrativa',
    municipality: 'Municipio',
    status: 'Estado',
    critical: 'Límite principal',
    open: 'Abrir análisis',
    formulaTitle: 'Regla de cálculo',
    formulaText: 'El índice general es una media ponderada, pero la capacidad final la fija el menor margen entre agua, energía, saneamiento, servicios, movilidad, suelo, medio ambiente y estacionalidad. Un promedio alto no puede ocultar un cuello de botella crítico.',
    sourceTitle: 'Registro de evidencia',
    sourceText: 'Cada indicador debe conservar fuente, fecha, escala territorial, método, cobertura, discrepancias y nivel de confianza. Monitor pondera datos; no los mezcla sin justificar.',
    privacyTitle: 'Separación de datos',
    privacyText: 'La identidad y necesidad de cada ciudadano se almacenarán separadas del diagnóstico territorial. El panel público solo mostrará agregados anonimizados.',
    register: 'Registrar necesidad de vivienda',
  },
  en: {
    demoTitle: 'Demonstration data — not an official diagnosis',
    demoText: 'This version validates the architecture, calculation and user experience. Values will be replaced with verified sources, historical series, sensors and traceable administrative data.',
    choose: 'Select a pilot municipality or area', index: 'IMCAH Index', current: 'Estimated immediate capacity', conditioned: 'Conditional capacity', coverage: 'Data coverage', homes: 'additional homes',
    statusAvailable: 'Available capacity', statusConditioned: 'Conditional capacity', statusLimited: 'Limited capacity', overview: 'Diagnosis', simulator: 'Simulator', traceability: 'Traceability', methodology: 'Monitor method',
    score: 'Index', immediate: 'Now', afterAction: 'With actions', bottleneck: 'Bottleneck', requiredAction: 'Required action', dataQuality: 'Data quality', sources: 'cross-checked sources',
    simulateTitle: 'Simulate new housing', simulateText: 'Choose the number of homes to be added. The system checks each physical and service limit.', requested: 'Scenario homes', people: 'Approximate equivalent population',
    resultNow: 'The scenario fits within the current model margin.', resultInvestment: 'The scenario only fits if the identified actions are completed.', resultNo: 'The scenario exceeds even the model’s conditional capacity.', blockers: 'Activated limits', noBlockers: 'No structural limit activated.',
    matrixTitle: 'Monitor 9.0 decision chain', matrixText: 'The application does not decide who may live in a place. It determines which infrastructure and resources the territory needs to host housing without degrading services or the environment.',
    employmentNote: 'Unemployment is never used to exclude population. It is assessed alongside vacancies, wages, productive structure, training and housing affordability.', compareTitle: 'Demonstration territorial comparison', municipality: 'Municipality', status: 'Status', critical: 'Main limit', open: 'Open analysis',
    formulaTitle: 'Calculation rule', formulaText: 'The overall index is a weighted average, but final capacity is set by the lowest margin among water, energy, sanitation, services, mobility, land, environment and seasonality. A high average cannot conceal a critical bottleneck.',
    sourceTitle: 'Evidence register', sourceText: 'Each indicator must preserve source, date, territorial scale, method, coverage, discrepancies and confidence. Monitor weights data; it does not mix it without justification.',
    privacyTitle: 'Data separation', privacyText: 'Citizen identity and housing need will be stored separately from territorial diagnosis. The public panel will only show anonymised aggregates.', register: 'Register housing need',
  },
  fr: {
    demoTitle: 'Données de démonstration — pas un diagnostic officiel', demoText: 'Cette version valide l’architecture, le calcul et l’expérience. Les valeurs seront remplacées par des sources vérifiées, des séries historiques, des capteurs et des données administratives traçables.',
    choose: 'Sélectionnez une commune pilote', index: 'Indice IMCAH', current: 'Capacité immédiate estimée', conditioned: 'Capacité conditionnée', coverage: 'Couverture des données', homes: 'logements supplémentaires',
    statusAvailable: 'Capacité disponible', statusConditioned: 'Capacité conditionnée', statusLimited: 'Capacité limitée', overview: 'Diagnostic', simulator: 'Simulateur', traceability: 'Traçabilité', methodology: 'Méthode Monitor',
    score: 'Indice', immediate: 'Maintenant', afterAction: 'Avec actions', bottleneck: 'Goulot d’étranglement', requiredAction: 'Action nécessaire', dataQuality: 'Qualité des données', sources: 'sources recoupées',
    simulateTitle: 'Simuler de nouveaux logements', simulateText: 'Choisissez le nombre de logements. Le système vérifie chaque limite physique et de service.', requested: 'Logements du scénario', people: 'Population équivalente approximative',
    resultNow: 'Le scénario tient dans la marge actuelle.', resultInvestment: 'Le scénario exige les actions identifiées.', resultNo: 'Le scénario dépasse même la capacité conditionnée.', blockers: 'Limites activées', noBlockers: 'Aucune limite structurelle activée.',
    matrixTitle: 'Chaîne de décision Monitor 9.0', matrixText: 'L’application ne décide pas qui peut vivre dans un lieu. Elle détermine les infrastructures et ressources nécessaires pour accueillir des logements sans dégrader les services ni l’environnement.',
    employmentNote: 'Le chômage ne sert jamais à exclure une population. Il est analysé avec les postes vacants, les salaires, la structure productive, la formation et l’accessibilité au logement.', compareTitle: 'Comparaison territoriale démonstrative', municipality: 'Commune', status: 'État', critical: 'Limite principale', open: 'Ouvrir',
    formulaTitle: 'Règle de calcul', formulaText: 'L’indice général est une moyenne pondérée, mais la capacité finale est fixée par la plus faible marge entre eau, énergie, assainissement, services, mobilité, foncier, environnement et saisonnalité.', sourceTitle: 'Registre des preuves', sourceText: 'Chaque indicateur conserve sa source, sa date, son échelle, sa méthode, sa couverture, ses divergences et son niveau de confiance.', privacyTitle: 'Séparation des données', privacyText: 'L’identité et le besoin du citoyen sont séparés du diagnostic territorial. Le panneau public ne montre que des agrégats anonymisés.', register: 'Enregistrer un besoin de logement',
  },
  ar: {
    demoTitle: 'بيانات تجريبية — وليست تشخيصًا رسميًا', demoText: 'تتحقق هذه النسخة من البنية والحساب وتجربة الاستخدام. وستُستبدل القيم بمصادر موثقة وسلاسل تاريخية وأجهزة استشعار وبيانات إدارية قابلة للتتبع.',
    choose: 'اختر بلدية أو منطقة تجريبية', index: 'مؤشر IMCAH', current: 'القدرة الفورية المقدرة', conditioned: 'القدرة المشروطة', coverage: 'تغطية البيانات', homes: 'مساكن إضافية',
    statusAvailable: 'قدرة متاحة', statusConditioned: 'قدرة مشروطة', statusLimited: 'قدرة محدودة', overview: 'التشخيص', simulator: 'المحاكي', traceability: 'التتبع', methodology: 'منهج Monitor',
    score: 'المؤشر', immediate: 'الآن', afterAction: 'بعد الإجراءات', bottleneck: 'عنق الزجاجة', requiredAction: 'الإجراء المطلوب', dataQuality: 'جودة البيانات', sources: 'مصادر متقاطعة',
    simulateTitle: 'محاكاة مساكن جديدة', simulateText: 'اختر عدد المساكن المراد إضافتها. يتحقق النظام من كل حد مادي وخدمي.', requested: 'مساكن السيناريو', people: 'عدد السكان المكافئ التقريبي', resultNow: 'السيناريو يقع ضمن الهامش الحالي.', resultInvestment: 'السيناريو ممكن فقط بعد تنفيذ الإجراءات المحددة.', resultNo: 'السيناريو يتجاوز حتى القدرة المشروطة.', blockers: 'الحدود المفعلة', noBlockers: 'لا توجد حدود هيكلية مفعلة.',
    matrixTitle: 'سلسلة قرار Monitor 9.0', matrixText: 'لا يقرر التطبيق من يمكنه العيش في مكان ما، بل يحدد البنية التحتية والموارد اللازمة لاستيعاب السكن دون الإضرار بالخدمات أو البيئة.', employmentNote: 'لا تُستخدم البطالة أبدًا لاستبعاد السكان، بل تُحلل مع الوظائف والأجور والاقتصاد والتدريب والقدرة على تحمل تكاليف السكن.', compareTitle: 'مقارنة إقليمية تجريبية', municipality: 'البلدية', status: 'الحالة', critical: 'الحد الرئيسي', open: 'فتح التحليل',
    formulaTitle: 'قاعدة الحساب', formulaText: 'المؤشر العام متوسط مرجح، لكن القدرة النهائية يحددها أصغر هامش بين المياه والطاقة والصرف والخدمات والتنقل والأرض والبيئة والموسمية.', sourceTitle: 'سجل الأدلة', sourceText: 'يحتفظ كل مؤشر بالمصدر والتاريخ والنطاق والمنهج والتغطية والتعارضات ودرجة الثقة.', privacyTitle: 'فصل البيانات', privacyText: 'تُفصل هوية المواطن واحتياجه السكني عن التشخيص الإقليمي. لا تعرض اللوحة العامة سوى بيانات مجمعة ومجهولة.', register: 'تسجيل الحاجة إلى السكن',
  },
} as const;

function formatNumber(value: number, language: string) {
  const locale = language === 'es' ? 'es-ES' : language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar' : 'en-GB';
  return new Intl.NumberFormat(locale).format(value);
}

function statusClasses(status: 'available' | 'conditioned' | 'limited') {
  if (status === 'available') return 'border-emerald-200 bg-emerald-50 text-emerald-800';
  if (status === 'conditioned') return 'border-amber-200 bg-amber-50 text-amber-800';
  return 'border-rose-200 bg-rose-50 text-rose-800';
}

function qualityLabel(quality: DataQuality, language: keyof typeof COPY) {
  const labels = {
    es: { high: 'Alta', medium: 'Media', low: 'Baja' },
    en: { high: 'High', medium: 'Medium', low: 'Low' },
    fr: { high: 'Haute', medium: 'Moyenne', low: 'Faible' },
    ar: { high: 'مرتفعة', medium: 'متوسطة', low: 'منخفضة' },
  } as const;
  return labels[language][quality];
}

function CapacityMetric({ icon: Icon, label, value, helper }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; helper?: string }) {
  return (
    <Card className="border-none shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-bold text-primary">{value}</p>
            {helper && <p className="mt-1 text-xs text-muted-foreground">{helper}</p>}
          </div>
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Icon className="h-5 w-5" /></div>
        </div>
      </CardContent>
    </Card>
  );
}

function DomainCard({ domain, language, copy }: { domain: CapacityDomain; language: keyof typeof COPY; copy: (typeof COPY)[keyof typeof COPY] }) {
  const Icon = ICONS[domain.key];
  return (
    <Card className="overflow-hidden border-border/80 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary"><Icon className="h-5 w-5" /></div>
            <div>
              <CardTitle className="text-base">{DOMAIN_LABELS[domain.key]}</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">Peso metodológico: {domain.weight}%</p>
            </div>
          </div>
          <Badge variant="outline" className="font-bold">{domain.score}/100</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={domain.score} className="h-2" />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/60 p-3">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{copy.immediate}</p>
            <p className="mt-1 font-bold text-primary">{formatNumber(domain.currentHousingCapacity, language)} <span className="text-xs font-normal">{copy.homes}</span></p>
          </div>
          <div className="rounded-lg bg-muted/60 p-3">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{copy.afterAction}</p>
            <p className="mt-1 font-bold text-primary">{formatNumber(domain.conditionedHousingCapacity, language)} <span className="text-xs font-normal">{copy.homes}</span></p>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">{copy.bottleneck}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{domain.bottleneck}</p>
        </div>
        <div className="rounded-lg border border-accent/30 bg-accent/5 p-3">
          <p className="text-xs font-bold text-primary">{copy.requiredAction}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{domain.requiredAction}</p>
        </div>
        <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
          <span>{copy.dataQuality}: <strong>{qualityLabel(domain.dataQuality, language)}</strong></span>
          <span>{domain.sourceCount} {copy.sources}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function CapacityExplorer() {
  const { language } = useTranslation();
  const lang = language as keyof typeof COPY;
  const c = COPY[lang] ?? COPY.es;
  const [municipalityId, setMunicipalityId] = useState('aguilas');
  const [requestedHomes, setRequestedHomes] = useState(1000);

  const municipality = useMemo(
    () => MUNICIPALITY_CAPACITY_DATA.find((item) => item.id === municipalityId) ?? MUNICIPALITY_CAPACITY_DATA[0],
    [municipalityId],
  );
  const index = calculateCapacityIndex(municipality.domains);
  const currentCapacity = calculateCurrentCapacity(municipality.domains);
  const conditionedCapacity = calculateConditionedCapacity(municipality.domains);
  const status = getCapacityStatus(index, municipality.domains);
  const simulation = simulateHousingScenario(municipality, requestedHomes);
  const criticalDomain = [...municipality.domains].sort((a, b) => a.currentHousingCapacity - b.currentHousingCapacity)[0];

  const statusText = status === 'available' ? c.statusAvailable : status === 'conditioned' ? c.statusConditioned : c.statusLimited;

  return (
    <div className="space-y-10">
      <Alert className="border-amber-300 bg-amber-50 text-amber-950">
        <Info className="h-5 w-5" />
        <AlertTitle>{c.demoTitle}</AlertTitle>
        <AlertDescription>{c.demoText}</AlertDescription>
      </Alert>

      <Card className="overflow-hidden border-none bg-primary text-primary-foreground shadow-lg">
        <CardContent className="p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <Badge className="mb-4 border-white/20 bg-white/10 text-white hover:bg-white/10">{municipality.pilotLabel}</Badge>
              <h2 className="text-3xl font-bold">{municipality.name}</h2>
              <p className="mt-2 text-sm text-white/75">{municipality.province} · {municipality.autonomousCommunity}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Badge variant="outline" className={`border px-3 py-1.5 ${statusClasses(status)}`}>{statusText}</Badge>
                <Badge variant="outline" className="border-white/20 bg-white/10 px-3 py-1.5 text-white">{municipality.lastUpdate}</Badge>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">{c.choose}</label>
              <Select value={municipalityId} onValueChange={setMunicipalityId}>
                <SelectTrigger className="h-12 border-white/20 bg-white text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MUNICIPALITY_CAPACITY_DATA.map((item) => (
                    <SelectItem key={item.id} value={item.id}>{item.name} · {item.province}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <CapacityMetric icon={Gauge} label={c.index} value={`${index}/100`} helper={statusText} />
        <CapacityMetric icon={Building2} label={c.current} value={formatNumber(currentCapacity, language)} helper={c.homes} />
        <CapacityMetric icon={Network} label={c.conditioned} value={formatNumber(conditionedCapacity, language)} helper={c.homes} />
        <CapacityMetric icon={Database} label={c.coverage} value={`${municipality.dataCoverage}%`} helper="Fuentes pendientes de integración" />
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid h-auto w-full grid-cols-2 gap-1 p-1 md:grid-cols-4">
          <TabsTrigger value="overview" className="py-3"><BarChart3 className="mr-2 h-4 w-4" />{c.overview}</TabsTrigger>
          <TabsTrigger value="simulator" className="py-3"><Activity className="mr-2 h-4 w-4" />{c.simulator}</TabsTrigger>
          <TabsTrigger value="traceability" className="py-3"><ShieldCheck className="mr-2 h-4 w-4" />{c.traceability}</TabsTrigger>
          <TabsTrigger value="methodology" className="py-3"><Network className="mr-2 h-4 w-4" />{c.methodology}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-2">
            {municipality.domains.map((domain) => <DomainCard key={domain.key} domain={domain} language={lang} copy={c} />)}
          </div>
          <Alert className="border-primary/25 bg-primary/5">
            <Users className="h-5 w-5 text-primary" />
            <AlertTitle>Lectura social del empleo</AlertTitle>
            <AlertDescription>{c.employmentNote}</AlertDescription>
          </Alert>
        </TabsContent>

        <TabsContent value="simulator" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{c.simulateTitle}</CardTitle>
              <p className="text-sm text-muted-foreground">{c.simulateText}</p>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.requested}</p>
                    <p className="text-3xl font-bold text-primary">{formatNumber(requestedHomes, language)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.people}</p>
                    <p className="text-xl font-bold">{formatNumber(simulation.people, language)}</p>
                  </div>
                </div>
                <Slider value={[requestedHomes]} onValueChange={(value) => setRequestedHomes(value[0])} min={100} max={8000} step={100} />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>100</span><span>8.000</span></div>
              </div>

              <div className={`rounded-xl border p-5 ${simulation.state === 'viable-now' ? 'border-emerald-200 bg-emerald-50' : simulation.state === 'viable-with-investment' ? 'border-amber-200 bg-amber-50' : 'border-rose-200 bg-rose-50'}`}>
                <div className="flex gap-3">
                  {simulation.state === 'viable-now' ? <CheckCircle2 className="h-6 w-6 text-emerald-700" /> : <AlertTriangle className={`h-6 w-6 ${simulation.state === 'viable-with-investment' ? 'text-amber-700' : 'text-rose-700'}`} />}
                  <div>
                    <p className="font-bold">{simulation.state === 'viable-now' ? c.resultNow : simulation.state === 'viable-with-investment' ? c.resultInvestment : c.resultNo}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{c.blockers}: {simulation.currentBlockers.length ? simulation.currentBlockers.map((item) => DOMAIN_SHORT_LABELS[item.key]).join(', ') : c.noBlockers}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {municipality.domains.filter((domain) => ['water', 'energy', 'sanitation', 'publicServices', 'mobility', 'housingLand', 'environment', 'seasonality'].includes(domain.key)).map((domain) => {
                  const currentPct = Math.min(100, Math.round((domain.currentHousingCapacity / requestedHomes) * 100));
                  const enough = domain.currentHousingCapacity >= requestedHomes;
                  return (
                    <div key={domain.key} className="rounded-xl border p-4">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold">{DOMAIN_SHORT_LABELS[domain.key]}</span>
                        <Badge variant="outline" className={enough ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}>{currentPct}%</Badge>
                      </div>
                      <Progress value={currentPct} className="h-2" />
                      {!enough && <p className="mt-3 text-xs text-muted-foreground">{domain.requiredAction}</p>}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="traceability" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{c.sourceTitle}</CardTitle><p className="text-sm text-muted-foreground">{c.sourceText}</p></CardHeader>
            <CardContent className="space-y-3">
              {municipality.domains.map((domain) => (
                <div key={domain.key} className="grid gap-3 rounded-xl border p-4 md:grid-cols-[1fr_130px_150px_140px] md:items-center">
                  <div className="flex items-center gap-3"><Database className="h-4 w-4 text-primary" /><span className="font-semibold">{DOMAIN_LABELS[domain.key]}</span></div>
                  <span className="text-sm">{domain.sourceCount} {c.sources}</span>
                  <span className="text-sm">{c.dataQuality}: {qualityLabel(domain.dataQuality, lang)}</span>
                  <Badge variant="outline" className="w-fit">{municipality.lastUpdate}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>{c.privacyTitle}</CardTitle></CardHeader>
            <CardContent><p className="text-sm leading-relaxed text-muted-foreground">{c.privacyText}</p></CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{c.matrixTitle}</CardTitle><p className="text-sm text-muted-foreground">{c.matrixText}</p></CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-6">
                {[
                  [Users, 'Demanda ciudadana'], [MapPinned, 'Capacidad territorial'], [LandPlot, 'Suelo viable'], [Network, 'Infraestructura'], [Building2, 'Vivienda ejecutable'], [Activity, 'Seguimiento real'],
                ].map(([Icon, label], index) => {
                  const StepIcon = Icon as React.ComponentType<{ className?: string }>;
                  return (
                    <div key={String(label)} className="relative rounded-xl border bg-card p-4 text-center">
                      <StepIcon className="mx-auto h-6 w-6 text-primary" />
                      <p className="mt-3 text-xs font-bold">{String(label)}</p>
                      {index < 5 && <ArrowRight className="absolute -right-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground md:block" />}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-5 md:grid-cols-2">
            <Card><CardHeader><CardTitle>{c.formulaTitle}</CardTitle></CardHeader><CardContent><p className="text-sm leading-relaxed text-muted-foreground">{c.formulaText}</p></CardContent></Card>
            <Card><CardHeader><CardTitle>Blindaje estructural</CardTitle></CardHeader><CardContent><ul className="space-y-3 text-sm text-muted-foreground"><li className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Datos con fuente, fecha y confianza.</li><li className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />El límite físico prevalece sobre el promedio.</li><li className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Escenarios públicos, reproducibles y auditables.</li><li className="flex gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Separación entre evaluación territorial y derechos personales.</li></ul></CardContent></Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="border-none bg-slate-950 text-white">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Monitor Vivienda + Monitor Suelos</p>
              <h3 className="mt-2 text-2xl font-bold">La demanda ciudadana se contrasta con la capacidad real del territorio.</h3>
              <p className="mt-2 max-w-3xl text-sm text-white/70">Límite principal del escenario seleccionado: <strong className="text-white">{DOMAIN_LABELS[criticalDomain.key]}</strong>.</p>
            </div>
            <Button asChild size="lg" className="shrink-0 rounded-full bg-accent text-white hover:bg-accent/90"><Link href="/registro">{c.register}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>{c.compareTitle}</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead><tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground"><th className="px-3 py-3">{c.municipality}</th><th className="px-3 py-3">{c.index}</th><th className="px-3 py-3">{c.current}</th><th className="px-3 py-3">{c.conditioned}</th><th className="px-3 py-3">{c.critical}</th><th className="px-3 py-3"></th></tr></thead>
            <tbody>
              {MUNICIPALITY_CAPACITY_DATA.map((item) => {
                const itemIndex = calculateCapacityIndex(item.domains);
                const itemCritical = [...item.domains].sort((a, b) => a.currentHousingCapacity - b.currentHousingCapacity)[0];
                return (
                  <tr key={item.id} className={`border-b last:border-0 ${item.id === municipality.id ? 'bg-primary/5' : ''}`}>
                    <td className="px-3 py-4 font-semibold">{item.name}</td><td className="px-3 py-4">{itemIndex}/100</td><td className="px-3 py-4">{formatNumber(calculateCurrentCapacity(item.domains), language)}</td><td className="px-3 py-4">{formatNumber(calculateConditionedCapacity(item.domains), language)}</td><td className="px-3 py-4">{DOMAIN_SHORT_LABELS[itemCritical.key]}</td><td className="px-3 py-4 text-right"><Button variant="ghost" size="sm" onClick={() => { setMunicipalityId(item.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{c.open}</Button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
