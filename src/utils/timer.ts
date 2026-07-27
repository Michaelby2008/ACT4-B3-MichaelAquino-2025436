export class Timer {
  private startTime: number;

  constructor() {
    this.startTime = performance.now();
  }

  public getElapsedTime(): string {
    return (performance.now() - this.startTime).toFixed(2);
  }
}