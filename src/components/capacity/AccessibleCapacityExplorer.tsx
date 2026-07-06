"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  CircleHelp,
  Database,
  Droplets,
  Ear,
  Eye,
  HeartPulse,
  LandPlot,
  Leaf,
  MapPinned,
  Route,
  Settings2,
  SunMedium,
  Users,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from '@/context/language-context';
import {
  calculateConditionedCapacity,
  calculateCurrentCapacity,
  getCapacityStatus,
  MUNICIPALITY_CAPACITY_DATA,
  simulateHousingScenario,
  type CapacityDomain,
  type CapacityDomainKey,
} from '@/lib/capacity-data';
import { CapacityExplorer } from './CapacityExplorer';

const ICONS: Record<CapacityDomainKey, React.ComponentType<{ className?: string }>> = {
  water: Droplets,
  energy: Zap,
  sanitation: Waves,
  publicServices: HeartPulse,
  mobility: Route,
  employment: Users,
  housingLand: LandPlot,
  environment: Leaf,
  municipalFinance: Building2,
  seasonality: SunMedium,
};

const EASY_COPY = {
  es: {
    easy: 'Lectura fácil',
    technical: 'Detalle técnico',
    easyHelp: 'Empieza aquí. La información principal está explicada sin fórmulas ni palabras técnicas.',
    technicalHelp: 'Índices, cálculos, fuentes, ponderaciones y metodología completa.',
    listen: 'Escuchar resumen',
    stop: 'Detener audio',
    demoTitle: 'Ejemplo de funcionamiento',
    demoText: 'Los datos todavía son demostrativos. Sirven para probar cómo se explicará la información real cuando se conecten las fuentes oficiales y los sensores.',
    choose: '¿Qué municipio quieres consultar?',
    plainTitle: 'En pocas palabras',
    canGrow: '¿Puede esta zona recibir más viviendas?',
    available: 'Sí. Tiene margen para crecer.',
    conditioned: 'Sí, pero antes necesita mejoras.',
    limited: 'Ahora mismo tiene límites importantes.',
    today: 'Viviendas que podría acoger hoy',
    after: 'Viviendas que podría acoger tras mejorar servicios',
    confidence: '¿Cuánto sabemos?',
    confidenceHigh: 'Información bastante completa',
    confidenceMedium: 'Información parcial: faltan datos',
    confidenceLow: 'Información insuficiente todavía',
    mainIssue: 'Lo primero que hay que resolver',
    mainIssueText: 'Este es el recurso que antes limita el crecimiento de vivienda.',
    resourcesTitle: '¿Cómo está cada recurso?',
    resourcesText: 'No necesitas entender índices. Cada tarjeta dice si está bien, necesita atención o limita el crecimiento.',
    good: 'Bien',
    attention: 'Necesita atención',
    limit: 'Límite importante',
    goodReason: 'En este modelo tiene margen suficiente para el crecimiento analizado.',
    attentionReason: 'Puede funcionar, pero necesita seguimiento y alguna mejora.',
    limitReason: 'Reduce el número de viviendas que la zona puede acoger con seguridad.',
    goodAction: 'Mantener el servicio y vigilar su evolución.',
    attentionAction: 'Revisar su capacidad y planificar mejoras antes de crecer más.',
    limitAction: 'Reforzar este recurso antes de autorizar más viviendas.',
    whatHappens: 'Qué significa',
    whatToDo: 'Qué habría que hacer',
    simulatorTitle: 'Prueba un número de viviendas',
    simulatorText: 'Escribe o pulsa una cifra. Monitor comprueba si los recursos actuales podrían soportarla.',
    homes: 'viviendas',
    people: 'personas aproximadamente',
    resultNow: 'Sí. Este número cabe dentro del margen actual del modelo.',
    resultInvestment: 'Podría caber, pero primero habría que mejorar algunos recursos y servicios.',
    resultNo: 'No cabe en este modelo, ni siquiera con las mejoras previstas.',
    limits: 'Lo que lo impide ahora',
    none: 'No aparece ningún límite principal.',
    compareTitle: 'Comparar lugares',
    compareText: 'Mira de forma rápida cuánto margen tiene cada municipio y cuál es su principal problema.',
    currentMargin: 'Margen actual',
    mainLimit: 'Principal límite',
    open: 'Ver este lugar',
    technicalNote: 'Los datos técnicos no desaparecen. Están disponibles en “Detalle técnico” para profesionales, administraciones y auditorías.',
    register: 'Registrar mi necesidad de vivienda',
    selected: 'Lugar seleccionado',
    noColor: 'El estado se explica siempre con palabras e iconos. El color solo sirve como apoyo visual.',
    questions: {
      water: '¿Hay agua suficiente?',
      energy: '¿Hay electricidad suficiente?',
      sanitation: '¿La red de saneamiento puede atender más viviendas?',
      publicServices: '¿Hay médicos, colegios y servicios públicos suficientes?',
      mobility: '¿Es fácil moverse y llegar a los servicios?',
      employment: '¿Hay empleo y salarios compatibles con la vivienda?',
      housingLand: '¿Hay suelo o viviendas que se puedan utilizar?',
      environment: '¿Se puede crecer sin aumentar riesgos ambientales?',
      municipalFinance: '¿Puede el ayuntamiento mantener los nuevos servicios?',
      seasonality: '¿Qué ocurre en verano y en los meses con más población?',
    },
    names: {
      water: 'Agua', energy: 'Energía', sanitation: 'Saneamiento', publicServices: 'Servicios públicos', mobility: 'Movilidad', employment: 'Empleo', housingLand: 'Suelo y vivienda', environment: 'Medio ambiente y riesgos', municipalFinance: 'Economía municipal', seasonality: 'Población estacional',
    },
  },
  en: {
    easy: 'Easy reading', technical: 'Technical detail', easyHelp: 'Start here. The main information is explained without formulas or technical terms.', technicalHelp: 'Indexes, calculations, sources, weightings and full methodology.', listen: 'Listen to summary', stop: 'Stop audio', demoTitle: 'Demonstration', demoText: 'The data is still illustrative. It shows how real information will be explained when official sources and sensors are connected.', choose: 'Which municipality do you want to check?', plainTitle: 'In plain words', canGrow: 'Can this area receive more homes?', available: 'Yes. It has room to grow.', conditioned: 'Yes, but it needs improvements first.', limited: 'It currently has important limits.', today: 'Homes it could receive today', after: 'Homes after improving services', confidence: 'How much do we know?', confidenceHigh: 'Information is fairly complete', confidenceMedium: 'Partial information: data is missing', confidenceLow: 'Not enough information yet', mainIssue: 'The first issue to solve', mainIssueText: 'This is the resource that limits housing growth first.', resourcesTitle: 'How is each resource doing?', resourcesText: 'You do not need to understand indexes. Each card says whether it is fine, needs attention or limits growth.', good: 'Fine', attention: 'Needs attention', limit: 'Important limit', goodReason: 'In this model it has enough margin for the analysed growth.', attentionReason: 'It can work, but it needs monitoring and improvements.', limitReason: 'It reduces the number of homes the area can safely receive.', goodAction: 'Maintain the service and monitor its evolution.', attentionAction: 'Review capacity and plan improvements before further growth.', limitAction: 'Strengthen this resource before approving more homes.', whatHappens: 'What this means', whatToDo: 'What should be done', simulatorTitle: 'Try a number of homes', simulatorText: 'Enter or select a number. Monitor checks whether current resources could support it.', homes: 'homes', people: 'people approximately', resultNow: 'Yes. This number fits within the current model margin.', resultInvestment: 'It may fit, but some resources and services must be improved first.', resultNo: 'It does not fit in this model, even with the planned improvements.', limits: 'What prevents it now', none: 'No main limit appears.', compareTitle: 'Compare places', compareText: 'Quickly see how much margin each municipality has and its main problem.', currentMargin: 'Current margin', mainLimit: 'Main limit', open: 'View this place', technicalNote: 'Technical data does not disappear. It remains available in “Technical detail” for professionals, public bodies and audits.', register: 'Register my housing need', selected: 'Selected place', noColor: 'Status is always explained with words and icons. Colour is only a visual aid.',
    questions: { water: 'Is there enough water?', energy: 'Is there enough electricity?', sanitation: 'Can the sewer system serve more homes?', publicServices: 'Are there enough doctors, schools and public services?', mobility: 'Is it easy to travel and reach services?', employment: 'Are jobs and wages compatible with housing costs?', housingLand: 'Is there land or housing that can be used?', environment: 'Can growth occur without increasing environmental risks?', municipalFinance: 'Can the municipality maintain the new services?', seasonality: 'What happens during peak population periods?' },
    names: { water: 'Water', energy: 'Energy', sanitation: 'Sanitation', publicServices: 'Public services', mobility: 'Mobility', employment: 'Employment', housingLand: 'Land and housing', environment: 'Environment and risks', municipalFinance: 'Municipal finances', seasonality: 'Seasonal population' },
  },
  fr: {
    easy: 'Lecture facile', technical: 'Détail technique', easyHelp: 'Commencez ici. Les informations principales sont expliquées sans formules ni termes techniques.', technicalHelp: 'Indices, calculs, sources, pondérations et méthode complète.', listen: 'Écouter le résumé', stop: 'Arrêter l’audio', demoTitle: 'Démonstration', demoText: 'Les données sont encore illustratives. Elles montrent comment les informations réelles seront expliquées après connexion aux sources officielles et aux capteurs.', choose: 'Quelle commune souhaitez-vous consulter ?', plainTitle: 'En mots simples', canGrow: 'Cette zone peut-elle accueillir plus de logements ?', available: 'Oui. Elle dispose d’une marge de croissance.', conditioned: 'Oui, mais des améliorations sont nécessaires.', limited: 'Elle présente actuellement des limites importantes.', today: 'Logements qu’elle pourrait accueillir aujourd’hui', after: 'Logements après amélioration des services', confidence: 'Que savons-nous ?', confidenceHigh: 'Informations assez complètes', confidenceMedium: 'Informations partielles : des données manquent', confidenceLow: 'Informations encore insuffisantes', mainIssue: 'Le premier problème à résoudre', mainIssueText: 'C’est la ressource qui limite en premier la croissance du logement.', resourcesTitle: 'État de chaque ressource', resourcesText: 'Il n’est pas nécessaire de comprendre les indices. Chaque carte indique si la situation est bonne, à surveiller ou limitante.', good: 'Bien', attention: 'À surveiller', limit: 'Limite importante', goodReason: 'Dans ce modèle, la marge est suffisante pour la croissance analysée.', attentionReason: 'Le système peut fonctionner, mais il faut le surveiller et l’améliorer.', limitReason: 'Il réduit le nombre de logements que la zone peut accueillir en sécurité.', goodAction: 'Maintenir le service et suivre son évolution.', attentionAction: 'Vérifier la capacité et programmer des améliorations avant de croître davantage.', limitAction: 'Renforcer cette ressource avant d’autoriser plus de logements.', whatHappens: 'Ce que cela signifie', whatToDo: 'Ce qu’il faudrait faire', simulatorTitle: 'Tester un nombre de logements', simulatorText: 'Saisissez ou choisissez un nombre. Monitor vérifie si les ressources actuelles pourraient le supporter.', homes: 'logements', people: 'personnes environ', resultNow: 'Oui. Ce nombre tient dans la marge actuelle du modèle.', resultInvestment: 'Cela pourrait être possible, mais certaines ressources doivent d’abord être améliorées.', resultNo: 'Cela ne tient pas dans ce modèle, même avec les améliorations prévues.', limits: 'Ce qui bloque actuellement', none: 'Aucune limite principale détectée.', compareTitle: 'Comparer les lieux', compareText: 'Voyez rapidement la marge de chaque commune et son principal problème.', currentMargin: 'Marge actuelle', mainLimit: 'Limite principale', open: 'Voir ce lieu', technicalNote: 'Les données techniques restent disponibles dans « Détail technique » pour les professionnels, les administrations et les audits.', register: 'Enregistrer mon besoin de logement', selected: 'Lieu sélectionné', noColor: 'L’état est toujours expliqué avec des mots et des icônes. La couleur n’est qu’un support visuel.',
    questions: { water: 'Y a-t-il assez d’eau ?', energy: 'Y a-t-il assez d’électricité ?', sanitation: 'Le réseau d’assainissement peut-il servir plus de logements ?', publicServices: 'Y a-t-il assez de médecins, d’écoles et de services publics ?', mobility: 'Est-il facile de se déplacer et d’accéder aux services ?', employment: 'Les emplois et les salaires sont-ils compatibles avec le logement ?', housingLand: 'Existe-t-il des terrains ou logements utilisables ?', environment: 'Peut-on croître sans augmenter les risques environnementaux ?', municipalFinance: 'La commune peut-elle entretenir les nouveaux services ?', seasonality: 'Que se passe-t-il pendant les périodes de forte population ?' },
    names: { water: 'Eau', energy: 'Énergie', sanitation: 'Assainissement', publicServices: 'Services publics', mobility: 'Mobilité', employment: 'Emploi', housingLand: 'Foncier et logement', environment: 'Environnement et risques', municipalFinance: 'Finances communales', seasonality: 'Population saisonnière' },
  },
  ar: {
    easy: 'قراءة سهلة', technical: 'التفاصيل التقنية', easyHelp: 'ابدأ من هنا. تُشرح المعلومات الأساسية من دون معادلات أو مصطلحات تقنية.', technicalHelp: 'المؤشرات والحسابات والمصادر والأوزان والمنهجية الكاملة.', listen: 'الاستماع إلى الملخص', stop: 'إيقاف الصوت', demoTitle: 'نسخة توضيحية', demoText: 'البيانات ما زالت تجريبية. وهي توضح كيف ستُعرض المعلومات الحقيقية بعد ربط المصادر الرسمية وأجهزة الاستشعار.', choose: 'أي بلدية تريد الاطلاع عليها؟', plainTitle: 'بكلمات بسيطة', canGrow: 'هل تستطيع هذه المنطقة استقبال مساكن إضافية؟', available: 'نعم، لديها هامش للنمو.', conditioned: 'نعم، لكن يجب تحسين بعض الخدمات أولًا.', limited: 'توجد حاليًا قيود مهمة.', today: 'عدد المساكن الممكن استقبالها الآن', after: 'عدد المساكن بعد تحسين الخدمات', confidence: 'ما مقدار المعلومات المتوفرة؟', confidenceHigh: 'المعلومات شبه مكتملة', confidenceMedium: 'المعلومات جزئية وبعض البيانات ناقصة', confidenceLow: 'المعلومات غير كافية بعد', mainIssue: 'أول مشكلة يجب حلها', mainIssueText: 'هذا هو المورد الذي يحد نمو السكن أولًا.', resourcesTitle: 'ما حالة كل مورد؟', resourcesText: 'لا تحتاج إلى فهم المؤشرات. توضح كل بطاقة إن كانت الحالة جيدة أو تحتاج إلى اهتمام أو تحد من النمو.', good: 'جيد', attention: 'يحتاج إلى اهتمام', limit: 'قيد مهم', goodReason: 'لديه هامش كافٍ للنمو الذي يحلله هذا النموذج.', attentionReason: 'يمكنه العمل، لكنه يحتاج إلى متابعة وتحسين.', limitReason: 'يقلل عدد المساكن التي يمكن للمنطقة استقبالها بأمان.', goodAction: 'الحفاظ على الخدمة ومتابعة تطورها.', attentionAction: 'مراجعة القدرة والتخطيط للتحسين قبل مزيد من النمو.', limitAction: 'تعزيز هذا المورد قبل السماح بمساكن إضافية.', whatHappens: 'ماذا يعني ذلك؟', whatToDo: 'ما الذي يجب فعله؟', simulatorTitle: 'جرّب عددًا من المساكن', simulatorText: 'اكتب أو اختر رقمًا. يتحقق Monitor مما إذا كانت الموارد الحالية تستطيع تحمله.', homes: 'مساكن', people: 'شخصًا تقريبًا', resultNow: 'نعم، هذا العدد يقع ضمن الهامش الحالي للنموذج.', resultInvestment: 'قد يكون ممكنًا، لكن يجب تحسين بعض الموارد والخدمات أولًا.', resultNo: 'هذا العدد غير ممكن في النموذج حتى مع التحسينات المتوقعة.', limits: 'ما الذي يمنعه الآن؟', none: 'لا يظهر قيد رئيسي.', compareTitle: 'مقارنة الأماكن', compareText: 'اعرف بسرعة هامش كل بلدية ومشكلتها الرئيسية.', currentMargin: 'الهامش الحالي', mainLimit: 'القيد الرئيسي', open: 'عرض هذا المكان', technicalNote: 'لا تختفي البيانات التقنية. تبقى متاحة في «التفاصيل التقنية» للمهنيين والإدارات والتدقيق.', register: 'تسجيل حاجتي إلى السكن', selected: 'المكان المختار', noColor: 'تُشرح الحالة دائمًا بالكلمات والرموز، واللون مجرد دعم بصري.',
    questions: { water: 'هل توجد مياه كافية؟', energy: 'هل توجد كهرباء كافية؟', sanitation: 'هل تستطيع شبكة الصرف خدمة مساكن إضافية؟', publicServices: 'هل توجد خدمات صحية ومدارس وخدمات عامة كافية؟', mobility: 'هل يسهل التنقل والوصول إلى الخدمات؟', employment: 'هل تتناسب الوظائف والأجور مع تكاليف السكن؟', housingLand: 'هل توجد أراضٍ أو مساكن قابلة للاستخدام؟', environment: 'هل يمكن النمو دون زيادة المخاطر البيئية؟', municipalFinance: 'هل تستطيع البلدية الحفاظ على الخدمات الجديدة؟', seasonality: 'ماذا يحدث في فترات زيادة السكان؟' },
    names: { water: 'المياه', energy: 'الطاقة', sanitation: 'الصرف الصحي', publicServices: 'الخدمات العامة', mobility: 'التنقل', employment: 'العمل', housingLand: 'الأرض والسكن', environment: 'البيئة والمخاطر', municipalFinance: 'مالية البلدية', seasonality: 'السكان الموسميون' },
  },
} as const;

