import React, { createContext, useContext } from 'react';
import { useModoMoto } from '../hooks/useModoMoto';
import { EmergencyOverlay } from '../components/EmergencyOverlay';

type ModoMotoCtx = ReturnType<typeof useModoMoto>;

const ModoMotoContext = createContext<ModoMotoCtx | null>(null);

/**
 * Proveedor del contexto de Modo Moto que gestiona el estado y el overlay de emergencia.
 */
export function ModoMotoProvider({ children }: { children: React.ReactNode }) {
    const moto = useModoMoto();

    return (
        <ModoMotoContext.Provider value={moto}>
            {children}
            <EmergencyOverlay
                visible={moto.phase === 'alert'}
                countdown={moto.countdown}
                onCancel={moto.cancelAlert}
            />
        </ModoMotoContext.Provider>
    );
}

/**
 * Hook para acceder fácilmente al contexto del Modo Moto.
 */
export function useModoMotoContext(): ModoMotoCtx {
    const ctx = useContext(ModoMotoContext);
    if (!ctx) throw new Error('useModoMotoContext debe usarse dentro de ModoMotoProvider');
    return ctx;
}
