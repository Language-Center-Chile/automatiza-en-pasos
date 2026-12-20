# Video 05 · Captación y seguimiento

Automatiza tu Negocio en 7 Pasos · Lección 56655

**Transcripción para revisión.** Basada en el [WebVTT del video 05](https://drive.google.com/file/d/10XjmCwwjmt5QRpsy3MAnxZAQw3mExwyI/view). Los títulos y el ejercicio final orientan la lectura. Falta cotejar voz y pantalla.

## 00:00.000 · Qué vas a diseñar

Este es el Paso 5 de Automatiza tu Negocio en 7 Pasos. Diseñaremos el recorrido que sigue una consulta desde su ingreso hasta la revisión humana. No conectaremos WhatsApp, correo, calendarios ni CRM. Tampoco enviaremos mensajes. Abre la hoja Captacion del workbook. La evidencia será el recorrido documentado, tres mensajes y cinco controles de calidad.

## 00:24.000 · Las nueve columnas del recorrido

La hoja 5 Captacion usa nueve columnas: Momento, Canal, Objetivo, Mensaje o acción, Dato mínimo, Consentimiento, Espera, Condición de salida y Responsable. Para el ejemplo, la entrada será un formulario de prueba y el próximo paso será una revisión humana. En Dato mínimo registra nombre ficticio, contacto ficticio e interés. La elección del canal describe el recorrido, pero no autoriza una integración.

## 00:51.000 · Consentimiento y condiciones de salida

La columna Consentimiento obliga a registrar una decisión visible. Para esta práctica selecciona Requerido. No marques Obtenido porque no existe una prueba real.

La condición de salida detiene el recorrido si falta consentimiento, si la persona pide no continuar o si el caso requiere atención humana. El consentimiento corresponde al canal y al propósito explicado.

Antes de activar un sistema real, revisa las reglas vigentes y las obligaciones de la organización.

## 01:20.200 · Cómo elegir el canal

Formulario, calendario, mensajería y CRM son rutas posibles. Compara dónde comienza la consulta, qué dato mínimo necesitas, cómo queda registrada, quién responde las excepciones y cómo se detiene el seguimiento.

Para completar este paso no debes contratar ni conectar ninguna opción. Elige la ruta más simple que puedas explicar y probar. Una tabla y revisión manual pueden resolver el objetivo inicial del MVP.

## 01:46.800 · Tres mensajes de práctica

Ahora prepararemos tres mensajes. No incluyas datos reales ni los envíes.

**Mensaje uno, confirmación**

> Hola, Demo Persona. Recibimos tu consulta sobre el taller. Una persona la revisará antes de continuar. Si prefieres no seguir, indícalo en tu respuesta.

**Mensaje dos, calificación**

> Para preparar la revisión, ¿qué objetivo o proceso te gustaría mejorar? No compartas contraseñas, datos de pago ni información sensible.

**Mensaje tres, próximo paso**

> Retomamos tu consulta. Responde CONTINUAR si deseas que una persona revise el próximo paso, o CERRAR si prefieres terminar el seguimiento.

Las palabras CONTINUAR y CERRAR son parte del diseño. No existe un bot activo interpretándolas. En el workbook distribuye estos textos entre Confirmación, Seguimiento 1 y Seguimiento 2.

## 02:39.800 · Cuatro consultas simuladas

Simularemos cuatro casos, cada uno con su propio identificador ficticio. Usa Demo Persona, interés Taller y canal Formulario.

- DEMO-LEAD-005 recorre los cuatro momentos y termina en revisión humana.

- DEMO-LEAD-006 llega sin interés y se detiene en Ingreso.

- DEMO-LEAD-007 responde CERRAR y no crea seguimientos.

- DEMO-LEAD-008 entra dos veces y documenta el riesgo de duplicado, porque la deduplicación no está implementada.

Marca cada resultado como simulación. Una lectura en pantalla no demuestra que un proveedor entregue un mensaje. Por eso cada estado sigue siendo No probado.

## 03:20.500 · Los cinco controles de calidad

En QA de captación encontrarás cinco controles: el destino es de prueba, los campos mínimos llegan completos, el usuario recibe confirmación, existe salida o contacto humano y no se envían mensajes duplicados. Los cinco comienzan en No probado. En esta lección no conectamos ningún canal, así que ninguno se ejecuta de verdad. La simulación es evidencia de diseño, pero conserva el estado No probado.

Un control cambia a Aprobado solo después de ejecutar la prueba en un destino autorizado y guardar evidencia. Si el resultado no coincide, márcalo Fallido. Usa No aplica solo cuando el control no corresponde y escribe la razón.

## 04:00.300 · Qué entregar y qué falta para activar el flujo

Tu entrega del Paso 5 contiene la tabla completa, los tres mensajes y el control de calidad con estados honestos. Guarda una copia del workbook sin datos personales.

Antes de activar faltan el canal autorizado, un responsable, reglas vigentes, un destino de prueba y un mecanismo contra duplicados. No conectes credenciales ni publiques formularios desde esta lección.

En el Paso 6 transformarás una parte del recorrido en un MVP visible y documentado.

---

## Práctica complementaria · ¿Dónde se detiene cada consulta?

Sin abrir ni conectar un canal, cubre la última columna y anota qué harías en cada caso. Después compara tu respuesta con la guía. Conserva **Requerido** en Consentimiento y **No probado** en los cinco controles. El recorrido completo solo representa el diseño.

| Caso | Qué cambia | Resultado esperado en el papel |
| --- | --- | --- |
| DEMO-LEAD-005 | Los campos están completos | Dibuja Ingreso → Confirmación → Seguimiento 1 → Seguimiento 2 y señala quién revisa el caso. |
| DEMO-LEAD-006 | Falta el interés | Detén el recorrido en Ingreso. Anota qué dato falta. |
| DEMO-LEAD-007 | La persona responde CERRAR | Termina el recorrido. No programes otro seguimiento. |
| DEMO-LEAD-008 | El mismo identificador entra dos veces | Marca ambas entradas y documenta el riesgo de duplicación. El diseño aún no bloquea la segunda. |

**Pregunta de cierre** · Si una persona completa todos los campos pero pide que no la contacten, ¿qué condición tiene prioridad?

**Respuesta** · Su petición de detener el contacto. Tener todos los campos completos no autoriza el seguimiento.
