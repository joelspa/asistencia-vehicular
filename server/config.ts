/**
 * config.ts - Configuración del servidor leída desde variables de entorno.
 * Los valores se cargan desde server/.env (ver .env.example). Si no existe,
 * se usan los valores por defecto para correr el servidor en la red local.
 */
import 'dotenv/config';

function numero(valor: string | undefined, porDefecto: number): number {
  const n = Number(valor);
  return Number.isFinite(n) && n > 0 ? n : porDefecto;
}

export const config = {
  port: numero(process.env.PORT, 3001),
  ollamaUrl: process.env.OLLAMA_URL || 'http://127.0.0.1:11434/api/chat',
  ollamaModel: process.env.OLLAMA_MODEL || 'llama3.1',
  ollamaTimeoutMs: numero(process.env.OLLAMA_TIMEOUT_MS, 80_000),
};
