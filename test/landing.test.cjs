const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const script = readFileSync(join(__dirname, "..", "script.js"), "utf8");

function landing({ valid = true, query = "" } = {}) {
  const location = { href: "", search: query };
  const window = { location };
  const callbacks = {};
  const classes = new Set();
  const attributes = {};
  const navigation = { classList: { add() {} }, addEventListener(event, fn) { callbacks[event] = fn; } };
  const header = { classList: { add() {} } };
  const toggle = {
    parentElement: navigation,
    closest() { return header; },
    addEventListener(event, fn) { callbacks[event] = fn; },
    setAttribute(name, value) { attributes[name] = value; },
    focus() { this.focused = true; },
  };
  const menu = {
    classList: {
      contains(name) { return classes.has(name); },
      toggle(name, open) { if (open) classes.add(name); else classes.delete(name); },
    },
    querySelectorAll() { return []; },
  };
  const form = {
    elements: {
      nombre: { value: "Persona ficticia" },
      email: { value: "consulta@example.org" },
      mensaje: { value: "Línea 1\nLínea 2\r\nLínea 3 & 😀" },
    },
    addEventListener(event, fn) { callbacks[event] = fn; },
    checkValidity() { return valid; },
    reportValidity() { this.reported = true; },
  };
  const status = { classList: { add() {} } };
  const elements = { "nav-menu": menu, "lead-form": form, "form-status": status };
  const document = { querySelector: () => toggle, getElementById: id => elements[id] };
  runInNewContext(script, { document, window, URLSearchParams });
  return { attributes, callbacks, form, location, toggle };
}

test("un formulario inválido conserva la navegación y marca el error", () => {
  const { callbacks, form, location } = landing({ valid: false });
  let prevented = false;
  callbacks.submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(form.reported, true);
  assert.equal(location.href, "");
});

test("la consulta válida prepara exclusivamente el destinatario y los campos aprobados", () => {
  const { callbacks, location } = landing({ query: "?utm_source=web&utm_content=%26bcc%3Dunknown%40example.org" });
  callbacks.submit({ preventDefault() {} });
  const uri = new URL(location.href);
  assert.equal(uri.protocol, "mailto:");
  assert.equal(uri.pathname, "contacto@languagecenterchile.com");
  assert.deepEqual(Array.from(uri.searchParams.keys()), ["subject", "body"]);
  assert.equal(uri.searchParams.get("subject"), "[Automatiza 7 Pasos] Solicitud de información");
  assert.match(uri.searchParams.get("body"), /Línea 1\r\nLínea 2\r\nLínea 3 & 😀/);
  assert.match(uri.searchParams.get("body"), /utm_source=web · utm_content=otro/);
});

test("Escape cierra el menú y devuelve el foco al botón", () => {
  const { attributes, callbacks, toggle } = landing();
  callbacks.click();
  assert.equal(attributes["aria-expanded"], "true");
  callbacks.keydown({ key: "Escape", preventDefault() {} });
  assert.equal(attributes["aria-expanded"], "false");
  assert.equal(attributes["aria-label"], "Abrir menú");
  assert.equal(toggle.focused, true);
});
