/**
 * Servicio de comunicación con el servidor de diagnóstico.
 */

import { DiagnosticoResponse } from '../types/apiTypes';
import { getApiBaseUrl, API_ENDPOINTS } from '../constants/api';
import { fetchWithTimeout } from './http';
import { ERROR_MESSAGES } from '../utils/errorMessages';

/**
 * Envía los síntomas y perfil del vehículo al servidor para obtener el diagnóstico completo de la IA.
 */
export const solicitarDiagnostico = async (
  sintomas: string,
  perfilVehiculo: string
): Promise<DiagnosticoResponse> => {
  try {
    const url = `${getApiBaseUrl()}${API_ENDPOINTS.diagnosticar}`;

    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sintomas, perfilVehiculo }),
    });

    if (!response.ok) {
      throw new Error(`Servidor respondió con estado ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error de conexión:', error);
    throw new Error(ERROR_MESSAGES.SERVER_UNAVAILABLE);
  }
};
