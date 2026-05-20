/**
 * Utilidades para el formateo de fechas.
 */

/**
 * Formatea una fecha en formato ISO a un texto legible con tiempo relativo o fecha completa.
 */
export function formatearFechaRelativa(fechaISO: string): string {
  const fecha = new Date(fechaISO);
  const hoy = new Date();
  
  // Diferencia en días
  const diff = Math.floor(
    (hoy.getTime() - fecha.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Formato de hora: 14:30
  const hora = fecha.toLocaleTimeString('es', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (diff === 0) return `Hoy, ${hora}`;
  if (diff === 1) return `Ayer, ${hora}`;
  if (diff < 7) return `Hace ${diff} días, ${hora}`;
  
  // Fecha completa para más de 7 días
  return `${fecha.toLocaleDateString('es')}, ${hora}`;
}

