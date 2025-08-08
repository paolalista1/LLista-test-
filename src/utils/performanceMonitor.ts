interface PerformanceMetrics {
  memoryUsage?: number;
  imageCount: number;
  renderTime: number;
  timestamp: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics[] = [];
  private maxMetrics = 100; // Keep last 100 measurements

  logMetric(metric: Omit<PerformanceMetrics, 'timestamp'>) {
    const fullMetric: PerformanceMetrics = {
      ...metric,
      timestamp: Date.now()
    };

    this.metrics.push(fullMetric);
    
    // Keep only recent metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics = this.metrics.slice(-this.maxMetrics);
    }

    // Log warning if performance is degrading
    if (metric.renderTime > 100) {
      console.warn(`Slow render detected: ${metric.renderTime}ms with ${metric.imageCount} images`);
    }
  }

  getMemoryUsage(): number | null {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize / 1024 / 1024; // MB
    }
    return null;
  }

  logImageProcessing(imageCount: number, startTime: number) {
    const renderTime = performance.now() - startTime;
    const memoryUsage = this.getMemoryUsage();
    
    this.logMetric({
      imageCount,
      renderTime,
      memoryUsage: memoryUsage || undefined
    });
  }

  getAverageRenderTime(): number {
    if (this.metrics.length === 0) return 0;
    const sum = this.metrics.reduce((acc, metric) => acc + metric.renderTime, 0);
    return sum / this.metrics.length;
  }

  getMetricsSummary() {
    return {
      totalSamples: this.metrics.length,
      averageRenderTime: this.getAverageRenderTime(),
      currentMemory: this.getMemoryUsage(),
      recentMetrics: this.metrics.slice(-10)
    };
  }
}

export const performanceMonitor = new PerformanceMonitor();

// Utility function to measure component render performance
export const measureRenderPerformance = <T extends any[]>(
  fn: (...args: T) => any,
  imageCount: number = 0
) => {
  return (...args: T) => {
    const startTime = performance.now();
    const result = fn(...args);
    
    // Use setTimeout to log after render is complete
    setTimeout(() => {
      performanceMonitor.logImageProcessing(imageCount, startTime);
    }, 0);
    
    return result;
  };
};
