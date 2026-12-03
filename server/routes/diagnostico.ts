/**
 * routes/diagnostico.ts - Ruta POST /diagnosticar.
 * Valida los síntomas, pide el diagnóstico a la IA y aplica las reglas de urgencia.
 */
import { Router, Request, Response } from 'express';
import { solicitarDiagnosticoOllama } from '../services/ollama';
import { aplicarReglasUrgencia } from '../utils/reglasUrgencia';

const MIN_CARACTERES = 3;
const MAX_CARACTERES = 1000;

export function diagnosticoRouter(activeModel: string): Router {
  const router = Router();

  router.post('/', async (req: Request, res: Response) => {
    const { sintomas, perfilVehiculo } = req.body ?? {};

    if (typeof sintomas !== 'string' || sintomas.trim().length === 0) {
      return res.status(400).json({ error: 'Debes proporcionar los síntomas.' });
    }

    const texto = sintomas.trim();
    if (texto.length < MIN_CARACTERES || texto.length > MAX_CARACTERES) {
      return res.status(400).json({
        error: `Los síntomas deben tener entre ${MIN_CARACTERES} y ${MAX_CARACTERES} caracteres.`,
      });
    }

    try {
      const perfil = typeof perfilVehiculo === 'string' ? perfilVehiculo : '';
      const resultado = await solicitarDiagnosticoOllama(texto, perfil, activeModel);
      const diagnostico = aplicarReglasUrgencia(texto, resultado);
      if (diagnostico.regla_aplicada) {
        console.log(`Regla de urgencia aplicada: ${diagnostico.regla_aplicada}`);
      }
      console.log('Diagnóstico generado:', JSON.stringify(diagnostico, null, 2));
      res.json(diagnostico);
    } catch (error) {
      console.error('Error con Ollama:', error);
      res.status(500).json({ error: 'Falló al procesar el diagnóstico con la IA local.' });
    }
  });

  return router;
}
