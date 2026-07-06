export type CapacityDomainKey =
  | 'water'
  | 'energy'
  | 'sanitation'
  | 'publicServices'
  | 'mobility'
  | 'employment'
  | 'housingLand'
  | 'environment'
  | 'municipalFinance'
  | 'seasonality';

export type CapacityTrend = 'improving' | 'stable' | 'worsening' | 'unknown';
export type DataQuality = 'high' | 'medium' | 'low';

export interface CapacityDomain {
  key: CapacityDomainKey;
  score: number;
  weight: number;
  currentHousingCapacity: number;
  conditionedHousingCapacity: number;
  trend: CapacityTrend;
  dataQuality: DataQuality;
  sourceCount: number;
  bottleneck: string;
  requiredAction: string;
}

export interface MunicipalityCapacity {
  id: string;
  name: string;
  province: string;
  autonomousCommunity: string;
  pilotLabel: string;
  demandPressure: 'high' | 'medium' | 'initial';
  dataCoverage: number;
  lastUpdate: string;
  domains: CapacityDomain[];
}

export const HARD_CONSTRAINTS: CapacityDomainKey[] = [
  'water',
  'energy',
  'sanitation',
  'publicServices',
  'mobility',
  'housingLand',
  'environment',
  'seasonality',
];

const d = (
  key: CapacityDomainKey,
  score: number,
  weight: number,
  currentHousingCapacity: number,
  conditionedHousingCapacity: number,
  trend: CapacityTrend,
  dataQuality: DataQuality,
  sourceCount: number,
  bottleneck: string,
  requiredAction: string,
): CapacityDomain => ({
  key,
  score,
  weight,
  currentHousingCapacity,
  conditionedHousingCapacity,
  trend,
  dataQuality,
  sourceCount,
  bottleneck,
  requiredAction,
});

/**
 * Datos exclusivamente demostrativos para validar la interfaz y la metodología.
 * No representan capacidad oficial ni diagnósticos reales de los municipios.
 */
