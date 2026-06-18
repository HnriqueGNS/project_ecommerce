import dotenv from 'dotenv';

dotenv.config();

const dbUri = process.env.DB_URI;

if (!dbUri) {
  throw new Error('Erro de configuração em DB_URI');
}

const port = Number(process.env.PORT ?? 3333);
const host = process.env.HOST ?? '127.0.0.1';

export default {
  host,
  port: Number.isNaN(port) ? 3333 : port,
  dbUri
};
