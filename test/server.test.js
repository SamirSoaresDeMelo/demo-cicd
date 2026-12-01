const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { criarServidor } = require("../app/server");

let servidor, base;
before(async () => {
  servidor = criarServidor();
  await new Promise((ok) => servidor.listen(0, ok));
  base = `http://127.0.0.1:${servidor.address().port}`;
});
after(() => servidor.close());

test("a página inicial abre", async () => {
  const r = await fetch(`${base}/`);
  assert.strictEqual(r.status, 200);
  assert.match(await r.text(), /<h1>.+<\/h1>/);
});

test("o /health responde ok", async () => {
  const r = await fetch(`${base}/health`);
  assert.deepStrictEqual(await r.json(), { status: "ok" });
});

test("o /version informa versão e commit", async () => {
  const corpo = await (await fetch(`${base}/version`)).json();
  assert.ok(corpo.versao && corpo.commit);
});

test("o /metrics conta os acessos", async () => {
  const texto = await (await fetch(`${base}/metrics`)).text();
  assert.match(texto, /app_acessos_total \d+/);
});

test("rota desconhecida devolve 404", async () => {
  assert.strictEqual((await fetch(`${base}/nada`)).status, 404);
});
