# Cómo sustituir el proyecto en Firebase Studio

1. Conserva una copia del proyecto actual.
2. Descomprime este ZIP en una carpeta de tu ordenador.
3. En Firebase Studio abre el terminal del proyecto.
4. Sustituye los archivos del proyecto por los de esta carpeta, sin copiar `.env` con claves reales.
5. Ejecuta:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

6. Abre `/capacidad` en la vista previa.
7. Cuando compruebes que funciona, usa **Publish**.

La ruta pública de registro continúa utilizando Tally. La conexión con Firestore debe configurarse en una fase separada antes de afirmar que los datos quedan almacenados en una base central de Monitor 9.0.
