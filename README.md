# Monitor Vivienda España

Aplicación Next.js de Monitor 9.0 para registrar demanda habitacional y contrastarla con la capacidad real de acogida del territorio.

## Módulos incluidos

- Registro ciudadano enlazado a formularios Tally por idioma.
- Panel público de demanda con datos de demostración.
- Nueva ruta `/capacidad` con el Índice Monitor de Capacidad de Acogida Habitacional (IMCAH).
- Diagnóstico por agua, energía, saneamiento, servicios públicos, movilidad, empleo, suelo, medio ambiente, finanzas municipales y estacionalidad.
- Simulador de nuevas viviendas y población equivalente.
- Trazabilidad de fuentes, cobertura y calidad del dato.
- Comparador municipal demostrativo.
- Soporte de español, árabe, francés e inglés.

## Importante

Los valores territoriales incluidos son exclusivamente demostrativos. No representan diagnósticos oficiales ni datos reales de los municipios. Antes de publicar resultados, deben sustituirse por fuentes verificadas, series históricas, sensores y datos administrativos trazables.

La aplicación aún no dispone de conexión activa con Firestore. Los antiguos componentes internos de formulario guardan datos únicamente en `localStorage`; la ruta pública de registro usa Tally.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación se abre normalmente en `http://localhost:9002`.

## Comprobaciones

```bash
npm run typecheck
npm run build
```

## Variables de entorno

Copia `.env.example` como `.env` únicamente si se reactiva el asistente de voz con Gemini. No subas claves reales al repositorio ni las compartas en archivos ZIP.

## Próxima fase técnica

1. Conectar autenticación y Firestore.
2. Separar datos personales, registros anonimizados e indicadores territoriales.
3. Crear conectores ETL para fuentes públicas y sensores Monitor.
4. Incorporar versionado, hash, fecha, responsable y nivel de confianza por dato.
5. Sustituir todos los escenarios demostrativos por cálculos territoriales verificables.

## Versión 2 accesible

La pantalla `/capacidad` abre por defecto en **Lectura fácil**. Presenta respuestas directas, iconos con texto, audio del resumen, tarjetas por recurso y un simulador simple. El modo **Detalle técnico** conserva íntegramente el IMCAH, la trazabilidad, la metodología y los cálculos avanzados.
