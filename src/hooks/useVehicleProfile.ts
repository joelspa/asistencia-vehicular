/**
 * Hook para gestionar la lectura y escritura del perfil del vehículo del usuario.
 */

import { useEffect, useState, useCallback } from 'react';
import {
    obtenerPerfilVehiculo,
    guardarPerfilVehiculo,
    PerfilVehiculo,
    UNDEFINED_FIELD,
    UNDEFINED_VEHICLE_LABEL,
} from '../services/storage';

/**
 * Hook para gestionar el perfil del vehículo del usuario.
 */
export function useVehicleProfile() {
    const [perfil, setPerfil] = useState<PerfilVehiculo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Carga el perfil al montar
    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await obtenerPerfilVehiculo();
            setPerfil(data);
        } catch (err) {
            setError('Error cargando perfil del vehículo');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    const updateProfile = useCallback(async (nuevosPerfil: PerfilVehiculo) => {
        try {
            setError(null);
            await guardarPerfilVehiculo(nuevosPerfil);
            setPerfil(nuevosPerfil);
            return true;
        } catch (err) {
            setError('Error guardando perfil');
            console.error('Error:', err);
            return false;
        }
    }, []);

    /**
     * Retorna una representación en texto legible del perfil del vehículo.
     */
    const perfilLabel = useCallback((): string => {
        if (!perfil || perfil.marca === UNDEFINED_FIELD) {
            return UNDEFINED_VEHICLE_LABEL;
        }
        return `${perfil.marca} ${perfil.modelo} ${perfil.anio}`.trim();
    }, [perfil]);

    return {
        perfil,
        loading,
        error,
        updateProfile,
        perfilLabel,
        reload: loadProfile,
    };
}
