/**
 * jest.config.js - Pruebas del servidor de MotorSense con Jest y ts-jest.
 * Las pruebas se compilan como CommonJS; el resto de opciones sale de tsconfig.json.
 */
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: { module: 'commonjs', moduleResolution: 'node' } }],
  },
};
