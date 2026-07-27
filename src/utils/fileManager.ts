import fs from 'node:fs/promises';
import { AppError } from '../errors/CustomError.js';
import { Timer } from './timer.js';

export async function saveToJsonFile(filePath: string, data: unknown): Promise<string> {
  const timer = new Timer();

  try {
    const formattedJson = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, formattedJson, 'utf-8');

    return timer.getElapsedTime();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error al guardar';
    throw new AppError(
      `Error al escribir en el archivo '${filePath}'.`,
      'FileStorageError',
      message
    );
  }
}