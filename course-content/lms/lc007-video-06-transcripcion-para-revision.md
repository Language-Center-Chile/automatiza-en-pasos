# Video 06 · Producto mínimo viable (MVP)

Automatiza tu Negocio en 7 Pasos · Lección 56656

**Transcripción para revisión.** Basada en el [WebVTT del video 06](https://drive.google.com/file/d/1Uas1Ufuvn4-EfyIpqNy4gK0BJP5UYdM8/view). Los títulos y la nota de práctica son ayudas de lectura. Falta cotejar voz y pantalla.

**Práctica sin conexión** · Descarga [el simulador del Paso 6](lc007-practica-mvp-local.html) con el botón de descarga del archivo en GitHub y ábrelo en tu navegador. El simulador reúne la página, el estilo y el código en un único archivo. Si el código no carga, el botón queda desactivado. Usa solo los ejemplos ficticios.

**Si revisas la página original del video** · Trabaja en una copia local sin conexión de red. El formulario apunta a un servicio externo con un marcador. El modo demo depende de que se cargue `script.js`. Si falta el archivo, el marcador cambió o no puedes aislar la copia, detente antes de pulsar el botón.

## 00:00.000 · Qué puede demostrar una copia local

Este es el Paso 6 de Automatiza tu Negocio en 7 Pasos. Elegiremos la parte mínima que puede mostrarse y probarse sin construir todo el sistema. La pregunta será si una persona comprende la propuesta, llega al formulario y completa campos en una copia local. No publicaremos la landing, no conectaremos el formulario y no procesaremos datos reales. Abre la hoja MVP del workbook.

## 00:25.800 · Las seis respuestas de la ficha

Completa seis respuestas antes de editar: Problema que resuelve, Usuario principal, Entrada, Resultado, Fuera de alcance y Ubicación de prueba. La entrada será abrir una copia local. El resultado será llegar al formulario, completar datos ficticios y recibir un aviso demo sin envío. Fuera de alcance quedan pagos, acceso al curso, correo, WhatsApp, analítica, publicación y automatizaciones. Registra una rama o carpeta real. No inventes una URL pública.

## 00:56.500 · Del inicio al diagnóstico

La landing de práctica usa `index.html`, `styles.css`, `script.js` y recursos visuales. Abre `index.html` en un navegador local. El recorrido tiene cuatro puntos: comprender el objetivo, usar un botón que lleve a la sección de diagnóstico, completar el formulario con datos ficticios y observar el aviso de modo demo. Esta prueba revisa comprensión, navegación y comportamiento seguro. No aprueba textos, precios, imágenes ni planes.

## 01:27.500 · Cómo reconocer el modo demo

Usa Demo Persona, demo@example.test, +56 9 0000 0000 y Consulta ficticia. Antes de presionar el botón revisa el atributo action. Debe conservar el marcador `REEMPLAZAR_ID` o un destino local autorizado. Si aparece una URL productiva, una automatización o una cuenta real, detén la prueba. El resultado esperado es impedir el envío y mostrar un aviso demo.

Luego deja un campo obligatorio vacío. El navegador o el script debe impedir continuar y explicar qué falta.

## 02:03.300 · Cómo pedir una revisión de código

El uso de un asistente de código es opcional. Un prompt seguro es: Inspecciona esta copia local. No instales dependencias, no uses credenciales, no conectes servicios y no publiques. Propón una lista de comprobación para el recorrido desde el inicio hasta el formulario. No modifiques archivos hasta mostrar el plan.

Si autorizas un cambio pequeño, hazlo en una rama separada, limita el alcance al archivo necesario, revisa el diff y ejecuta las validaciones. El asistente no decide qué promesa comercial es válida ni cuándo publicar.

## 02:38.900 · Ocho controles y sus estados

El checklist usa Control, Estado, Evidencia y Responsable. Los ocho controles revisan comprensión, recorrido, campos, errores, ausencia de secretos, control de versiones, repetibilidad y reversibilidad. Todos comienzan en No probado.

Una simulación o una pantalla diseñada no cambia el estado. Aprobado exige una prueba ejecutada en un entorno autorizado y evidencia del resultado. Fallido registra una diferencia observable. No aplica exige una razón.

## 03:09.900 · Cuatro pruebas para documentar

Caso uno, recorrido feliz: abre la página, identifica la propuesta, navega al formulario, completa datos ficticios y observa el aviso demo.

Caso dos, campo obligatorio vacío: espera una indicación clara y ningún envío.

Caso tres, destino no autorizado: detecta una URL externa, no la visites y registra el hallazgo.

Caso cuatro, repetibilidad: sigue las instrucciones en otra ventana o con otra persona.

Anota resultado esperado, resultado real y evidencia. Si no ejecutaste el caso, conserva No probado.

## 03:46.700 · Qué entregar antes del Paso 7

La entrega contiene la Ficha del MVP, el Checklist con evidencia, cuatro casos y una ubicación versionada. Declara qué permanece fuera de alcance. Esta prueba no aprueba la landing comercial, precios, testimonios, imágenes finales, proveedor del formulario, pago, acceso, protección de datos ni publicación.

Guarda capturas sin información real. No hagas merge, deploy ni conexión externa desde la lección. En el Paso 7 reunirás evidencias, ejecutarás pruebas finales y prepararás un roadmap de treinta días.

---

## Práctica complementaria · ¿Qué demuestra cada aviso?

En el simulador, usa los valores ficticios de la lectura en Nombre, Email y WhatsApp. Escribe «Consulta ficticia» en el campo opcional «Consulta (opcional)».

| Prueba | Resultado esperado | Qué anotar |
| --- | --- | --- |
| Completa los tres campos obligatorios | Aparece «Formulario en modo demo» | Texto visible y si la página permanece en el formulario. |
| Borra el nombre y vuelve a probar | Aparece «Revisa los campos obligatorios y el formato del email.» | Qué campo se señala y si el aviso permite corregirlo. |
| El destino cambió o falta el script | Detén la práctica antes de pulsar el botón | Qué cambió en la copia, sin visitar el destino. |
| Repite el primer caso en otra ventana sin conexión | Se reproduce el aviso de demostración | Versión de la copia y diferencias entre las dos ejecuciones. |

El aviso por sí solo no demuestra que no hubo solicitudes de red. Si no comprobaste ese punto, conserva **No probado** para ese control. No vuelvas a conectar la red mientras la página de práctica esté abierta.
