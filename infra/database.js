import { Client } from "pg";

// A DATABASE_URL, quando existe, tem prioridade sobre as variáveis POSTGRES_*.
function configuracaoDeConexao() {
  if (process.env.DATABASE_URL) {
    // SSL com verificação do certificado. Um "sslmode" na própria URL tem
    // prioridade sobre este valor (ex.: "disable" para um banco sem SSL).
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a encerra, mesmo em caso de erro.
export async function query(sql, valores) {
  const cliente = new Client({
    ...configuracaoDeConexao(),
    connectionTimeoutMillis: 5000,
  });

  try {
    await cliente.connect();
    return await cliente.query(sql, valores);
  } finally {
    await cliente.end();
  }
}
