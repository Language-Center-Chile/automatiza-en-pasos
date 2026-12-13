# Automatiza tu Negocio en 7 Pasos — Landing candidata

Página estática de Language Center Chile, en alianza con Aleph Server. Se puede revisar localmente antes de publicar.

## Probar en local

Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre `http://127.0.0.1:8000/`.

Para repetir las pruebas de la lógica del menú y del formulario con datos ficticios, ejecuta `node --test test/landing.test.cjs` con Node.js. No se abre el cliente de correo ni se requiere instalar dependencias. La revisión en navegador y la recepción en el buzón se comprueban por separado.

## Solicitudes de información

Los botones «Solicitar información» llevan al formulario de la página. Tras validar los campos y el consentimiento, `script.js` prepara un correo para `contacto@languagecenterchile.com` y abre el cliente del visitante. El visitante decide si lo envía. Si el cliente no abre, el enlace de ayuda muestra el mismo buzón. El formulario nativo conserva ese destino cuando JavaScript está deshabilitado.

- En móvil y escritorio, prueba que los botones lleven al formulario. Usa datos ficticios.
- Comprueba que un nombre en blanco o la falta de consentimiento impidan continuar.
- Con datos válidos, revisa el destinatario y el asunto en el borrador. Cierra el borrador sin enviarlo. La apertura del cliente confirma la preparación del mensaje. La recepción en el buzón requiere una prueba autorizada por separado.

La ficha de MasterStudy tiene su propia configuración. Mientras el checkout de Shiluv esté pendiente, esta landing ofrece un recorrido de consulta por correo. El estado de los botones de compra de MasterStudy se comprueba en su ficha pública.

## Archivos

- `index.html` contiene el contenido y el formulario.
- `styles.css` contiene los estilos adaptables.
- `script.js` gestiona el menú móvil y la preparación del correo.
- `assets/` contiene los recursos gráficos.

### Desarrolladores

- Tiquitia: diseño y desarrollo.
