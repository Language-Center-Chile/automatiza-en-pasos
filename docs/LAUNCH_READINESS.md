# Estado de lanzamiento — Automatiza tu Negocio en 7 Pasos

**Corte:** 18 de diciembre de 2026  
**Proyecto:** LC-DIG-001  
**Estado global:** candidato avanzado; **no apto todavía para publicación, cobro ni entrega automática**

## Propósito

Mantener una sola fuente de verdad para cerrar el producto sin rehacer activos ya existentes. Este documento distingue entre:

- **existencia:** el activo fue localizado o versionado;
- **QA documental/técnico:** estructura, archivo o contenido fueron comprobados;
- **QA de alumno:** el recorrido fue probado con una cuenta privada de estudiante;
- **aprobación editorial/comercial:** Katherine autorizó su uso o publicación.

Ninguna existencia aislada equivale a “listo para vender”.

## Decisiones comerciales heredadas — sin cambios

| Tema | Decisión vigente en este documento |
|---|---|
| Oferta principal | Plan Pro: $89.000 CLP lanzamiento / $129.000 CLP normal |
| Plan Basic | Mantener oculto hasta que los ocho videos y su recorrido estén aprobados |
| Empresa | B2B Pro desde $850.000 CLP + IVA, hasta 10 personas; venta mediante diagnóstico y cotización |
| Implementación | Desde $1.800.000 CLP + IVA como referencia interna; no publicar automáticamente |
| Aleph Server | Stand by; no usar en marca, metadatos, oferta, testimonios, footer ni promesas |
| Captura y cobro | Mantener apagados hasta configurar destinos autorizados y superar QA |
| Publicación | Prohibida hasta completar las puertas de salida y recibir aprobación final |

Este cambio **no fija, modifica ni publica precios**. La landing candidata v0.3 mantiene precio y fecha fuera de la página hasta aprobación comercial.

## Foto verificable del producto

