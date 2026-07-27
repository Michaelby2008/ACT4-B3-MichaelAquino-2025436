export class AppError extends Error {
  public readonly details: unknown;
  public readonly timestamp: string;

  constructor(message: string, name = 'AppError', details: unknown = null) {
    super(message);
    this.name = name;
    this.details = details;
    this.timestamp = new Date().toISOString();
  }
}