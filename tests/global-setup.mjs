import { execSync, spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarServidor(limiteMs = 30000) {
  const inicio = Date.now();
  while (Date.now() - inicio < limiteMs) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  throw new Error("Servidor não respondeu a tempo");
}

export default async function setup({ provide }) {
  // O "next start" não lê o .env.development, então carregamos aqui para o
  // servidor e os testes. Variáveis já definidas no ambiente têm prioridade.
  process.loadEnvFile(".env.development");

  execSync("npm run build", { stdio: "inherit" });

  // detached cria um grupo de processos, para encerrar o npm e o next juntos.
  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });

  try {
    await esperarServidor();
  } catch (erro) {
    process.kill(-servidor.pid, "SIGTERM");
    throw erro;
  }
  provide("urlBase", URL_BASE);

  return async function teardown() {
    const encerrou = new Promise((resolve) => servidor.once("exit", resolve));
    process.kill(-servidor.pid, "SIGTERM");
    await encerrou;
  };
}
