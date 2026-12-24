# Simulador de vuelo A320 — Barcelona-El Prat

Simulador educativo en navegador desarrollado con Vite y Three.js.

## Requisitos
- Node.js 20+
- npm

## Ejecución local
```bash
npm install
npm run dev
```

## Compilación
```bash
npm run build
npm run preview
```

## Funciones actuales
- Escenario 3D conceptual del aeropuerto Barcelona-El Prat (LEBL), con pistas, calles de rodaje, terminales y tráfico estacionado.
- Vista de cabina en tercera persona, vista general del aeropuerto y cámara exterior de seguimiento.
- Indicaciones de velocidad, altitud, velocidad vertical y rumbo.
- Controles en español: empuje, cabeceo, alabeo, guiñada, flaps, tren de aterrizaje y freno de estacionamiento.
- Atajos de teclado: W/S cabeceo, A/D alabeo, Q/E guiñada, flechas arriba/abajo empuje y espacio pausa.
- Panel MCDU de demostración para introducir origen, destino OACI y nivel de vuelo.
- Figura de piloto y detalles de uniforme construidos con geometría 3D; todavía no equivalen a un modelo humano fotorrealista.

## Limitaciones importantes
Es un prototipo educativo no certificado. La geometría del aeropuerto y del avión, la figura del piloto, la dinámica de vuelo, los instrumentos y los procedimientos son esquemáticos. No incluye lógica validada de sistemas Airbus, cartas reales de LEBL, ATC real, meteorología operacional, base de datos de navegación ni prestaciones certificadas. No debe utilizarse para entrenamiento real ni decisiones operacionales.

## Despliegue
Render: comando de compilación `npm install && npm run build`; directorio publicado `dist`.