export const MUNICIPALITY_CAPACITY_DATA: MunicipalityCapacity[] = [
  {
    id: 'aguilas',
    name: 'Águilas',
    province: 'Murcia',
    autonomousCommunity: 'Región de Murcia',
    pilotLabel: 'Piloto metodológico Monitor 9.0',
    demandPressure: 'medium',
    dataCoverage: 62,
    lastUpdate: 'Modelo demostrativo · junio 2026',
    domains: [
      d('water', 61, 15, 900, 2300, 'stable', 'medium', 3, 'Margen hídrico condicionado por estacionalidad y garantía de suministro.', 'Verificar balances mensuales, almacenamiento, red y capacidad de saneamiento antes de activar suelo.'),
      d('energy', 73, 10, 1800, 3500, 'improving', 'medium', 2, 'Falta de información pública de capacidad nodal a escala de actuación.', 'Cruzar demanda punta, capacidad de red, autoconsumo y refuerzos previstos.'),
      d('sanitation', 56, 13, 750, 2100, 'stable', 'medium', 3, 'La depuración y la red de saneamiento pueden convertirse en el límite operativo.', 'Modelizar caudales adicionales y programar refuerzos antes de conceder capacidad urbanística.'),
      d('publicServices', 64, 13, 1100, 2200, 'stable', 'low', 2, 'Cobertura desigual entre educación, salud, seguridad y atención social.', 'Medir plazas y tiempos de respuesta por población real, no solo empadronada.'),
      d('mobility', 68, 9, 1450, 2600, 'stable', 'medium', 3, 'Dependencia del vehículo privado en determinados ámbitos receptores.', 'Condicionar nuevos desarrollos a accesibilidad, transporte público y tiempos de recorrido.'),
      d('employment', 58, 8, 1300, 2500, 'stable', 'medium', 4, 'Desajuste entre empleo estable, salarios y precio de acceso a la vivienda.', 'Relacionar sectores, vacantes, salarios, desempleo y formación; el desempleo no opera como factor de exclusión.'),
      d('housingLand', 71, 12, 1650, 4200, 'improving', 'low', 2, 'Suelo y edificios potenciales sin una lectura única de disponibilidad real.', 'Integrar solares, planeamiento paralizado, vivienda vacía, rehabilitación y edificabilidad transferible.'),
      d('environment', 66, 10, 1200, 2400, 'stable', 'medium', 4, 'Riesgos costeros, inundabilidad y presión estacional requieren límites por ámbito.', 'Aplicar capacidad de absorción antrópica y exclusiones ambientales antes de asignar edificabilidad.'),
      d('municipalFinance', 63, 5, 1300, 2300, 'stable', 'low', 2, 'No está consolidado el coste de ciclo de vida de los nuevos servicios.', 'Calcular inversión inicial, mantenimiento anual y fuente de financiación por escenario.'),
      d('seasonality', 49, 5, 650, 1800, 'worsening', 'medium', 3, 'La población punta puede superar ampliamente la población administrativa.', 'Usar población equivalente diaria, consumo real y picos estivales para dimensionar.'),
    ],
  },
  {
    id: 'murcia',
    name: 'Murcia',
    province: 'Murcia',
    autonomousCommunity: 'Región de Murcia',
    pilotLabel: 'Escenario comparativo demostrativo',
    demandPressure: 'high',
    dataCoverage: 58,
    lastUpdate: 'Modelo demostrativo · junio 2026',
    domains: [
      d('water', 67, 15, 3100, 7200, 'stable', 'medium', 3, 'Garantía hídrica y distribución desigual entre ámbitos.', 'Desagregar balance hídrico por zona receptora y horizonte.'),
      d('energy', 69, 10, 4200, 8500, 'improving', 'medium', 2, 'Capacidad de red no consolidada en un visor territorial común.', 'Incorporar capacidad nodal y refuerzos programados.'),
      d('sanitation', 63, 13, 2800, 6900, 'stable', 'medium', 3, 'Algunos colectores y sistemas deben analizarse a escala local.', 'Simular caudales por cada actuación propuesta.'),
      d('publicServices', 59, 13, 2500, 6100, 'stable', 'low', 2, 'Presión desigual sobre salud, educación y movilidad metropolitana.', 'Calcular cobertura y accesibilidad por distrito.'),
      d('mobility', 54, 9, 1900, 5200, 'worsening', 'medium', 4, 'Congestión y dependencia de corredores concretos.', 'Vincular vivienda a transporte colectivo y proximidad.'),
      d('employment', 70, 8, 4300, 8000, 'improving', 'medium', 4, 'La capacidad laboral no garantiza asequibilidad residencial.', 'Comparar renta disponible y esfuerzo de acceso por hogar.'),
      d('housingLand', 65, 12, 3500, 9200, 'stable', 'low', 2, 'Disponibilidad urbanística distinta de disponibilidad efectiva.', 'Clasificar suelo por madurez, cargas, plazos y coste real.'),
      d('environment', 57, 10, 2300, 5700, 'stable', 'medium', 4, 'Riesgo de inundación y presión térmica en ámbitos concretos.', 'Excluir o condicionar áreas según riesgo y adaptación.'),
      d('municipalFinance', 62, 5, 3000, 6500, 'stable', 'low', 2, 'Coste de mantenimiento futuro no agregado.', 'Añadir coste de ciclo de vida y suficiencia financiera.'),
      d('seasonality', 72, 5, 4700, 9000, 'stable', 'medium', 3, 'Estacionalidad menos determinante, pero con picos funcionales.', 'Incorporar movilidad diaria y población flotante.'),
    ],
  },
  {
    id: 'cartagena',
    name: 'Cartagena',
    province: 'Murcia',
    autonomousCommunity: 'Región de Murcia',
    pilotLabel: 'Escenario comparativo demostrativo',
    demandPressure: 'medium',
    dataCoverage: 55,
    lastUpdate: 'Modelo demostrativo · junio 2026',
    domains: [
      d('water', 64, 15, 1700, 4100, 'stable', 'medium', 3, 'Dependencia de balances integrados y picos costeros.', 'Integrar consumo urbano, turístico e industrial por zona.'),
      d('energy', 76, 10, 3100, 6100, 'improving', 'medium', 3, 'Falta de lectura pública de margen por actuación.', 'Publicar capacidad y refuerzos con trazabilidad.'),
      d('sanitation', 60, 13, 1400, 3900, 'stable', 'medium', 3, 'Presión estacional y heterogeneidad de redes.', 'Modelizar saneamiento y depuración por núcleo.'),
      d('publicServices', 66, 13, 1900, 4200, 'stable', 'low', 2, 'Accesibilidad territorial desigual.', 'Evaluar tiempos reales de acceso y cobertura.'),
      d('mobility', 61, 9, 1550, 3700, 'stable', 'medium', 3, 'Conectividad dispar entre núcleos.', 'Condicionar crecimiento a red de transporte y proximidad.'),
      d('employment', 65, 8, 2200, 4600, 'stable', 'medium', 4, 'Especialización sectorial y desajuste de perfiles.', 'Cruzar vivienda, empleo, formación y salarios.'),
      d('housingLand', 69, 12, 2400, 5900, 'improving', 'low', 2, 'Potencial de rehabilitación y suelo con distinta madurez.', 'Crear inventario operativo y verificable.'),
      d('environment', 52, 10, 1050, 3100, 'worsening', 'medium', 4, 'Sensibilidad litoral, inundabilidad y capacidad de absorción.', 'Aplicar límites territoriales por sistema ambiental.'),
      d('municipalFinance', 61, 5, 1800, 4000, 'stable', 'low', 2, 'Necesidad de presupuestar nuevas cargas de servicio.', 'Incluir mantenimiento y reposición en cada escenario.'),
      d('seasonality', 55, 5, 1200, 3400, 'worsening', 'medium', 3, 'Picos costeros no reflejados por el padrón.', 'Dimensionar con población equivalente.'),
    ],
  },
  {
    id: 'lorca',
    name: 'Lorca',
    province: 'Murcia',
    autonomousCommunity: 'Región de Murcia',
    pilotLabel: 'Escenario comparativo demostrativo',
    demandPressure: 'initial',
    dataCoverage: 51,
    lastUpdate: 'Modelo demostrativo · junio 2026',
    domains: [
      d('water', 59, 15, 900, 2600, 'stable', 'medium', 3, 'Disponibilidad condicionada por ámbito y uso concurrente.', 'Separar capacidad urbana, agraria e industrial.'),
      d('energy', 72, 10, 1900, 3900, 'improving', 'medium', 2, 'Necesidad de verificar red en núcleos dispersos.', 'Analizar capacidad y autoconsumo por núcleo.'),
      d('sanitation', 57, 13, 800, 2400, 'stable', 'low', 2, 'Dispersión territorial y costes de extensión.', 'Comparar soluciones centralizadas y descentralizadas.'),
      d('publicServices', 58, 13, 850, 2300, 'stable', 'low', 2, 'Distancias y cobertura en territorio extenso.', 'Usar tiempos de acceso y unidades móviles.'),
      d('mobility', 55, 9, 700, 2200, 'stable', 'medium', 3, 'Dispersión y dependencia del vehículo privado.', 'Priorizar consolidación de núcleos con servicios.'),
      d('employment', 63, 8, 1200, 2800, 'stable', 'medium', 4, 'Estacionalidad sectorial y cualificación.', 'Cruzar demanda laboral, formación y vivienda asequible.'),
      d('housingLand', 74, 12, 2100, 4800, 'improving', 'low', 2, 'Potencial de suelo sin evaluación homogénea de viabilidad.', 'Clasificar coste, plazo, riesgo y capacidad infraestructural.'),
      d('environment', 62, 10, 1000, 2700, 'stable', 'medium', 4, 'Riesgo sísmico, inundación e incendio por ámbito.', 'Incorporar multicriterio de riesgos y resiliencia.'),
      d('municipalFinance', 56, 5, 850, 2300, 'stable', 'low', 2, 'Elevado coste unitario de servicios en dispersión.', 'Evaluar coste anual por vivienda y núcleo.'),
      d('seasonality', 69, 5, 1600, 3400, 'stable', 'medium', 3, 'Menor presión turística, pero movilidad funcional relevante.', 'Incluir población flotante y desplazamientos laborales.'),
    ],
  },
  {
    id: 'mazarron',
    name: 'Mazarrón',
    province: 'Murcia',
    autonomousCommunity: 'Región de Murcia',
    pilotLabel: 'Escenario comparativo demostrativo',
    demandPressure: 'medium',
    dataCoverage: 49,
    lastUpdate: 'Modelo demostrativo · junio 2026',
    domains: [
      d('water', 54, 15, 500, 1700, 'worsening', 'medium', 3, 'Fuerte variación estacional y garantía de suministro.', 'Modelizar balance mensual y reserva de seguridad.'),
      d('energy', 68, 10, 1100, 2600, 'improving', 'medium', 2, 'Margen de red pendiente de validación local.', 'Verificar nudos, demanda punta y generación distribuida.'),
      d('sanitation', 49, 13, 380, 1450, 'worsening', 'medium', 3, 'Saneamiento y depuración son el cuello de botella inicial.', 'Priorizar refuerzo y reutilización antes de nuevo crecimiento.'),
      d('publicServices', 53, 13, 520, 1500, 'worsening', 'low', 2, 'Servicios sometidos a fuertes picos de demanda.', 'Dimensionar con población punta y tiempo de respuesta.'),
      d('mobility', 57, 9, 650, 1650, 'stable', 'medium', 3, 'Conectividad entre núcleos y presión estival.', 'Reforzar transporte y accesibilidad a servicios.'),
      d('employment', 52, 8, 600, 1700, 'stable', 'medium', 4, 'Empleo estacional y esfuerzo de vivienda.', 'Vincular diversificación económica y vivienda asequible.'),
      d('housingLand', 67, 12, 1200, 3200, 'stable', 'low', 2, 'Oferta potencial no equivale a capacidad sostenible.', 'Filtrar suelo por recursos, riesgo y servicios.'),
      d('environment', 51, 10, 450, 1550, 'worsening', 'medium', 4, 'Presión litoral, inundabilidad y ecosistemas sensibles.', 'Fijar umbrales ambientales por ámbito receptor.'),
      d('municipalFinance', 55, 5, 550, 1450, 'stable', 'low', 2, 'Sobrecoste de servicios estacionales.', 'Calcular coste punta y financiación estructural.'),
      d('seasonality', 38, 5, 300, 1300, 'worsening', 'medium', 3, 'La población estacional altera todos los consumos y servicios.', 'Usar población equivalente diaria como variable obligatoria.'),
    ],
  },
];