type Language = keyof typeof EASY_COPY;
type PlainStatus = 'good' | 'attention' | 'limit';

function formatNumber(value: number, language: string) {
  const locale = language === 'es' ? 'es-ES' : language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar' : 'en-GB';
  return new Intl.NumberFormat(locale).format(value);
}

function plainStatus(score: number): PlainStatus {
  if (score >= 65) return 'good';
  if (score >= 50) return 'attention';
  return 'limit';
}

function statusStyle(status: PlainStatus) {
  if (status === 'good') return 'border-emerald-300 bg-emerald-50 text-emerald-950';
  if (status === 'attention') return 'border-amber-300 bg-amber-50 text-amber-950';
  return 'border-rose-300 bg-rose-50 text-rose-950';
}

function StatusIcon({ status, className = 'h-6 w-6' }: { status: PlainStatus; className?: string }) {
  if (status === 'good') return <CheckCircle2 className={`${className} text-emerald-700`} aria-hidden="true" />;
  return <AlertTriangle className={`${className} ${status === 'attention' ? 'text-amber-700' : 'text-rose-700'}`} aria-hidden="true" />;
}

function SimpleResourceCard({ domain, language }: { domain: CapacityDomain; language: Language }) {
  const c = EASY_COPY[language];
  const status = plainStatus(domain.score);
  const Icon = ICONS[domain.key];
  const statusLabel = status === 'good' ? c.good : status === 'attention' ? c.attention : c.limit;
  const reason = status === 'good' ? c.goodReason : status === 'attention' ? c.attentionReason : c.limitReason;
  const action = status === 'good' ? c.goodAction : status === 'attention' ? c.attentionAction : c.limitAction;

  return (
    <Card className="overflow-hidden border-2 shadow-sm">
      <CardHeader className="space-y-4 pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary"><Icon className="h-6 w-6" aria-hidden="true" /></div>
            <div>
              <p className="text-base font-bold text-primary">{c.names[domain.key]}</p>
              <CardTitle className="mt-1 text-xl leading-snug">{c.questions[domain.key]}</CardTitle>
            </div>
          </div>
          <Badge variant="outline" className={`shrink-0 border px-3 py-1.5 text-sm font-bold ${statusStyle(status)}`}>
            <StatusIcon status={status} className="mr-1.5 inline h-4 w-4" />{statusLabel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-base leading-relaxed">
        <div>
          <p className="font-bold">{c.whatHappens}</p>
          <p className="mt-1 text-muted-foreground">{reason}</p>
        </div>
        <div className="rounded-xl bg-muted/60 p-4">
          <p className="font-bold text-primary">{c.whatToDo}</p>
          <p className="mt-1 text-muted-foreground">{action}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function AccessibleCapacityExplorer() {
  const { language } = useTranslation();
  const lang = (language in EASY_COPY ? language : 'es') as Language;
  const c = EASY_COPY[lang];
  const [mode, setMode] = useState<'easy' | 'technical'>('easy');
  const [municipalityId, setMunicipalityId] = useState('aguilas');
  const [requestedHomes, setRequestedHomes] = useState(1000);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const municipality = useMemo(
    () => MUNICIPALITY_CAPACITY_DATA.find((item) => item.id === municipalityId) ?? MUNICIPALITY_CAPACITY_DATA[0],
    [municipalityId],
  );
  const currentCapacity = calculateCurrentCapacity(municipality.domains);
  const conditionedCapacity = calculateConditionedCapacity(municipality.domains);
  const technicalStatus = getCapacityStatus(
    Math.round(municipality.domains.reduce((sum, item) => sum + item.score * item.weight, 0) / municipality.domains.reduce((sum, item) => sum + item.weight, 0)),
    municipality.domains,
  );
  const criticalDomain = [...municipality.domains].sort((a, b) => a.currentHousingCapacity - b.currentHousingCapacity)[0];
  const simulation = simulateHousingScenario(municipality, requestedHomes);
  const statusText = technicalStatus === 'available' ? c.available : technicalStatus === 'conditioned' ? c.conditioned : c.limited;
  const confidenceText = municipality.dataCoverage >= 75 ? c.confidenceHigh : municipality.dataCoverage >= 50 ? c.confidenceMedium : c.confidenceLow;

  const speakSummary = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = `${municipality.name}. ${statusText} ${c.today}: ${formatNumber(currentCapacity, language)}. ${c.after}: ${formatNumber(conditionedCapacity, language)}. ${c.mainIssue}: ${c.names[criticalDomain.key]}.`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'es' ? 'es-ES' : lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-SA' : 'en-GB';
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  return (
    <div className="space-y-8">
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="p-4 md:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <Eye className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold">{mode === 'easy' ? c.easyHelp : c.technicalHelp}</p>
                <p className="mt-1 text-base text-muted-foreground">{c.noColor}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Modo de lectura">
              <Button size="lg" variant={mode === 'easy' ? 'default' : 'outline'} aria-pressed={mode === 'easy'} onClick={() => setMode('easy')}>
                <Ear className="mr-2 h-5 w-5" />{c.easy}
              </Button>
              <Button size="lg" variant={mode === 'technical' ? 'default' : 'outline'} aria-pressed={mode === 'technical'} onClick={() => setMode('technical')}>
                <Settings2 className="mr-2 h-5 w-5" />{c.technical}
              </Button>
              {mode === 'easy' && (
                <Button size="lg" variant="outline" onClick={speakSummary} aria-pressed={isSpeaking}>
                  {isSpeaking ? <VolumeX className="mr-2 h-5 w-5" /> : <Volume2 className="mr-2 h-5 w-5" />}
                  {isSpeaking ? c.stop : c.listen}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {mode === 'technical' ? (
        <CapacityExplorer />
      ) : (
        <div className="space-y-8">
          <Alert className="border-amber-300 bg-amber-50 text-amber-950">
            <CircleHelp className="h-6 w-6" />
            <AlertTitle className="text-lg">{c.demoTitle}</AlertTitle>
            <AlertDescription className="text-base leading-relaxed">{c.demoText}</AlertDescription>
          </Alert>

          <Card className="overflow-hidden border-none bg-primary text-primary-foreground shadow-lg">
            <CardContent className="p-6 md:p-8">
              <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-end">
                <div>
                  <p className="text-base font-semibold text-white/80">{c.selected}</p>
                  <h2 className="mt-2 text-4xl font-bold">{municipality.name}</h2>
                  <p className="mt-2 text-base text-white/80">{municipality.province} · {municipality.autonomousCommunity}</p>
                </div>
                <div>
                  <label className="mb-2 block text-base font-bold text-white">{c.choose}</label>
                  <Select value={municipalityId} onValueChange={setMunicipalityId}>
                    <SelectTrigger className="h-14 border-white/30 bg-white text-base text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MUNICIPALITY_CAPACITY_DATA.map((item) => (
                        <SelectItem key={item.id} value={item.id} className="text-base">{item.name} · {item.province}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20 shadow-md" aria-live="polite">
            <CardHeader>
              <CardTitle className="text-3xl">{c.plainTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`flex items-start gap-4 rounded-2xl border-2 p-5 ${technicalStatus === 'available' ? statusStyle('good') : technicalStatus === 'conditioned' ? statusStyle('attention') : statusStyle('limit')}`}>
                <StatusIcon status={technicalStatus === 'available' ? 'good' : technicalStatus === 'conditioned' ? 'attention' : 'limit'} className="mt-1 h-9 w-9 shrink-0" />
                <div>
                  <p className="text-lg font-bold">{c.canGrow}</p>
                  <p className="mt-1 text-2xl font-bold leading-snug">{statusText}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border-2 p-5">
                  <p className="text-lg font-bold">{c.today}</p>
                  <p className="mt-3 text-4xl font-bold text-primary">{formatNumber(currentCapacity, language)}</p>
                  <p className="mt-1 text-base text-muted-foreground">{c.homes}</p>
                </div>
                <div className="rounded-2xl border-2 p-5">
                  <p className="text-lg font-bold">{c.after}</p>
                  <p className="mt-3 text-4xl font-bold text-primary">{formatNumber(conditionedCapacity, language)}</p>
                  <p className="mt-1 text-base text-muted-foreground">{c.homes}</p>
                </div>
                <div className="rounded-2xl border-2 p-5">
                  <p className="text-lg font-bold">{c.confidence}</p>
                  <p className="mt-3 text-xl font-bold text-primary">{confidenceText}</p>
                  <p className="mt-2 text-base text-muted-foreground">{municipality.dataCoverage}%</p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950 p-6 text-white">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-amber-300" aria-hidden="true" />
                  <div>
                    <p className="text-lg font-bold">{c.mainIssue}</p>
                    <p className="mt-2 text-3xl font-bold">{c.names[criticalDomain.key]}</p>
                    <p className="mt-2 text-base leading-relaxed text-white/75">{c.mainIssueText}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <section aria-labelledby="resources-title" className="space-y-5">
            <div>
              <h2 id="resources-title" className="text-3xl font-bold text-primary">{c.resourcesTitle}</h2>
              <p className="mt-2 max-w-4xl text-lg leading-relaxed text-muted-foreground">{c.resourcesText}</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {municipality.domains.map((domain) => <SimpleResourceCard key={domain.key} domain={domain} language={lang} />)}
            </div>
          </section>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-3xl">{c.simulatorTitle}</CardTitle>
              <p className="text-lg leading-relaxed text-muted-foreground">{c.simulatorText}</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div className="flex-1">
                  <label htmlFor="easy-homes" className="mb-2 block text-lg font-bold">{c.homes}</label>
                  <input
                    id="easy-homes"
                    type="number"
                    min={100}
                    max={8000}
                    step={100}
                    value={requestedHomes}
                    onChange={(event) => setRequestedHomes(Math.max(100, Math.min(8000, Number(event.target.value) || 100)))}
                    className="h-14 w-full rounded-xl border-2 bg-background px-4 text-2xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
                <div className="rounded-xl bg-muted px-5 py-4 text-lg">
                  <strong>{formatNumber(simulation.people, language)}</strong> {c.people}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {[100, 500, 1000, 2000, 5000].map((value) => (
                  <Button key={value} type="button" size="lg" variant={requestedHomes === value ? 'default' : 'outline'} onClick={() => setRequestedHomes(value)}>
                    {formatNumber(value, language)}
                  </Button>
                ))}
              </div>

              <div role="status" className={`rounded-2xl border-2 p-5 ${simulation.state === 'viable-now' ? statusStyle('good') : simulation.state === 'viable-with-investment' ? statusStyle('attention') : statusStyle('limit')}`}>
                <div className="flex items-start gap-4">
                  <StatusIcon status={simulation.state === 'viable-now' ? 'good' : simulation.state === 'viable-with-investment' ? 'attention' : 'limit'} className="mt-1 h-8 w-8 shrink-0" />
                  <div>
                    <p className="text-xl font-bold">{simulation.state === 'viable-now' ? c.resultNow : simulation.state === 'viable-with-investment' ? c.resultInvestment : c.resultNo}</p>
                    <p className="mt-3 text-base"><strong>{c.limits}:</strong> {simulation.currentBlockers.length ? simulation.currentBlockers.map((item) => c.names[item.key]).join(', ') : c.none}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <section aria-labelledby="compare-title" className="space-y-5">
            <div>
              <h2 id="compare-title" className="text-3xl font-bold text-primary">{c.compareTitle}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{c.compareText}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {MUNICIPALITY_CAPACITY_DATA.map((item) => {
                const itemCurrent = calculateCurrentCapacity(item.domains);
                const itemCritical = [...item.domains].sort((a, b) => a.currentHousingCapacity - b.currentHousingCapacity)[0];
                return (
                  <Card key={item.id} className={`border-2 ${item.id === municipality.id ? 'border-primary bg-primary/5' : ''}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-2xl font-bold">{item.name}</p>
                          <p className="mt-1 text-base text-muted-foreground">{item.province}</p>
                        </div>
                        <MapPinned className="h-6 w-6 text-primary" aria-hidden="true" />
                      </div>
                      <div className="mt-5 space-y-3 text-base">
                        <p><strong>{c.currentMargin}:</strong><br />{formatNumber(itemCurrent, language)} {c.homes}</p>
                        <p><strong>{c.mainLimit}:</strong><br />{c.names[itemCritical.key]}</p>
                      </div>
                      <Button className="mt-5 w-full" size="lg" variant={item.id === municipality.id ? 'default' : 'outline'} onClick={() => { setMunicipalityId(item.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        {c.open}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <Alert className="border-primary/30 bg-primary/5">
            <Database className="h-6 w-6 text-primary" />
            <AlertTitle className="text-lg">{c.technical}</AlertTitle>
            <AlertDescription className="text-base leading-relaxed">{c.technicalNote}</AlertDescription>
          </Alert>

          <Card className="border-none bg-slate-950 text-white">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-bold">Monitor Vivienda</p>
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-white/75">La información territorial sirve para planificar mejor. Nunca se usa para decidir quién tiene derecho a vivir en un lugar.</p>
                </div>
                <Button asChild size="lg" className="shrink-0 rounded-full bg-accent text-white hover:bg-accent/90">
                  <Link href="/registro">{c.register}<ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
