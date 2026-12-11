# Evaluación del Paso 4 — n8n esencial

**Automatiza tu Negocio en 7 Pasos**

**Versión estudiante · PARA REVISIÓN**

## Objetivo

Comprobar que puedes diseñar un flujo manual y reversible, validar entradas ficticias, interpretar rutas de éxito y rechazo y documentar pruebas sin conectar servicios productivos.

## Instrucciones

- Tiempo sugerido: 20–25 minutos.
- Puntaje total: 20 puntos.
- Usa únicamente datos ficticios.
- No ingreses credenciales, datos personales, API, webhooks, pagos ni servicios externos.
- Si no existe una instancia de práctica autorizada, responde mediante diseño y simulación. Registra el estado como **No probado**.
- Esta versión no contiene respuestas ni pauta docente.

## Parte A — Comprensión (8 puntos)

Marca una alternativa. Cada respuesta correcta vale 1 punto.

### 1. ¿Cuál es el propósito del Manual Trigger en el ejercicio?

- [ ] A) Publicar un webhook.
- [ ] B) Recibir pagos automáticamente.
- [ ] C) Ejecutar el flujo bajo control de la persona.
- [ ] D) Enviar mensajes comerciales.

### 2. ¿Cuál conjunto contiene solamente campos de la ficha de diseño del workbook?

- [ ] A) Flujo, Disparador, Entrada, Validación, Acción, Salida, Manejo de error, Responsable humano y Evidencia.
- [ ] B) Cliente, Precio, Descuento, Pago y Factura.
- [ ] C) Fecha, Campaña, Presupuesto y ROI.
- [ ] D) Usuario, Contraseña, Token y API.

### 3. Para considerar válida la entrada de demostración, ¿qué condición debe cumplirse?

- [ ] A) Que el flujo esté publicado.
- [ ] B) Que exista una tarjeta de crédito.
- [ ] C) Que se envíe un correo.
- [ ] D) Que `lead_id` e `interes` estén completos.

### 4. ¿Qué resultado corresponde a la ruta válida?

- [ ] A) `DATO_INCOMPLETO`.
- [ ] B) `LISTO_PARA_REVISION`.
- [ ] C) `PAGO_APROBADO`.
- [ ] D) `MENSAJE_ENVIADO`.

### 5. ¿Qué resultado corresponde a una entrada incompleta?

- [ ] A) `VENTA_CERRADA`.
- [ ] B) `LISTO_PARA_REVISION`.
- [ ] C) `DATO_INCOMPLETO` con motivo “Revisar entrada”.
- [ ] D) `USUARIO_CREADO`.

### 6. ¿Cuál conjunto contiene las seis columnas de la hoja de pruebas?

- [ ] A) Canal, Audiencia, Copy, Creatividad, Fecha y Gasto.
- [ ] B) Nombre, Correo, Teléfono, Empresa, Cargo y Región.
- [ ] C) Riesgo, Impacto, Costo, Plazo, Dueño y Presupuesto.
- [ ] D) Caso, Dato de prueba, Resultado esperado, Resultado real, Estado y Evidencia o nota.

### 7. ¿Cuáles son los estados permitidos para una prueba?

- [ ] A) No probado, Aprobado, Fallido y No aplica.
- [ ] B) Nuevo, Contactado, Oferta y Cerrado.
- [ ] C) Idea, Diseño, Producción y Venta.
- [ ] D) Pendiente, Pagado, Reembolsado y Vencido.

### 8. En el caso “Evento duplicado”, ¿qué afirmación es correcta?

- [ ] A) El flujo elimina automáticamente el duplicado.
- [ ] B) El ejercicio observa dos resultados sin efecto externo; la deduplicación aún no está implementada.
- [ ] C) El flujo cobra dos veces.
- [ ] D) El flujo envía un mensaje real.

## Parte B — Aplicación (12 puntos)

**Caso:** una organización ficticia quiere clasificar consultas de interés sin conectar correo, CRM ni mensajería.

### 1. Completa la ficha de diseño (4 puntos)

Usa los nueve campos del workbook para el flujo “Clasificar consulta ficticia”:

| Campo | Respuesta |
| --- | --- |
| Flujo |  |
| Disparador |  |
| Entrada |  |
| Validación |  |
| Acción |  |
| Salida |  |
| Manejo de error |  |
| Responsable humano |  |
| Evidencia |  |

### 2. Describe el flujo de cinco nodos (2 puntos)

Incluye: **Manual Trigger → Entrada ficticia (Edit Fields) → IF → Resultado válido (true) / Revisión de dato (false)**.

Respuesta:

________________________________________________________________________________

________________________________________________________________________________

### 3. Define dos entradas de prueba (2 puntos)

- Entrada válida sugerida: `{"lead_id":"DEMO-001","interes":"Curso"}`.
- Entrada incompleta: omite uno de los dos campos o déjalo vacío.

| Entrada | Datos ficticios usados |
| --- | --- |
| Válida |  |
| Incompleta |  |

### 4. Registra tres casos en la tabla de pruebas (3 puntos)

Usa exactamente las seis columnas y los casos **Camino feliz**, **Dato incompleto** y **Evento duplicado**. Emplea solamente los estados **No probado**, **Aprobado**, **Fallido** o **No aplica**.

| Caso | Dato de prueba | Resultado esperado | Resultado real | Estado | Evidencia o nota |
| --- | --- | --- | --- | --- | --- |
| Camino feliz |  |  |  |  |  |
| Dato incompleto |  |  |  |  |  |
| Evento duplicado |  |  |  |  |  |

### 5. Explica el límite del prototipo (1 punto)

Indica por qué el caso duplicado no vuelve el flujo apto para producción y qué control sigue sin implementarse.

Respuesta:

________________________________________________________________________________

________________________________________________________________________________

## Registro del estudiante

- Nombre o identificador ficticio: ______________________________________________
- Evidencia entregada: _________________________________________________________
- Estado: ☐ Completado  ☐ No probado  ☐ Requiere revisión
- Observaciones: ______________________________________________________________

## Recordatorio de seguridad

Completar esta evaluación no autoriza publicar, conectar servicios, enviar mensajes, tratar datos reales ni activar pagos. Una simulación debe registrarse como simulación y una prueba sin evidencia debe conservar el estado **No probado**.
