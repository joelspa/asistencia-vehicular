/**
 * app.ts - Aplicación Express de MotorSense: middleware y rutas.
 * Está separada de index.ts para poder probarla con Supertest sin abrir un puerto.
 */
import express from 'express';
import cors from 'cors';
import { config } from './config';
import { diagnosticoRouter } from './routes/diagnostico';
import { talleresRouter } from './routes/talleres';

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/config', (_req, res) => {
  res.json({ model: config.ollamaModel });
});

app.use('/diagnosticar', diagnosticoRouter(config.ollamaModel));
app.use('/talleres', talleresRouter());
