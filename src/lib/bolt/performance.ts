import { logger } from './logger';
import { BOLT_CONSTANTS } from './constants';

export class BoltPerformance {
  private static instance: BoltPerformance;
  private metrics: Map<string, number[]> = new Map();

  private constructor() {}

  static getInstance(): BoltPerformance {
    if (!BoltPerformance.instance) {
      BoltPerformance.instance = new BoltPerformance();
    }
    return BoltPerformance.instance;
  }

  startMeasure(name: string): void {
    performance.mark(`${name}-start`);
  }

  endMeasure(name: string): void {
    performance.mark(`${name}-end`);
    performance.measure(name, `${name}-start`, `${name}-end`);

    const measure = performance.getEntriesByName(name).pop();
    if (measure) {
      if (!this.metrics.has(name)) {
        this.metrics.set(name, []);
      }
      this.metrics.get(name)?.push(measure.duration);

      logger.debug(`Performance measure: ${name}`, {
        duration: measure.duration,
        average: this.getAverageMetric(name)
      });
    }
  }

  private getAverageMetric(name: string): number {
    const metrics = this.metrics.get(name);
    if (!metrics || metrics.length === 0) return 0;
    return metrics.reduce((a, b) => a + b, 0) / metrics.length;
  }

  clearMetrics(): void {
    this.metrics.clear();
    performance.clearMarks();
    performance.clearMeasures();
  }
}

export const boltPerformance = BoltPerformance.getInstance();