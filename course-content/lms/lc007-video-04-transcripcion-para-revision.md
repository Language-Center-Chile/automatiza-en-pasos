# Video 04 · n8n esencial

Automatiza tu Negocio en 7 Pasos · Lección 56654

**Transcripción para revisión.** Basada en el [WebVTT v2](https://drive.google.com/file/d/1cx7cPg1-3SuDNIub8ahcudAcNSM3N1sW/view). Los títulos y la práctica al final son ayudas de lectura. Falta cotejar la voz y la pantalla.

## 00:00.000 · Qué vamos a simular

Este es el Paso 4 de Automatiza tu Negocio en 7 Pasos. Convertiremos una parte pequeña del proceso en un flujo que podamos observar y probar. Usaremos n8n, pero no conectaremos correo, CRM, pagos ni una API. Trabajaremos con datos ficticios y un disparador manual. Si no existe una instancia de práctica autorizada, la persona puede seguir la demostración y completar el diseño sin contratar ni modificar infraestructura.

## 00:29.800 · Cómo iniciar y revisar un flujo

Un workflow es una secuencia de pasos conectados. Un nodo representa una tarea. Un disparador define cuándo comienza. Manual Trigger permite iniciar una ejecución con Execute Workflow y revisar la entrada y la salida de cada nodo.

Antes de ejecutar un ejemplo ajeno, hay que revisar sus nodos. Un disparador manual no vuelve seguro un flujo que contiene envíos, borrados o conexiones reales. Esta demostración no incluye esas acciones.

## 00:58.000 · Las nueve columnas de la hoja 4

La hoja 4 n8n esencial contiene nueve columnas: Flujo, Disparador, Entrada, Validación, Acción, Salida, Manejo de error, Responsable humano y Evidencia.

El ejemplo se llama Clasificar consulta ficticia. El disparador será manual. La entrada tendrá un identificador y un interés. La validación comprobará que ambos textos estén completos. La acción solo prepara un resultado dentro de n8n. Manejo de error detiene el caso para revisión humana y no envía mensajes.

## 01:31.600 · Cómo crear la entrada ficticia

En un flujo nuevo, agrega Manual Trigger y conecta Edit Fields, también llamado Set. Renombra el segundo nodo como Entrada ficticia. En JSON Output usa `lead_id` `DEMO-001` e `interes` Curso. Ejecuta el flujo y abre la salida para comprobar los dos campos.

Si aparece un error de JSON, revisa comillas, comas y llaves. No cambies configuraciones globales. Esta es una simulación: no recibió un formulario ni creó una oportunidad en el CRM.

## 02:02.000 · Qué comprueba el nodo IF

Conecta la entrada a un nodo IF. Agrega una condición de texto para `lead_id` con not empty y repite para `interes`. Combina ambas con AND. La salida verdadera conecta Resultado válido y devuelve `LISTO_PARA_REVISION`. La salida falsa conecta Revisión de dato y devuelve `DATO_INCOMPLETO` con motivo Revisar entrada.

No conectes un envío después. La palabra listo significa que una persona puede revisar el resultado. Esta validación solo detecta texto vacío y no valida identidad, correo, consentimiento ni calidad completa del dato.

## 02:37.200 · Cómo probar las dos salidas

Antes de cada ejecución, escribe el resultado esperado. Primero prueba `DEMO-001` y Curso. Debe llegar a Resultado válido y mostrar `LISTO_PARA_REVISION`.

Luego deja `interes` vacío. Debe tomar la salida falsa y mostrar `DATO_INCOMPLETO`. El rechazo previsto es un resultado correcto.

Si ambos casos recorren la misma rama, revisa condiciones, nombres de campo, y confirma que observas la ejecución nueva. Una pantalla verde solo demuestra que los nodos ejecutaron.

## 03:08.800 · Qué ocurre al repetir el identificador

Restaura la entrada válida y ejecuta dos veces con el mismo identificador. El flujo produce dos resultados porque no guarda eventos procesados. Registra la limitación Evento duplicado. Esta simulación espera dos ejecuciones sin efecto externo.

No afirmes que el flujo evita duplicados. Un sistema que crea registros o envía mensajes necesita idempotencia antes de conectar servicios reales. Distingue un rechazo previsto de una falla técnica.

## 03:37.400 · Cómo documentar las pruebas

Completa la tabla Pruebas con seis columnas: Caso, Dato de prueba, Resultado esperado, Resultado real, Estado y Evidencia o nota. Usa los estados No probado, Aprobado, Fallido o No aplica. Documenta Camino feliz, Dato incompleto y Evento duplicado.

No marques Aprobado sin ejecutar y observar. Guarda el diagrama y las evidencias. No publiques el flujo, no agregues un webhook productivo y no conectes credenciales. En el Paso 5 diseñaremos captación y seguimiento con los mismos límites.

---

## Práctica complementaria fuera de la locución

**Primero construye tu flujo.** Después puedes comparar tus cinco nodos con el [archivo JSON de referencia](lc007-paso-04-practica-n8n.json). El archivo incluye el flujo completo. Los dos ejemplos de abajo cambian solo la entrada.

Si tienes un entorno de práctica autorizado, descarga el archivo e impórtalo en un flujo nuevo y vacío. Antes de ejecutarlo, verifica que hay un disparador manual, una entrada, un IF y dos salidas de texto. Si aparecen otros nodos, se piden credenciales o la versión no reconoce los campos, detente. Mantén el flujo inactivo. Si solo lees el archivo, deja los casos en **No probado**.

Copia un ejemplo a la vez en **JSON Output** de **Entrada ficticia**. Antes de ejecutar, anota qué salida esperas. Usa solo el flujo de práctica con disparador manual y sin conexiones externas.

**1. Camino feliz** · Se espera `LISTO_PARA_REVISION` en la rama verdadera.

```json
{"lead_id": "DEMO-001", "interes": "Curso"}
```

**2. Dato incompleto** · Se espera `DATO_INCOMPLETO` en la rama falsa. Conserva la clave `interes` y deja su valor vacío.

```json
{"lead_id": "DEMO-001", "interes": ""}
```

**Comprobación adicional** · Con el interés en «Curso», vacía solo `lead_id`. Debes obtener `DATO_INCOMPLETO` y el motivo «Revisar entrada». Si el caso pasa por la rama verdadera, revisa que IF combine las dos condiciones con AND.

**3. Evento duplicado** · Vuelve al primer ejemplo y ejecútalo dos veces. Se esperan dos resultados válidos porque el flujo no recuerda los identificadores anteriores.

En la tabla **Pruebas**, registra lo que observaste en cada ejecución. Si solo seguiste la demostración, usa **No probado**.
