/**
 * reglasUrgencia.ts - Reglas de seguridad que suben la urgencia a "critica".
 * La IA puede subestimar una falla grave. Si los síntomas hablan de frenos,
 * dirección, humo del motor o combustible, el diagnóstico se marca como crítico.
 * Las reglas nunca bajan una urgencia: solo la suben.
 */
import type { DiagnosticoNormalizado } from '../services/ollama';

export interface DiagnosticoConRegla extends DiagnosticoNormalizado {
  regla_aplicada?: string;
}

interface Regla {
  nombre: string;
  patron: RegExp;
  excluir?: RegExp;
}

// Los patrones se comparan con el texto en minúsculas y sin tildes.
const REGLAS: Regla[] = [
  {
    nombre: 'frenos',
    patron: /no frena|sin frenos|perdi (los )?frenos|pedal (del freno )?se va|pedal .*fondo|frenos? (blandos?|esponjosos?|no responden?)/,
  },
  {
    nombre: 'direccion',
    patron: /perdi (la )?direccion|se fue la direccion|direccion (no responde|bloqueada|trabada)|volante (no responde|bloqueado|trabado)/,
  },
  {
    nombre: 'humo',
    patron: /\bhumo\b/,
    excluir: /escape/,
  },
  {
    nombre: 'combustible',
    patron: /fuga de (combustible|gasolina|nafta|diesel)|gotea (la )?(gasolina|nafta|combustible)|olor (fuerte )?a (gasolina|nafta|combustible)/,
  },
];

function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function aplicarReglasUrgencia(
  sintomas: string,
  diagnostico: DiagnosticoNormalizado
): DiagnosticoConRegla {
  if (diagnostico.urgency_level === 'critica') return diagnostico;

  const texto = normalizar(sintomas);
  const regla = REGLAS.find(r => r.patron.test(texto) && !(r.excluir && r.excluir.test(texto)));
  if (!regla) return diagnostico;

  return { ...diagnostico, urgency_level: 'critica', regla_aplicada: regla.nombre };
}
