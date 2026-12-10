import { Client } from "pg";
import { afterAll, beforeAll, describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

function criarCliente() {
  // As variáveis de ambiente são carregadas em tests/global-setup.mjs.
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

async function buscarStatus() {
  const resposta = await fetch(`${urlBase}/api/v1/status`);
  expect(resposta.status).toBe(200);
  return resposta.json();
}

describe("GET /api/v1/status", () => {
  const banco = criarCliente();

  beforeAll(() => banco.connect());
  afterAll(() => banco.end());

  test("retorna a data e hora atual", async () => {
    const antes = Date.now();
    const { updated_at } = await buscarStatus();
    const depois = Date.now();

    expect(updated_at).toBe(new Date(updated_at).toISOString());
    expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(antes);
    expect(Date.parse(updated_at)).toBeLessThanOrEqual(depois);
  });

  test("retorna a versão e o máximo de conexões do banco", async () => {
    const { rows } = await banco.query("SHOW max_connections");
    const { dependencies } = await buscarStatus();

    expect(dependencies.database.version).toBe("19.0");
    expect(dependencies.database.max_connections).toBe(
      Number(rows[0].max_connections),
    );
  });

  test("conta as conexões abertas, sem deixar as próprias abertas", async () => {
    const buscarConexoes = async () =>
      (await buscarStatus()).dependencies.database.opened_connections;

    // A conexão deste teste + a usada pela própria rota.
    // O poll existe porque o Postgres leva um instante para encerrar conexões.
    await expect.poll(buscarConexoes).toBe(2);

    const extra = criarCliente();
    await extra.connect();
    try {
      await expect.poll(buscarConexoes).toBe(3);
    } finally {
      await extra.end();
    }

    await expect.poll(buscarConexoes).toBe(2);
  });

  test("responde à requisição", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
