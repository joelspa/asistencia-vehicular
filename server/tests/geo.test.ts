/**
 * PU-02: cálculo y formato de la distancia a los talleres (prueba unitaria).
 */
import { calcularDistanciaKm, formatearDistancia } from '../utils/geo';

const A = { lat: -17.7834, lng: -63.1821 };
const B = { lat: -17.79, lng: -63.17 };
const C = { lat: -17.7861, lng: -63.181 };

describe('PU-02 distancia a los talleres', () => {
  test('A y B: 1,48 km y "1.5 km"', () => {
    const d = calcularDistanciaKm(A.lat, A.lng, B.lat, B.lng);
    expect(d).toBeCloseTo(1.48, 2);
    expect(formatearDistancia(d)).toBe('1.5 km');
  });

  test('A y C: 0,32 km y "322 m"', () => {
    const d = calcularDistanciaKm(A.lat, A.lng, C.lat, C.lng);
    expect(d).toBeCloseTo(0.32, 2);
    expect(formatearDistancia(d)).toBe('322 m');
  });
});