| Área | Existencia comprobada | QA aprobado | Bloqueo actual / evidencia |
|---|---|---|---|
| Guiones | 8/8: Bienvenida + Pasos 1–7 | Parcial | Siete guiones versionados y Video 03 localizado en Drive; falta aprobación editorial consolidada |
| Módulos LMS | 8/8 reportados en MasterStudy | No end-to-end | La [matriz de carga y prueba piloto](https://docs.google.com/spreadsheets/d/1q4Ek4Vl2PX7zQW9LlB8K3YY1iGj23bOYhJWCkss6TaQ/edit) registra navegación completa como no probada |
| Videos MP4 | 8/8 candidatos 1080p | Técnico sí; editorial no | [PR #58](https://github.com/Language-Center-Chile/automatiza-en-pasos/pull/58): 38:22 frente a 74:00 planificados, falta escucha humana y los subtítulos quemados invaden contenido |
| Subtítulos WebVTT | 8/8 archivos, 460 cues | Estructural sí | [PR #65](https://github.com/Language-Center-Chile/automatiza-en-pasos/pull/65): 3 corregidos y 5 borradores; no activar pista visible mientras el MP4 conserve subtítulos quemados |
| Presentaciones | 8/8 candidatas | Documental/visual parcial | PR #40–#48; falta aprobación editorial y prueba final en el entorno de grabación |
| Guías del alumno | 7/7 Pasos versionados | Documental parcial | PR #63, #75, #69, #73, #70, #71 y #72; falta aprobación y prueba de descarga con rol estudiante |
| Evaluaciones | Pasos 1–7 localizados | No con rol estudiante | La matriz de prueba piloto mantiene las siete evaluaciones como no probadas |
| Descargables centrales | Workbook + cuaderno del estudiante preparados | Archivo sí; entrega no | [PR #68](https://github.com/Language-Center-Chile/automatiza-en-pasos/pull/68): falta descarga, duplicación y recepción del ZIP ficticio con cuenta privada |
| Landing y formulario | Copy v0.3, consentimiento y solicitud por correo preparados | Código sí; navegador/recepción no | [PR #51](https://github.com/Language-Center-Chile/automatiza-en-pasos/pull/51): falta revisión visual, prueba móvil y confirmación de llegada a la casilla |
| Checkout sandbox | Plan y proveedor candidato documentados | No ejecutado | Bloqueado hasta disponer del entorno Shiluv/Flow autorizado; no probar con dinero real |
| Entrega y soporte | Runbook y criterios documentados | No end-to-end | Falta probar alta, bienvenida, soporte, progreso y proyecto final con rol estudiante |

## Puertas de salida — ejecutar en este orden

### G1 — Decisión editorial de la serie audiovisual

- [ ] Resolver si los ocho MP4 abreviados son la base del piloto o si deben volver a renderizarse.
- [ ] Completar escucha humana de voz, pronunciación y ritmo.
- [ ] Corregir la convivencia entre subtítulos quemados y WebVTT.
- [ ] Registrar una versión identificable de MP4, subtítulo y transcripción por video.

**Criterio de salida:** 8/8 videos con aprobación editorial y paquete reproducible; no basta la validación de códec.

### G2 — Piloto privado con rol estudiante

Usar la matriz de Drive como registro de evidencia, sin crear otro checklist paralelo.

- [ ] Ingreso con cuenta privada y permisos mínimos.
- [ ] Navegación Bienvenida + Pasos 1–7 en orden.
- [ ] Reproducción completa de 8/8 videos.
- [ ] Activación reversible y revisión de 8/8 WebVTT, solo si no duplica subtítulos visibles.
- [ ] Descarga y apertura del workbook, cuaderno y 7/7 guías.
- [ ] Ejecución de evaluaciones 1–7 y registro correcto de resultados.
- [ ] Persistencia de progreso al salir y volver a ingresar.
- [ ] Prueba del canal de soporte y tiempo de respuesta.
- [ ] Carga del ZIP ficticio del proyecto final y verificación de recepción.

**Criterio de salida:** toda fila de la pestaña “Prueba piloto” tiene resultado, responsable, fecha y evidencia; no quedan estados “No probado” en el recorrido principal.

### G3 — Landing y captación

- [ ] Revisión visual en escritorio y móvil.
- [ ] Teclado, enlaces, anclas, consentimiento y política de privacidad.
- [ ] Solicitud ficticia con datos de prueba.
- [ ] Confirmación de apertura del correo y llegada a contacto@languagecenterchile.com.
- [ ] Comprobación de que precio, fecha, testimonios y promesas no aprobadas siguen fuera.

**Criterio de salida:** el formulario no pierde datos, no promete compra inmediata y existe evidencia de recepción autorizada.

### G4 — Checkout sandbox y entrega

Ejecutar únicamente cuando exista un entorno Shiluv/Flow autorizado y aislado de producción.

- [ ] Pago sandbox aprobado.
- [ ] Pago pendiente y rechazado.
- [ ] Confirmación repetida sin duplicar matrícula, documento ni correo.
- [ ] Firma o token inválido sin conceder acceso.
- [ ] Error de LMS con recuperación documentada.
- [ ] Reversa del piloto sin afectar cuentas reales.

**Criterio de salida:** pago sandbox → validación → documento → matrícula → bienvenida funciona y los fallos no conceden acceso ni duplican efectos.

### G5 — Aprobación final

- [ ] Evidencia de G1–G4 enlazada.
- [ ] Responsable y plazo de soporte definidos.
- [ ] Términos, devoluciones y tratamiento tributario aprobados.
- [ ] Katherine autoriza explícitamente publicación y primer cobro real.

## Criterio único de “listo para vender”

El producto se considera listo solo cuando **G1, G2, G3, G4 y G5 están aprobadas con evidencia**. Mientras una puerta permanezca abierta, el estado correcto es “candidato en QA”, aunque todos los archivos existan.

## Decisión concreta pendiente

**Katherine: aprobar o rechazar los ocho MP4 actuales como versiones abreviadas base del piloto LMS.**

- **Aprobar** habilita escucha editorial, corrección de subtítulos y G2 sin re-render completo.
- **Rechazar** devuelve la serie a producción desde los guiones maestros antes de cualquier piloto.

Esta decisión no autoriza publicación, despliegue, carga en producción ni cobro.

## Riesgo y reversibilidad

El documento solo consolida evidencia y orden de trabajo en una rama borrador. No modifica Drive, LMS, landing ejecutable, formulario, checkout, precios, alumnos ni producción. Puede revertirse con un único commit y no elimina ninguna fuente original.
