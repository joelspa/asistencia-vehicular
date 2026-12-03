/**
 * server/index.ts - Arranque del servidor de MotorSense.
 * La aplicación (middleware y rutas) está en app.ts y la configuración en config.ts.
 */
import os from 'os';
import { app } from './app';
import { config } from './config';

function getLocalIps(): string[] {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((i): i is os.NetworkInterfaceInfo => !!i && i.family === 'IPv4' && !i.internal)
    .map(i => i.address);
}

app.listen(config.port, '0.0.0.0', () => {
  const ips = getLocalIps();
  console.log(`\n✅ Servidor corriendo en puerto ${config.port} (modelo ${config.ollamaModel})`);
  console.log(`   Accesible desde el telefono en:`);
  ips.forEach(ip => console.log(`   → http://${ip}:${config.port}`));
  console.log(`   Verificá desde el browser del telefono: http://<IP>:${config.port}/health\n`);
});
