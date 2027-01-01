# BTMM-Territorio

Propuesta de trabajo del plan del componente territorial del Bloque Tapantí–Macizo de la Muerte (BTMM), en el Área de Conservación Central, Costa Rica. Cubre el Parque Nacional Tapantí–Macizo de la Muerte, el Parque Nacional Los Quetzales, la Reserva Biológica Cerro Vueltas y la Reserva Forestal Río Macho.

Es un documento de trabajo, versión 1.11 del 31-12-2026, preparado por el responsable técnico del componente territorial: no es un documento oficial ni está aprobado por el SINAC, y su contenido puede cambiar con la revisión del público. No sustituye certificaciones registrales, estudios de título ni actos administrativos. El sistema de información geográfica identifica, relaciona, delimita de forma preliminar y prioriza, pero no declara titularidad, Patrimonio Natural del Estado, baldío, invasión, invalidez de un título ni procedencia de una recuperación.

La página es `index.html`, un archivo autocontenido con los mapas incluidos, marcado para que los buscadores no lo indexen. Se ve en GitHub Pages una vez activado (Settings > Pages, rama main).

Está hecha para leerse en el teléfono, a una sola columna: índice de contenidos desplegable que marca dónde va el lector, mapas ampliables, fuentes enlazadas por parte, tema claro, sepia u oscuro, tamaño de letra y lectura en voz alta con la voz del dispositivo. Quien la lee puede poner marcadores, resaltar párrafos o palabras en cuatro colores y dejar notas escritas o de voz; todo eso se guarda solo en su navegador (localStorage e IndexedDB) y se puede exportar e importar como archivo. La página no envía datos a ningún servidor. `sw.js` guarda la página en el navegador para abrirla sin conexión después de la primera visita.

No contiene datos personales ni detalle por finca: la tenencia aparece solo en cifras agregadas por área, sin números de finca, de plano ni códigos de polígono, y las hipótesis van marcadas «por verificar». Los casos privados (ocupaciones, comercios, concesiones de agua) se describen sin datos que los identifiquen y sin números de expediente, y las rutas no oficiales no se nombran. Los terrenos con instalaciones de servicio público dentro de las áreas se mencionan solo en términos generales, y la redefinición de límites que propone la versión 1.9 es una línea de trabajo a futuro, sujeta a estudios técnicos, que no cambia el límite legal de ninguna área. Tampoco detalla la ubicación de sitios o especies sensibles, los datos operativos de control ni documentos internos no publicados.

La presentación usa colores y tipografía cercanos a la identidad gráfica del Gobierno de Costa Rica 2026-2030 (azules #021a53, #002e7a y #164687, dorado #cfac65, gris #c1c5c8 y letra Baskerville), tomados del Manual de identidad gráfica 2026-2030 del Ministerio de Educación Pública. No usa el escudo nacional ni logos o marcas del Gobierno, del MINAE ni del SINAC, y no es un sitio oficial.

## Versiones y actualización obligatoria

El plan es dinámico: se corrige y se amplía con el tiempo. La versión vigente está en un solo lugar, `version.json`:

```json
{
  "version": "1.12",
  "fecha": "DD-MM-AAAA",
  "cambios": ["Frase corta con lo que cambió, tomada de la bitácora de la parte 13."]
}
```

Cada vez que la página se abre, vuelve a estar visible o recupera la conexión, y cada 10 minutos mientras está abierta, consulta `version.json` sin caché. Si el número publicado es mayor que el de la página, muestra un aviso que no se puede cerrar con la versión nueva y sus cambios, y al tocar «Actualizar ahora» guarda la nota abierta o la grabación en curso y recarga la versión nueva sin pasar por la caché. Después de actualizar muestra una vez las novedades. Sin conexión abre la última versión guardada y dice cuál es. La versión y la fecha se ven en la portada.

Las anotaciones de cada lector sobreviven al cambio. Si un párrafo anotado cambió, la anotación se reubica y queda marcada como «párrafo modificado»; si desapareció, queda en la lista ★ con su texto y su nota, marcada igual. Ninguna se borra sola.

### Procedimiento para publicar una versión nueva

1. Corregir el contenido en el markdown del plan y regenerar con pandoc el HTML de entrada (con los mapas incrustados).
2. Editar `version.json`: subir el número (1.12, 1.13…), poner la fecha (DD-MM-AAAA) y una o varias frases en `cambios`. Es el único lugar donde se cambia la versión: la portada, la nota de documento de trabajo y el aviso la toman de ahí.
3. Armar la página: `python3 build.py ENTRADA.html index.html publica version.json` (las herramientas de la versión pública están en la carpeta del proyecto, `plan-territorial/movil/herramientas-publica-1.8`, las mismas con que se armó la 1.9; la copia interna se arma con `plan-territorial/movil/herramientas`).
4. Subir `index.html` y `version.json` juntos, en el mismo commit. Si se sube solo uno de los dos, la página no se actualiza o avisa de una versión que todavía no está.

La copia interna se arma igual con `interna` y lleva el mismo número de versión que la pública de la que es fuente: primero se corrige la interna y, a partir de ella, la pública; no se actualiza sola porque es un archivo local, pero al abrirla con conexión compara su número con el de esta página y avisa si quedó atrás.

Para no perder anotaciones al corregir: no cambiar sin necesidad los identificadores de los encabezados y, al corregir un párrafo, tocar el medio o el final y no su comienzo (la página reubica cada párrafo por sus primeros 80 caracteres dentro de su sección).
