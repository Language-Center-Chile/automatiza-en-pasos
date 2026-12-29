# Paquete de sustitución controlada de descargables

Producto: **Automatiza tu Negocio en 7 Pasos**

Estado: **PREPARADO PARA PRUEBA PRIVADA — NO PUBLICAR**

Fecha de corte: **11 de diciembre de 2026**

## Propósito

Dejar una única referencia operativa para sustituir, cuando exista autorización, los dos descargables del curso que no coinciden con sus fuentes corregidas. Este documento no autoriza cambios en WordPress, MasterStudy ni producción.

## Fuentes revisadas

- [Workbook servido actualmente por el LMS](https://languagecenterchile.com/wp-content/uploads/2026/11/Workbook-Automatiza-7-Pasos.xlsx)
- [Workbook de referencia con fórmula corregida](https://chatgpt.com/library?file_id=libfile_f7ffc475d0108191bdf2511d95887167&account_id=personal)
- [Workbook con validación de listas para QA privado](https://docs.google.com/spreadsheets/d/1BPj3S_t1U2Iz_TU2vDWgw71QUluCD5ze/edit?usp=drivesdk&ouid=105378616665650908140&rtpof=true&sd=true) y [comparación con el XLSX público](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7639299201)
- [Cuaderno servido actualmente por el LMS](https://languagecenterchile.com/wp-content/uploads/2026/11/Cuaderno-del-estudiante-Automatiza-7-Pasos.pdf)
- [Cuaderno maestro en Google Docs](https://docs.google.com/document/d/1FaiNYUVcwkOiHGFGvAmvcCLz8A31gfs9jvVxI6PKTnU/edit)
- [PDF privado anterior del cuaderno](https://drive.google.com/file/d/1u7DcrxMBdGog9VlBz2Jz6rTUyl7J8jEm/view)
- [Hallazgo y cotejo QA](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7225564161)
- [Verificación de la fórmula corregida](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7228786498)
- [PDF candidato vigente y verificación del enlace de entrega](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7427054723)
- [Autorización registrada de la prueba privada](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7428549346)
- [ZIP ficticio para la prueba de recepción](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7431314059) y [cotejo del paquete](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7586709065)

## Baseline del paquete candidato

| Recurso | Nombre de entrega | Bytes | SHA-256 | Control principal |
|---|---|---:|---|---|
| Workbook para QA privado | `Workbook-candidato-validacion.xlsx` | 21.370 | `e5fb8177b98514718586cb7c2996a9fc7d18cd5a78106f1ed41f05e8cce6b262` | `4 n8n esencial!I15` excluye `No aplica` y `No probado`. Ocho listas usan alerta de detención. |
| Cuaderno exportado desde el maestro actual | `Cuaderno-del-estudiante-Automatiza-7-Pasos.pdf` | 213.491 | `f0727481149bfdef304bc2f23f276d3341ffdebaf1ae4a15b6a9e3b21427e4f0` | 14 páginas A4; un ZIP con las evidencias de los siete pasos y enlace a «Proyecto final — entrega única» (56834). |

El workbook anterior de 21.116 bytes (SHA-256 `61538c4fe8213794e46b780b7eb5de2f9e50b39dbc8e85d921088a156bb88cfb`) queda como referencia de comparación. Usar la copia de 21.370 bytes para el QA privado. Si Katherine autoriza una sustitución posterior, el nombre público seguirá siendo `Workbook-Automatiza-7-Pasos.xlsx`.

## Diferencias comprobadas

### Workbook

La versión pública registrada por QA mide 21.182 bytes y tiene SHA-256 `9f2a7f87623916ce2faa1174dd1611467b90aabca7b43bba7648f48337bffe4e`. Su fórmula contabiliza `No aplica` en el denominador.

La versión candidata contiene nueve hojas y conserva el resto del libro. Su fórmula en `4 n8n esencial!I15` es:

```text
IF(COUNTIF(E16:E22,"Aprobado")+COUNTIF(E16:E22,"Fallido")=0,0,
COUNTIF(E16:E22,"Aprobado")/
(COUNTIF(E16:E22,"Aprobado")+COUNTIF(E16:E22,"Fallido")))
```

Resultados de aceptación:

| E16:E22 | Resultado esperado de I15 |
|---|---:|
| Sin pruebas ejecutadas | 0 % |
| Un `Aprobado` y un `No aplica` | 100 % |
| Un `Aprobado`, un `Fallido`, un `No aplica` y cuatro `No probado` | 50 % |

**Control de entrada en Excel pendiente.** La copia de QA configura `showErrorMessage="1"` y `errorStyle="stop"` en las siete listas de estado y en `4 n8n esencial!E16:E22`. Abrir una copia descartable. Probar por separado la escritura y el pegado de una errata en `4 n8n esencial!B4` y `E17`. Conservar un `Aprobado` en `E16`. Anotar si Excel rechaza o señala cada entrada. Si algún caso pasa sin aviso, detener la propuesta de sustitución hasta corregirlo. Restaurar los valores válidos y repetir los tres casos de `I15`; la comparación local ya dio 0 %, 100 % y 50 %.

### Cuaderno

La versión pública registrada por QA mide 209.514 bytes y tiene SHA-256 `0263e8aebcb45787879cd1138be4a261d9f8a8a1f36c51df27b330f482f347f0`.

La exportación actual del maestro abre correctamente, tiene 14 páginas A4 y no está cifrada. Se renderizaron las catorce páginas, se inspeccionaron la portada y el cierre y se comprobó que el vínculo del PDF apunta a la actividad 56834. El cambio en el texto del maestro se limitó al párrafo `Entrega final`. La aceptación del ZIP sigue pendiente de prueba con el rol estudiante.

**Actualización editorial del 12 de diciembre.** La [copia revisable con el Paso 4 sincronizado](https://docs.google.com/document/d/13o-27hEvb_61PFdQ7ASZeOm0pro96_LdUHkrbdvSjDg/edit) está vinculada al [PR borrador #74](https://github.com/Language-Center-Chile/automatiza-en-pasos/pull/74). El PDF de la tabla sigue vigente para la prueba privada ya autorizada. Si Katherine aprueba la copia como maestro, el responsable editorial debe exportar un PDF nuevo, verificar las opciones del Paso 4, confirmar que el enlace sigue apuntando a la actividad 56834, y actualizar el enlace, los bytes y el SHA-256 de la tabla. Antes de la entrega, el responsable LMS repite la prueba con el nuevo PDF.

### Cuaderno rellenable de Josué — candidato alternativo, no sustituye el baseline

El [QA con rol estudiante del 28 de diciembre](https://github.com/KatherineStehberg/ksl-orquestador/issues/24#issuecomment-8158905745) constató que el PDF servido no era rellenable. El [primer QA del candidato interactivo](https://github.com/KatherineStehberg/ksl-orquestador/issues/24#issuecomment-8162118909) verificó el guardado de una respuesta. El 29 de diciembre se amplió la comprobación a todo el formulario, en copias locales y sin modificar el original.

| Identificación y prueba | Resultado |
|---|---|
| `Cuaderno-AN7P-rellenable-PARA-REVISION.pdf` | 173.155 bytes; 23 páginas; SHA-256 `dac132ae1b9daa60ff4a43c1303d5575961162edd0fc7cd61c647855e7b5da3b`. MD5 coincide con Drive. |
| Guardar, reabrir, cambiar y volver a reabrir (pypdf 6.21.4) | 111/111 campos por ciclo (48 de texto con tildes y 63 grupos de opciones). En los 293 controles visuales se confirmó la correspondencia con el valor guardado y, en los grupos, una sola opción seleccionada. |
| Comprobación visual de muestra | La página 21 renderizada con Poppler muestra las selecciones del segundo ciclo. Las selecciones fueron sintéticas; no son una pauta docente. |
| Cierre | Una sola entrega ZIP y vínculo a la actividad 56834 en la última página; no se abrió ni se envió un archivo. |

**Bloqueo editorial:** el Paso 7 indica «[POR CONFIRMAR]» y propone 14/20. **Decisión de Katherine: confirmar si 14/20 será el umbral del Paso 7**. No inferirlo del 80 % de los quizzes del LMS: son instrumentos distintos. El candidato no se distribuye con la nota interna. Si se regenera, actualizar tamaño y SHA-256 y repetir el guardado de los campos, la revisión visual y el cotejo del enlace.

**Prueba pendiente con rol estudiante, únicamente en el entorno privado autorizado:** descargar una copia de la versión regenerada en lugar de escribir en la previsualización; completar un campo de texto y un grupo de opciones con datos ficticios; guardar localmente, cerrar y volver a abrir. Repetir en escritorio y móvil anotando visor, versión y persistencia; si un visor no conserva los cambios, indicar un visor alternativo verificado y repetir. Incluir solo la copia ficticia guardada en el ZIP de prueba y seguir el paso 7 de la secuencia para comprobar recepción sin duplicar una entrega previa. Hasta contar con esa evidencia, el estado es `QA_LOCAL_CONFORME / QA_LMS_PENDIENTE`. No cambiar el baseline de 14 páginas para la prueba ya documentada ni reemplazar los descargables públicos.

## Secuencia autorizable y reversible

1. Usar el baseline con la [autorización ya registrada para la prueba privada](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7428549346). El responsable LMS confirma que puede entrar al curso o a su copia de prueba con la cuenta de estudiante matriculada y autorizada antes de realizar cualquier carga.
2. Descargar los dos archivos públicos vigentes y conservarlos con fecha, bytes y SHA-256 como copia de reversa.
3. Descargar el [XLSX candidato](https://docs.google.com/spreadsheets/d/1BPj3S_t1U2Iz_TU2vDWgw71QUluCD5ze/edit?usp=drivesdk&ouid=105378616665650908140&rtpof=true&sd=true) y el [PDF candidato](https://drive.google.com/file/d/1XC9Vs_0zymdW-ylsFaCihAwceEmlFUg_/view?usp=drivesdk) desde la carpeta privada de revisión. Cotejar el SHA-256 de ambos archivos con la tabla. Para un PDF reexportado, registrar su hash y repetir el control de 14 páginas, render, texto y destino del enlace.
4. Cargar los candidatos en una ubicación privada o de staging. No reemplazar todavía las URL públicas.
5. Ingresar con un rol estudiante autorizado y descargar ambos candidatos.
6. Abrir el workbook y ejecutar los tres casos de aceptación de `I15` y el control de escritura y pegado en Excel, en una copia descartable.
7. Abrir el PDF, recorrer las catorce páginas y abrir desde el enlace la actividad 56834. Con el rol estudiante autorizado, comprobar si la actividad ya registra el [ZIP ficticio de prueba](https://github.com/KatherineStehberg/ksl-orquestador/issues/127#issuecomment-7431314059). Si aún no hay entrega, subirlo una sola vez en la prueba privada. Volver a abrir la actividad y comprobar que MasterStudy muestre el archivo recibido.
8. Registrar navegador, dispositivo, fecha, resultado, bytes y hashes obtenidos desde el LMS.
9. Solo con los controles aprobados y autorización explícita, sustituir cada archivo conservando el nombre público.
10. Volver a descargar desde las URL públicas, cotejar los hashes y probar el recorrido como estudiante.
11. Si un hash, descarga, fórmula o página no coincide, restaurar de inmediato los dos archivos respaldados. No dejar una sustitución parcial.

## Quality Gate

- [x] Autorización de Katherine registrada para la prueba privada.
- [ ] Respaldo de ambos archivos públicos con hashes.
- [ ] Workbook de QA: 21.370 bytes y hash esperado.
- [ ] PDF candidato: 14 páginas A4, hash vigente y texto final correcto.
- [ ] Prueba privada con rol estudiante.
- [ ] Tres casos de `I15` aprobados.
- [ ] Entradas fuera de lista verificadas en Excel por escritura y pegado, tanto en estado de módulo como en resultado n8n.
- [ ] Descarga del PDF y revisión de las catorce páginas aprobadas.
- [ ] El rol estudiante abrió la actividad desde el PDF y se comprobó la recepción del ZIP ficticio.
- [ ] Evidencia de escritorio y móvil registrada.
- [ ] Reversa probada o documentada antes de la sustitución.
- [ ] Sustitución pública autorizada por separado.

## Registro mínimo de evidencia

| Campo | Valor |
|---|---|
| Responsable | |
| Fecha y hora Chile | |
| Entorno | Privado / staging / producción |
| Rol | Estudiante autorizado |
| Navegador y dispositivo | |
| Hash workbook descargado | |
| Casos I15 | 0 % / 100 % / 50 % |
| Escritura y pegado fuera de lista en Excel | Resultado por celda y tipo de entrada |
| Hash PDF descargado | |
| Páginas PDF | 14 |
| Actividad 56834 y recepción del ZIP ficticio | |
| Resultado | Aprobado / Bloqueado |
| Evidencia | Enlace o identificador |
| Reversa requerida | Sí / No |

## Acceso pendiente y decisión posterior

El responsable LMS realiza la prueba cuando disponga de la sesión de estudiante de QA matriculado. Registra el resultado en [#127](https://github.com/KatherineStehberg/ksl-orquestador/issues/127). Tras la verificación, Katherine decide si autoriza sustituir ambos descargables en producción.
