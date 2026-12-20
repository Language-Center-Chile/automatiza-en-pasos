# Video 07 · Implementación y pruebas finales

Automatiza tu Negocio en 7 Pasos · Lección 56657

**Transcripción para revisión.** Basada en el [WebVTT del video 07](https://drive.google.com/file/d/1kSVRf_pbRtQv_dLsdnOiTcEvmqIUUp27/view). Los títulos y la práctica final complementan la locución. Falta cotejar la voz y la pantalla.

**Antes de empezar** · Mantén la copia de práctica sin conexión de red. Si el destino cambió o el script de demostración no está disponible, detente antes de pulsar el botón.

## 00:00.000 · Qué vas a demostrar

Este es el Paso 7 de Automatiza tu Negocio en 7 Pasos. Durante el curso identificaste un proceso, ordenaste información, diseñaste instrucciones, modelaste un flujo, preparaste captación y construiste un MVP demostrable. El cierre no consiste en encender todas las herramientas. Consiste en demostrar qué funciona, registrar qué todavía no fue probado y decidir la próxima mejora con una persona responsable.

Hoy ejecutaremos una revisión final en entorno de prueba. No conectaremos producción, no enviaremos mensajes, no cobraremos y no otorgaremos accesos. Si una prueba depende de un servicio que aún no está configurado, su estado será No probado. Ese resultado es válido y más seguro que fingir una aprobación.

Abre la hoja “7 Implementacion” del workbook. Encontrarás tres bloques: Prueba final, Medición antes / después y Roadmap de 30 días.

## 00:57.700 · Cómo definir un resultado observable

La tabla Prueba final usa siete columnas: Prueba final, Resultado esperado, Estado, Evidencia, Riesgo si falla, Acción de reversa y Responsable. Antes de ejecutar, completa el resultado esperado y el responsable. No escribas “funciona” como expectativa. Describe un resultado observable, por ejemplo: “la persona llega al formulario, completa datos ficticios y recibe el aviso de modo demo sin envío”.

## 01:24.100 · Riesgo, reversa y estado

En Riesgo si falla anota la consecuencia real: pérdida de una consulta de prueba, duplicación, exposición de datos o bloqueo del recorrido. En Acción de reversa escribe cómo volver al estado anterior: desactivar el cambio, restaurar la copia versionada, retirar el enlace de prueba o volver al proceso manual.

Los estados disponibles son No probado, Aprobado, Fallido y No aplica. Aprobado requiere evidencia. Fallido significa que el sistema no coincidió con el resultado esperado, no significa que debas ocultar el caso.

## 01:58.300 · Recorrido principal, datos incompletos y duplicados

La primera prueba es Recorrido principal. Abre la landing local, navega al formulario, usa Demo Persona y un correo con dominio `.test`, y observa el aviso de modo demo. El resultado esperado es completar el recorrido sin envío externo.

La segunda prueba es Dato incompleto. Deja vacío un campo obligatorio. El resultado esperado es una indicación clara y ningún procesamiento. Si el formulario continúa silenciosamente, registra Fallido y detén la prueba.

La tercera prueba es Duplicado. Repite el mismo identificador o los mismos datos ficticios. Como la landing demo no tiene almacenamiento ni deduplicación, no puedes declarar que evita duplicados. Registra No probado y explica que la prueba técnica deberá realizarse cuando exista un destino controlado.

Para cada caso guarda una captura o nota reproducible. La evidencia debe mostrar el resultado, no datos personales. Si una captura contiene una URL privada, token o contacto real, descártala y repite con información ficticia.

## 03:05.500 · Servicio no disponible, privacidad y recuperación

La cuarta prueba es Servicio no disponible. Simula que el destino externo no existe manteniendo el formulario en modo demo. El resultado esperado es un aviso comprensible y ninguna promesa de envío. No desconectes servicios reales para crear esta evidencia.

La quinta prueba es Privacidad / permisos. Revisa archivos, capturas y variables visibles. El resultado esperado es no encontrar contraseñas, claves, tokens, listas reales o permisos excesivos. Si aparece un secreto, no lo copies en el workbook: retira el archivo de circulación, informa al responsable y rota la credencial mediante el proceso autorizado.

La sexta prueba es Recuperación. Identifica la rama y el commit de la copia. Describe cómo volver al estado anterior sin usar comandos destructivos: retirar el cambio propuesto o revertirlo mediante un commit revisable. El resultado esperado es que la versión previa siga disponible. No necesitas provocar una caída real ni ejecutar una reversa en producción. Debes demostrar que existe un camino de recuperación seguro y asignado.

## 04:14.600 · Qué medir

La tabla Medición antes / después utiliza seis columnas: Métrica, Antes, Después, Unidad, Cambio e Interpretación. Elige una métrica que puedas observar con el mismo caso. Por ejemplo, minutos para recorrer manualmente una consulta ficticia, cantidad de campos copiados o número de pasos hasta asignar revisión humana.

## 04:34.900 · Cómo interpretar el cambio

Realiza primero el recorrido manual de práctica y registra el valor en Antes. Luego ejecuta el MVP local y registra el valor en Después. La fórmula calcula Cambio como Después menos Antes. Un número negativo puede significar menos tiempo, un número positivo no siempre significa mejora. No uses cifras inventadas como resultado comercial.

Si no pudiste ejecutar ambas mediciones con el mismo criterio, deja las celdas vacías y escribe “medición pendiente” en Interpretación. Una demostración técnica no prueba aumento de ventas, ahorro permanente ni satisfacción del cliente.

## 05:11.900 · Plan de treinta días

El Roadmap de 30 días usa siete columnas: Prioridad, Acción, Responsable, Fecha objetivo, Métrica, Estado y Dependencia. Registra cuatro acciones de ejemplo. Prioridad Alta: aprobar editorialmente los ocho guiones. Prioridad Alta: grabar un video piloto y validar audio, pantalla, subtítulos y duración. Prioridad Alta: cargar un módulo piloto en el LMS elegido y recorrerlo como estudiante. Prioridad Media: preparar el checkout sandbox y documentar una compra de prueba sin cobro real.

Asigna un responsable por acción, una fecha dentro de los próximos treinta días y una métrica observable. Evita “avanzar curso”, escribe “un video piloto aprobado”, “un módulo navegable” o “una compra sandbox documentada”.

En Dependencia anota la decisión que debe ocurrir antes. Si no se ha elegido LMS o proveedor de pago, no presentes la carga o el checkout como tarea ejecutable.

## 06:10.400 · Qué falta para poder vender

Antes de activar producción, reúne la evidencia en una puerta de decisión. Deben existir guiones aprobados, videos finales, descargables probados, módulo piloto navegable, landing revisada, formulario con destino autorizado, checkout sandbox, entrega de acceso y QA del circuito completo. Cada elemento debe tener responsable y evidencia. Si uno falta, el estado general no es listo para vender. Puede ser listo para revisión, listo para piloto o bloqueado por decisión.

La aprobación de contenido no autoriza pagos. Una prueba de pago no autoriza publicación. Un formulario funcional no autoriza almacenar información sin reglas. Mantén estas decisiones separadas para saber exactamente qué se aprobó. En esta lección, el resultado correcto es un paquete verificable y una lista clara de pendientes, no una activación apresurada.

## 07:06.000 · Evidencia mínima para completar el paso

Completa la evidencia mínima: checklist final en entorno de prueba y roadmap con responsable, fecha y métrica. Cambia el Estado del módulo a Completado solo cuando esas evidencias existan, no porque terminaste de ver el video. Guarda la matriz, medición y roadmap junto al workbook. Usa nombres claros y conserva la versión anterior. No publiques enlaces, no hagas merge, deploy, cobros ni envíos desde esta actividad.

Al terminar, podrás explicar qué parte del sistema está demostrada, qué riesgos siguen abiertos y cuál es la próxima acción durante treinta días. Esa trazabilidad convierte una colección de herramientas en un proyecto que se puede revisar, mejorar y eventualmente vender. El siguiente paso fuera del contenido es producir y validar los ocho videos, cargar un módulo piloto y ejecutar el circuito comercial completo en sandbox antes de solicitar autorización para publicar.

---

## Práctica de cierre · ¿Qué puedes demostrar?

En una copia local aislada ves el aviso de demostración dos veces al repetir el mismo identificador. Guardaste una captura del segundo aviso. No hay almacenamiento ni conexión con un proveedor.

**Antes de consultar la guía**, anota qué viste, qué falta comprobar y qué harías si la prueba falla.

| Prueba | Qué permite concluir la evidencia disponible | Qué falta |
| --- | --- | --- |
| Recorrido principal | La captura muestra el aviso. | Documentar el recorrido completo y comprobar la ausencia de envíos. |
| Dato incompleto | Ambos intentos usaron los mismos datos. | Dejar un campo obligatorio vacío y observar el bloqueo. |
| Duplicado | Dos avisos no demuestran que se eviten registros repetidos. | Mantener «No probado» hasta disponer de un destino de prueba controlado. |
| Servicio no disponible | El aviso corresponde al modo demo. | Comprobar que comunica la limitación sin prometer entrega. |
| Privacidad y permisos | Una captura solo cubre lo que se ve en ella. | Revisar también archivos y permisos de la copia. |
| Recuperación | El aviso no identifica una versión anterior. | Localizar la versión anterior y asignar a una persona la recuperación. |

**Medición** · Si solo cronometraste el segundo recorrido, deja los valores comparativos vacíos y escribe «medición pendiente». Repite ambos recorridos con el mismo punto de inicio y de cierre.

**Siguiente acción** · Elige una de las pruebas pendientes. En tu plan de treinta días completa Prioridad, Acción, Responsable, Fecha objetivo, Métrica, Estado y Dependencia. Define qué evidencia permitiría cambiar el estado sin activar servicios reales.
