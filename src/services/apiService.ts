import { AppError } from '../errors/CustomError.js';
import { ApiUser } from '../interfaces/user.interface.js';
import { Timer } from '../utils/timer.js';

interface FetchResult {
  data: ApiUser[];
  executionTime: string;
}

export async function fetchApiData(url: string): Promise<FetchResult> {
  const timer = new Timer();

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new AppError(
        `Error en la respuesta HTTP. Código: ${response.status} (${response.statusText})`,
        'HTTPError'
      );
    }

    const data = (await response.json()) as ApiUser[];
    return {
      data,
      executionTime: timer.getElapsedTime()
    };
  } catch (error) {
    if (error instanceof AppError) throw error;

    const message = error instanceof Error ? error.message : 'Error desconocido';
    throw new AppError(
      'No se pudo establecer conexión con la API pública.',
      'NetworkError',
      message
    );
  }
}