export const DOMAIN_LABELS: Record<CapacityDomainKey, string> = {
  water: 'Agua y garantía hídrica',
  energy: 'Energía y capacidad de red',
  sanitation: 'Saneamiento y depuración',
  publicServices: 'Servicios públicos',
  mobility: 'Movilidad y accesibilidad',
  employment: 'Empleo, salarios y absorción laboral',
  housingLand: 'Suelo, vivienda y rehabilitación',
  environment: 'Medio ambiente y riesgos',
  municipalFinance: 'Capacidad financiera municipal',
  seasonality: 'Estacionalidad y población real',
};

export const DOMAIN_SHORT_LABELS: Record<CapacityDomainKey, string> = {
  water: 'Agua',
  energy: 'Energía',
  sanitation: 'Saneamiento',
  publicServices: 'Servicios',
  mobility: 'Movilidad',
  employment: 'Empleo',
  housingLand: 'Suelo y vivienda',
  environment: 'Medio ambiente',
  municipalFinance: 'Finanzas',
  seasonality: 'Estacionalidad',
};

export function calculateCapacityIndex(domains: CapacityDomain[]): number {
  const totalWeight = domains.reduce((sum, domain) => sum + domain.weight, 0);
  if (!totalWeight) return 0;
  return Math.round(domains.reduce((sum, domain) => sum + domain.score * domain.weight, 0) / totalWeight);
}

