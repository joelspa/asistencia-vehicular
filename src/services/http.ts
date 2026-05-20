/**
 * Realiza una petición HTTP con un tiempo límite de espera (timeout) configurable.
 */
import { API_CONFIG } from '../constants/api';

export async function fetchWithTimeout(
    url: string,
    init?: RequestInit,
    ms: number = API_CONFIG.requestTimeout
): Promise<Response> {
    return Promise.race([
        fetch(url, init),
        new Promise<Response>((_, reject) =>
            setTimeout(() => reject(new Error('Request timeout')), ms)
        ),
    ]);
}
