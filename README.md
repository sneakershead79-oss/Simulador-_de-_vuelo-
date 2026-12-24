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
- Cartografía topográfica oficial del AMB (Mapa Topográfico Metropolitano 1:1.000, teselas ArcGIS EPSG:3857) para cubrir Barcelona, El Prat y el entorno metropolitano.
- Pistas de LEBL georreferenciadas en WGS84 con umbrales y dimensiones publicados por ENAIRE AIP AD 2-LEBL; transformación local Este-Norte para su colocación en Three.js.
- Escenario con volumen urbano 3D de contexto, edificios residenciales, parques, arbolado, costa y relieve visual; esta volumetría es aproximada y no sustituye al modelo oficial LoD1 del AMB. Terminales, calles de rodaje y tráfico estacionado siguen siendo esquemáticos.
- Vista de cabina en tercera persona, vista general del aeropuerto y cámara exterior de seguimiento.
- Indicaciones de velocidad, altitud, velocidad vertical y rumbo.
- Controles en español: empuje, cabeceo, alabeo, guiñada, flaps, tren de aterrizaje y freno de estacionamiento.
- Atajos de teclado: W/S cabeceo, A/D alabeo, Q/E guiñada, flechas arriba/abajo empuje y espacio pausa.
- Panel MCDU de demostración para introducir origen, destino OACI y nivel de vuelo.
- Figura de piloto y detalles de uniforme construidos con geometría 3D; todavía no equivalen a un modelo humano fotorrealista.

## Fuentes cartográficas y estado 3D
- AMB: Mapa Topográfico Metropolitano 1:1.000, servicio de teselas `https://ide.amb.cat/geoserveis/rest/services/topografia_1000_3857/MapServer/tile/{z}/{y}/{x}`.
- ENAIRE: AIP España, AD 2-LEBL, coordenadas WGS84 y dimensiones de las pistas 02/20, 06L/24R y 06R/24L.
- AMB: Geoportal de Cartografía, modelos 3D LoD1 del territorio metropolitano disponibles en GLB, OBJ, KMZ y SKP. La integración directa de esas hojas geodésicas y del modelo digital de elevaciones de 0,5 m sigue pendiente.

## Limitaciones importantes
Es un prototipo educativo no certificado. La geometría del aeropuerto y del avión, la figura del piloto, la dinámica de vuelo, los instrumentos y los procedimientos son esquemáticos. No incluye lógica validada de sistemas Airbus, cartas reales de LEBL, ATC real, meteorología operacional, base de datos de navegación ni prestaciones certificadas. No debe utilizarse para entrenamiento real ni decisiones operacionales.

## Despliegue
Render: comando de compilación `npm install && npm run build`; directorio publicado `dist`.


## Créditos del modelo de cabina

La cabina 3D de alta fidelidad se carga desde el modelo convertido a glTF del proyecto [radebit/flight-simulator](https://github.com/radebit/flight-simulator), basado en los activos FlightGear A320-family y distribuidos bajo GPL-2.0. Se conservan la atribución y la referencia a la licencia. El modelo se sirve desde el repositorio de origen; este proyecto no reclama su autoría. Consulte [los avisos de terceros y modificaciones](https://github.com/radebit/flight-simulator/blob/main/THIRD_PARTY_NOTICES.md) y la [licencia GPL-2.0](https://github.com/radebit/flight-simulator/blob/main/public/models/a320/LICENSE.txt).