export function calculateCurrentCapacity(domains: CapacityDomain[]): number {
  const hardDomains = domains.filter((domain) => HARD_CONSTRAINTS.includes(domain.key));
  return Math.min(...hardDomains.map((domain) => domain.currentHousingCapacity));
}

export function calculateConditionedCapacity(domains: CapacityDomain[]): number {
  const hardDomains = domains.filter((domain) => HARD_CONSTRAINTS.includes(domain.key));
  return Math.min(...hardDomains.map((domain) => domain.conditionedHousingCapacity));
}

export function getCapacityStatus(index: number, domains: CapacityDomain[]) {
  const lowestHardScore = Math.min(
    ...domains.filter((domain) => HARD_CONSTRAINTS.includes(domain.key)).map((domain) => domain.score),
  );

  if (lowestHardScore < 45 || index < 50) return 'limited' as const;
  if (lowestHardScore < 60 || index < 65) return 'conditioned' as const;
  return 'available' as const;
}

export function simulateHousingScenario(municipality: MunicipalityCapacity, requestedHomes: number) {
  const people = Math.round(requestedHomes * 2.4);
  const currentBlockers = municipality.domains.filter(
    (domain) => HARD_CONSTRAINTS.includes(domain.key) && domain.currentHousingCapacity < requestedHomes,
  );
  const conditionedBlockers = municipality.domains.filter(
    (domain) => HARD_CONSTRAINTS.includes(domain.key) && domain.conditionedHousingCapacity < requestedHomes,
  );

  const state =
    currentBlockers.length === 0
      ? 'viable-now'
      : conditionedBlockers.length === 0
        ? 'viable-with-investment'
        : 'not-supported';

  return { people, currentBlockers, conditionedBlockers, state } as const;
}
