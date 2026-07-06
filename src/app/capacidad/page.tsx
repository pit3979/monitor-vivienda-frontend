import { AccessibleCapacityExplorer } from '@/components/capacity/AccessibleCapacityExplorer';

export const metadata = {
  title: '¿Puede crecer esta zona? | Monitor Vivienda',
  description: 'Consulta de forma sencilla si un municipio dispone de agua, energía, servicios, suelo y recursos para recibir más viviendas.',
};

export default function CapacityPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8 max-w-5xl">
        <p className="mb-3 text-sm font-bold text-accent">Monitor 9.0 · Capacidad territorial</p>
        <h1 className="text-4xl font-bold tracking-tight text-primary md:text-6xl">¿Puede este lugar recibir más viviendas sin empeorar los servicios?</h1>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Elige un municipio. Monitor te explica, con palabras sencillas, si dispone de agua, energía, saneamiento, médicos, colegios, transporte, empleo y suelo suficientes. Quien necesite más información puede abrir el detalle técnico completo.
        </p>
      </div>
      <AccessibleCapacityExplorer />
    </div>
  );
}
