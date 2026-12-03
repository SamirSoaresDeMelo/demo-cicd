const http = require("node:http");

// Mude este texto na apresentação para mostrar o pipeline publicando.
const TITULO = "Nimbus Cloud Solutions - uma versao específica";

const VERSAO = process.env.APP_VERSION || "local";
const COMMIT = process.env.APP_COMMIT || "local";
let acessos = 0;

function pagina() {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITULO}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1519;color:#fff;font-family:system-ui,sans-serif;text-align:center}
h1{font-size:2.6rem;margin:0 16px 8px}p{color:#b8c7d1}code{background:#1f2f37;padding:2px 8px;border-radius:4px;color:#fff}</style></head>
<body><main><h1>${TITULO}</h1>
<p>Portal da instituição de ensino na nuvem</p>
<p>Versão <code>${VERSAO}</code> · commit <code>${COMMIT}</code></p></main></body></html>`;
}

function criarServidor() {
  return http.createServer((req, res) => {
    const enviar = (status, tipo, corpo) => {
      res.writeHead(status, { "Content-Type": `${tipo}; charset=utf-8` });
      res.end(corpo);
    };
    if (req.url !== "/health") {
      acessos++;
      console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    }
    if (req.url === "/") return enviar(200, "text/html", pagina());
    if (req.url === "/health") return enviar(200, "application/json", '{"status":"ok"}');
    if (req.url === "/version") return enviar(200, "application/json", JSON.stringify({ versao: VERSAO, commit: COMMIT }));
    if (req.url === "/metrics") return enviar(200, "text/plain", `# TYPE app_acessos_total counter\napp_acessos_total ${acessos}\n`);
    enviar(404, "text/plain", "não encontrado");
  });
}

if (require.main === module) {
  const servidor = criarServidor().listen(3000, () => console.log("Aplicação na porta 3000"));
  process.on("SIGTERM", () => servidor.close(() => process.exit(0)));
}

module.exports = { criarServidor };
