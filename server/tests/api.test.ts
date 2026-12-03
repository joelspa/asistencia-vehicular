/**
 * Pruebas sobre la API con Supertest. El servicio de IA se simula porque la
 * respuesta de llama3.1 puede variar ante la misma entrada.
 *   PI-01: ruta /health y validación de coordenadas en /talleres.
 *   PI-02: diagnóstico con reglas integradas en /diagnosticar.
 *   PS-02: validación de entradas con valores límite.
 */
import request from 'supertest';
import { app } from '../app';
import { solicitarDiagnosticoOllama } from '../services/ollama';

jest.mock('../services/ollama', () => ({ solicitarDiagnosticoOllama: jest.fn() }));

const iaSimulada = solicitarDiagnosticoOllama as jest.MockedFunction<typeof solicitarDiagnosticoOllama>;

const respuestaLeve = {
  urgency_level: 'leve' as const,
  urgency_label: 'Desgaste de pastillas',
  razonamiento: 'Respuesta simulada de la IA.',
  causas: [
    { causa: 'Pastillas gastadas', probabilidad: 60 },
    { causa: 'Fuga de líquido de frenos', probabilidad: 40 },
  ],
  especialidades_recomendadas: ['Mecanica general'],
};

beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => undefined);
});

beforeEach(() => {
  iaSimulada.mockReset();
  iaSimulada.mockResolvedValue(respuestaLeve);
});

describe('PI-01 ruta /health y validación de coordenadas', () => {
  test('(a) GET /health responde 200 y {"status":"ok"}', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('(b) GET /talleres sin parámetros responde 400', async () => {
    const res = await request(app).get('/talleres');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Faltan las coordenadas GPS (lat y lng).');
  });

  test('(c) GET /talleres con lat no numérica responde 400', async () => {
    const res = await request(app).get('/talleres?lat=abc&lng=-63.18');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Las coordenadas deben ser números válidos.');
  });
});

describe('PI-02 diagnóstico con reglas integradas', () => {
  test('la respuesta leve de la IA se devuelve como crítica por la regla de frenos', async () => {
    const res = await request(app)
      .post('/diagnosticar')
      .send({ sintomas: 'el pedal del freno se va hasta el fondo', perfilVehiculo: 'Toyota Corolla 2015, Gasolina' });
    expect(res.status).toBe(200);
    expect(res.body.urgency_level).toBe('critica');
    expect(res.body.regla_aplicada).toBe('frenos');
    expect(res.body.causas).toEqual(respuestaLeve.causas);
    expect(iaSimulada).toHaveBeenCalledTimes(1);
    expect(iaSimulada).toHaveBeenCalledWith(
      'el pedal del freno se va hasta el fondo',
      'Toyota Corolla 2015, Gasolina',
      expect.any(String)
    );
  });
});

describe('PS-02 validación de entradas con valores límite', () => {
  test('(a) sin el campo sintomas responde 400 sin llamar a la IA', async () => {
    const res = await request(app).post('/diagnosticar').send({});
    expect(res.status).toBe(400);
    expect(iaSimulada).not.toHaveBeenCalled();
  });

  test('(b) 2 caracteres responde 400 sin llamar a la IA', async () => {
    const res = await request(app).post('/diagnosticar').send({ sintomas: 'ab' });
    expect(res.status).toBe(400);
    expect(iaSimulada).not.toHaveBeenCalled();
  });

  test('(c) 3 caracteres ("ABS") responde 200', async () => {
    const res = await request(app).post('/diagnosticar').send({ sintomas: 'ABS' });
    expect(res.status).toBe(200);
    expect(iaSimulada).toHaveBeenCalledTimes(1);
  });

  test('(d) 1.001 caracteres responde 400 sin llamar a la IA', async () => {
    const res = await request(app).post('/diagnosticar').send({ sintomas: 'a'.repeat(1001) });
    expect(res.status).toBe(400);
    expect(iaSimulada).not.toHaveBeenCalled();
  });
});
