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
- Cartografía topográfica oficial del Ayuntamiento de Barcelona (teselas MTM 1:1.000, servicio XYZ).
- Pistas de LEBL georreferenciadas en WGS84 con umbrales y dimensiones publicados por ENAIRE AIP AD 2-LEBL; transformación local Este-Norte para su colocación en Three.js.
- Calles de rodaje, terminales y tráfico estacionado todavía esquemáticos; la cartografía oficial se usa como base visual plana y aún no equivale a una ciudad 3D completa.
- Vista de cabina en tercera persona, vista general del aeropuerto y cámara exterior de seguimiento.
- Indicaciones de velocidad, altitud, velocidad vertical y rumbo.
- Controles en español: empuje, cabeceo, alabeo, guiñada, flaps, tren de aterrizaje y freno de estacionamiento.
- Atajos de teclado: W/S cabeceo, A/D alabeo, Q/E guiñada, flechas arriba/abajo empuje y espacio pausa.
- Panel MCDU de demostración para introducir origen, destino OACI y nivel de vuelo.
- Figura de piloto y detalles de uniforme construidos con geometría 3D; todavía no equivalen a un modelo humano fotorrealista.

## Fuentes cartográficas y estado 3D
- Ayuntamiento de Barcelona: GeoportalBCN, capa MTM 1:1.000, servicio XYZ `https://cdn-geo.bcn.cat/XYZ/MTM/{z}/{x}/{y}.png`.
- ENAIRE: AIP España, AD 2-LEBL, coordenadas WGS84 y dimensiones de las pistas 02/20, 06L/24R y 06R/24L.
- AMB: Geoportal de Cartografía, modelos 3D LoD1 del territorio metropolitano disponibles en formatos GLB, OBJ, KMZ y SKP. La integración de esos modelos por hojas geodésicas está pendiente.

## Limitaciones importantes
Es un prototipo educativo no certificado. La geometría del aeropuerto y del avión, la figura del piloto, la dinámica de vuelo, los instrumentos y los procedimientos son esquemáticos. No incluye lógica validada de sistemas Airbus, cartas reales de LEBL, ATC real, meteorología operacional, base de datos de navegación ni prestaciones certificadas. No debe utilizarse para entrenamiento real ni decisiones operacionales.

## Despliegue
Render: comando de compilación `npm install && npm run build`; directorio publicado `dist`.
