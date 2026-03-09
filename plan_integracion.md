# Plan de Integración de Datos Reales — Observatorio Marítimo y Acuícola

Para mover la aplicación desde los datos "mock" generados a datos reales, necesitamos estructurar la ingesta de las 4 capas usando fuentes públicas y gubernamentales de Chile.

## 1. Estrategia de Ingesta por Capa

### Capa 1: Oceanografía (CDOM - Centro de Datos Oceanográficos y Meteorológicos)
*   **Fuente:** API pública de CDOM (cdom.cl). Suelen publicar datos de boyas oceanográficas (temperatura, salinidad, viento, oleaje).
*   **Acción:** 
    1.  Investigar los endpoints exactos de la API de CDOM. Si no tienen un endpoint público documentado, necesitamos hacer *web scraping* ético (con Puppeteer o Cheerio) de su mapa portal o interceptar las llamadas de red (XHR) de su frontend para entender su estructura JSON.
    2.  Mapear los parámetros obtenidos (Temp, Viento) a la interfaz `BuoyStation`.

### Capa 2: Clima Regional y Alertas (ARClim / DMC / Meteored)
*   **Fuente Principal:** Dirección Meteorológica de Chile (DMC) a través de su API pública (MeteoChile) o datos del Atlas de Riesgos Climáticos (ARClim) del Ministerio del Medio Ambiente.
*   **Acción:**
    1.  Conectarse al endpoint JSON de pronósticos de la DMC para extraer temperatura, precipitación y alertas vigentes (ej. marejadas, viento).
    2.  Alternativamente, para alertas marítimas, usar el RSS o avisos que emite el Servicio Meteorológico de la Armada (Servimet).

### Capa 3: Concesiones Marítimas (DIRECTEMAR / Subpesca)
*   **Fuente:** Los polígonos geoespaciales (Shapefiles/KML/GeoJSON) son públicos y los maneja la Subsecretaría de Fuerzas Armadas (SS.FF.AA) o la plataforma IdeChile / IDE Subpesca.
*   **Acción:**
    1.  Descargar los Shapefiles de concesiones acuícolas vigentes del visor de la IDE Chile o IDE Subpesca.
    2.  Convertir los archivos Shapefiles/KML a formato GeoJSON para consumirlos de forma rápida en React-Leaflet. No se recomienda hacer la consulta "en vivo" a un servidor WFS/WMS del gobierno chileno por problemas de latencia; es mejor descargar el GeoJSON, limpiarlo e inyectarlo estáticamente o a través de nuestro propio backend ligero.

### Capa 4: Producción Salmonera y Estado Sanitario (SERNAPESCA)
*   **Fuente:** Informes Sanitarios y Ambientales de SERNAPESCA (Sistema SIFA). Ocasionalmente publican datos abiertos en `datos.gob.cl`.
*   **Acción:**
    1.  Extraer el listado de Agrupaciones de Concesiones de Salmónidos (ACS - "Barrios") y Centros de Cultivo de SERNAPESCA en Excel / CSV, que contiene información sobre la biomasa, especie y el estado del centro (ISA, Caligus, PRS).
    2.  Georreferenciar esta base y generar un JSON consolidado (`centros_salmon.json`) para alimentar los clusters del mapa de forma ágil, actualizándolo de forma periódica mediante un script en Node.js o Python (cronjob).

## 2. Arquitectura de Datos Propuesta

Dado que muchas APIs gubernamentales (DMC, Servimet) pueden no soportar CORS (Cross-Origin Resource Sharing) o ser inestables, el mejor enfoque arquitectónico es **NO hacer llamadas API directas desde el Frontend (Vite)**.

**Plan Arquitectónico:**
1.  **Frontend (Actual):** React + Leaflet + Zustand sigue igual, pero en vez de apuntar a `api.cdom.cl` directamente, apuntará a nuestro propio servidor (o Vercel Serverless Functions) o consumirá archivos estáticos en un bucket (S3/Supabase Storage) si los datos cambian diario/semanalmente.
2.  **Backend "Proxy / Scraper" (Nuevo):** Un sistema ligero (Node.js/Express, o Serverless API Edge Functions) que:
    *   Haga el "fetch" a CDOM, MeteoChile y Sernapesca cada 1 hora.
    *   Transforme, limpie la estructura y unifique los datos a nuestras `Interfaces` de TypeScript.
    *   Almacene en caché temporalmente para que nuestro mapa cargue en milisegundos sin depender de las caídas de las páginas del Estado.

## 3. Hoja de Ruta Inmediata (Next Steps)

1.  **Exploración de Endpoints:** Dedicar un tiempo a investigar las redes (Network tab) de `cdom.cl` e `ide.subpesca.cl` para capturar los endpoints crudos.
2.  **Preparación de los Scrapers/Fetchers:** Escribir pequeños scripts aislados para validar que logramos extraer JSONS limpios de cada base gubernamental.
3.  **Creación del Backend Proxy:** Configurar un entorno backend mínimo (ej. `api/` usando Vercel Edge Functions para las llamadas rápidas o cron jobs) para manejar la caché y los bloqueos CORS.
4.  **Integración final:** Reemplazar `fetchOceanographyData()` etc. en `api/mapData.ts` por llamadas `fetch('/api/nuestro-proxy/oceanografia')`.
