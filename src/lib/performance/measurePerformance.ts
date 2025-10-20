type PerformanceMetric = {
  name: string;
  duration: number;
  timestamp: number;
};

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private marks: { [key: string]: number } = {};

  mark(name: string): void {
    this.marks[name] = performance.now();
  }

  measure(name: string, startMark: string, endMark: string): void {
    const start = this.marks[startMark];
    const end = this.marks[endMark];

    if (start && end) {
      this.metrics.push({
        name,
        duration: end - start,
        timestamp: Date.now(),
      });
    }
  }

  getMetrics(): PerformanceMetric[] {
    return this.metrics;
  }

  clearMetrics(): void {
    this.metrics = [];
    this.marks = {};
  }
}

export const performanceMonitor = new PerformanceMonitor();