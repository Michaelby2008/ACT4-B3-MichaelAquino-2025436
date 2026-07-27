import { CONFIG } from '../config/constants.js';
import { ApiUser, OutputPayload, ProcessedUser } from '../interfaces/user.interface.js';
import { fetchApiData } from '../services/apiService.js';
import { saveToJsonFile } from '../utils/fileManager.js';
import { Timer } from '../utils/timer.js';
import { AppError } from '../errors/CustomError.js';

function processUserData(rawData: ApiUser[]): ProcessedUser[] {
  return rawData.map((user) => ({
    id: user.id,
    nombreCompleto: user.name,
    usuario: user.username,
    correo: user.email,
    empresa: user.company?.name ?? 'No especificada',
    ciudad: user.address?.city ?? 'Desconocida'
  }));
}

export async function iniciar(): Promise<void> {
  const totalTimer = new Timer();
  console.log('==================================================');
  console.log(' INICIANDO CONSUMO DE API Y PERSISTENCIA JSON (TS)');
  console.log('==================================================');

  try {
    // 1. Obtener datos
    console.log('[1/3] Consumiendo API pública con Fetch API...');
    const { data: rawData, executionTime: fetchTime } = await fetchApiData(CONFIG.API_URL);
    console.log(`  Petición exitosa (${fetchTime} ms)\n`);

    // 2. Procesar datos
    console.log('[2/3] Procesando y estructurando la información...');
    const processTimer = new Timer();

    const cleanUsers = processUserData(rawData);
    const finalPayload: OutputPayload = {
      meta: {
        apiOrigen: CONFIG.API_URL,
        fechaConsulta: new Date().toISOString(),
        registrosObtenidos: cleanUsers.length
      },
      data: cleanUsers
    };

    const processTime = processTimer.getElapsedTime();
    console.log(`  Datos transformados correctamente (${processTime} ms)`);

    // 3. Persistir en JSON
    console.log('[3/3] Guardando información en disco...');
    const saveTime = await saveToJsonFile(CONFIG.OUTPUT_FILE, finalPayload);
    console.log(`  Archivo '${CONFIG.OUTPUT_FILE}' creado (${saveTime} ms)`);

    // Resumen de tiempos
    console.log(' RESUMEN DE TIEMPOS DE EJECUCIÓN');
    console.log(`  - Fetch API:       ${fetchTime} ms`);
    console.log(`  - Procesamiento:   ${processTime} ms`);
    console.log(`  - Escritura JSON:  ${saveTime} ms`);
    console.log(`  - Tiempo Total:    ${totalTimer.getElapsedTime()} ms`);

  } catch (error) {
    console.error(' ERROR DETECTADO DURANTE EL PROCESO:');
    if (error instanceof AppError) {
      console.error({
        tipo: error.name,
        mensaje: error.message,
        detalles: error.details,
        timestamp: error.timestamp
      });
    } else {
      console.error(error);
    }
  } finally {
    console.log('==================================================');
    console.log(' PROCESO FINALIZADO');
    console.log('==================================================');
  }
}