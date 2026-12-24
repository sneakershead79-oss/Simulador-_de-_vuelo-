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
- Pistas de LEBL georreferenciadas en WGS84 con dimensiones publicadas por ENAIRE AIP AD 2-LEBL; marcas de umbral, eje, zona de toma de contacto y luces recreadas para la escena.
- Escenario metropolitano con cartografía AMB, volumetría urbana 3D de contexto, parques, arbolado, costa y relieve visual; la ciudad aún usa geometría aproximada y no sustituye al modelo oficial LoD1 realista del AMB.
- Modelo exterior A320 en GLB optimizado para visualización de tráfico aéreo, normalizado a escala de fuselaje de A320; se reutiliza para el avión principal y el tráfico estacionado.
- Imagen aérea/satelital Esri World Imagery superpuesta a la cartografía AMB para reconocer el recinto, el entorno y la huella aeroportuaria desde las cámaras exteriores.
- Calles de rodaje paralelas y conectores curvos, líneas guía amarillas, luces de borde, marcas de plataforma y posiciones de estacionamiento. Parte del trazado fino se recrea visualmente y debe contrastarse con el AIP vigente.
- Terminal T1 inspirada en la arquitectura real, con fachada acristalada, cubierta, señalización de puertas y pasarelas de embarque; incluye vehículos de handling modelados (cisterna, catering, equipajes y escaleras). No es un levantamiento arquitectónico exacto.
- Vista de cabina en tercera persona, vista general del aeropuerto y cámara exterior de seguimiento.
- Indicaciones de velocidad, altitud, velocidad vertical y rumbo.
- Controles en español: empuje, cabeceo, alabeo, guiñada, flaps, tren de aterrizaje y freno de estacionamiento.
- Atajos de teclado: W/S cabeceo, A/D alabeo, Q/E guiñada, flechas arriba/abajo empuje y espacio pausa.
- Panel MCDU de demostración para introducir origen, destino OACI y nivel de vuelo.
- Figura de piloto y detalles de uniforme construidos con geometría 3D; todavía no equivalen a un modelo humano fotorrealista.

## Fuentes cartográficas y estado 3D
- AMB: Mapa Topográfico Metropolitano 1:1.000, servicio de teselas `https://ide.amb.cat/geoserveis/rest/services/topografia_1000_3857/MapServer/tile/{z}/{y}/{x}`.
- ICGC: WMS Ortofoto local RGB `https://geoserveis.icgc.cat/servei/catalunya/orto-local/wms`, capa `orto-local-rgb-vigents` (10 cm de resolución de producto) y respaldo territorial `https://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms`, capa `ortofoto_color_vigent`; ambos servicios admiten EPSG:3857. Atribución ICGC CC BY 4.0.
- ENAIRE: AIP España, AD 2-LEBL, coordenadas WGS84 y dimensiones de las pistas 02/20, 06L/24R y 06R/24L.
- AMB: Geoportal de Cartografía, índice de hojas del modelo 3D realista del territorio y productos LoD1 disponibles en GLB, OBJ, KMZ y SKP. La integración directa de las hojas geodésicas oficiales y del modelo digital de elevaciones sigue pendiente.
- Modelo exterior A320: [amvlab/aircraft-models](https://github.com/amvlab/aircraft-models), archivo `A320_nologo.glb`, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). El modelo se carga desde el repositorio de origen y se conserva la atribución.

## Limitaciones importantes
Es un prototipo educativo no certificado. Se ha añadido una reconstrucción visual de T1 y T2, terminal de carga, torres, plataformas, señalización y vehículos de servicio. Estas estructuras no son todavía una integración de los modelos GLB oficiales del AMB ni un levantamiento arquitectónico verificado. Parte de las calles de rodaje y marcas se han recreado visualmente; para uso aeronáutico real se debe consultar siempre el AIP vigente. La ciudad aún no integra las hojas GLB oficiales de AMB. El modelo exterior A320 aporta una silueta más detallada, pero no equivale a un modelo de ingeniería ni implica que sus superficies móviles estén animadas. La dinámica de vuelo, los instrumentos y los procedimientos siguen siendo demostrativos. No incluye lógica validada de sistemas Airbus, cartas reales de LEBL, ATC real, meteorología operacional, base de datos de navegación ni prestaciones certificadas. No debe utilizarse para entrenamiento real ni decisiones operacionales.

## Despliegue
Render: comando de compilación `npm install && npm run build`; directorio publicado `dist`.


## Créditos del modelo de cabina

La cabina 3D de alta fidelidad se carga desde el modelo convertido a glTF del proyecto [radebit/flight-simulator](https://github.com/radebit/flight-simulator), basado en los activos FlightGear A320-family y distribuidos bajo GPL-2.0. Se conservan la atribución y la referencia a la licencia. El modelo se sirve desde el repositorio de origen; este proyecto no reclama su autoría. Consulte [los avisos de terceros y modificaciones](https://github.com/radebit/flight-simulator/blob/main/THIRD_PARTY_NOTICES.md) y la [licencia GPL-2.0](https://github.com/radebit/flight-simulator/blob/main/public/models/a320/LICENSE.txt).
