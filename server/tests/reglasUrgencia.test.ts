/**
 * PU-01: reglas que elevan la urgencia (prueba unitaria de caja blanca).
 */
import { aplicarReglasUrgencia } from '../utils/reglasUrgencia';
import type { DiagnosticoNormalizado } from '../services/ollama';

function diagnosticoIA(urgency_level: DiagnosticoNormalizado['urgency_level']): DiagnosticoNormalizado {
  return {
    urgency_level,
    urgency_label: 'Diagnóstico de prueba',
    razonamiento: 'Respuesta fija para la prueba.',
    causas: [
      { causa: 'Causa principal', probabilidad: 60 },
      { causa: 'Causa secundaria', probabilidad: 40 },
    ],
    especialidades_recomendadas: ['Mecanica general'],
  };
}

describe('PU-01 reglas que elevan la urgencia', () => {
  test('(a) frenos: una respuesta leve sube a crítica', () => {
    const base = diagnosticoIA('leve');
    const r = aplicarReglasUrgencia('el pedal del freno se va hasta el fondo', base);
    expect(r.urgency_level).toBe('critica');
    expect(r.regla_aplicada).toBe('frenos');
    expect(r.causas).toEqual(base.causas);
  });

  test('(b) humo del capó: una respuesta moderada sube a crítica', () => {
    const r = aplicarReglasUrgencia('sale humo del capó', diagnosticoIA('moderada'));
    expect(r.urgency_level).toBe('critica');
    expect(r.regla_aplicada).toBe('humo');
  });

  test('(c) sin palabras de riesgo la urgencia no cambia', () => {
    const r = aplicarReglasUrgencia('chillido en el aire acondicionado', diagnosticoIA('leve'));
    expect(r.urgency_level).toBe('leve');
    expect(r.regla_aplicada).toBeUndefined();
  });
});
