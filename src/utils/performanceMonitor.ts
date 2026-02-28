import { ProfilerOnRenderCallback } from 'react';

/**
 * Interface for tracking React component render metrics
 */
export interface RenderMetrics {
  componentId: string;
  phase: 'mount' | 'update' | 'nested-update';
  actualDuration: number;
  baseDuration: number;
  startTime: number;
  commitTime: number;
}

/**
 * Performance Monitor for tracking React component rendering performance
 */
class PerformanceMonitor {
  private metrics: RenderMetrics[] = [];
  private isProfilingEnabled: boolean = false;

  /**
   * Enable performance profiling
   */
  enableProfiling(): void {
    this.isProfilingEnabled = true;
    console.log('[Performance Monitor] Profiling enabled');
  }

  /**
   * Disable performance profiling
   */
  disableProfiling(): void {
    this.isProfilingEnabled = false;
    console.log('[Performance Monitor] Profiling disabled');
  }

  /**
   * Check if profiling is currently enabled
   */
  isEnabled(): boolean {
    return this.isProfilingEnabled;
  }

  /**
   * Callback function for React Profiler
   * Captures render metrics when profiling is enabled
   */
  onRenderCallback: ProfilerOnRenderCallback = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
  ) => {
    if (!this.isProfilingEnabled) {
      return;
    }

    const metric: RenderMetrics = {
      componentId: id,
      phase,
      actualDuration,
      baseDuration,
      startTime,
      commitTime,
    };

    // Store metrics in memory
    this.metrics.push(metric);

    // Log to console in development mode
    if (import.meta.env.DEV) {
      console.log(
        `[Performance Monitor] ${id} (${phase}):`,
        `${actualDuration.toFixed(2)}ms`
      );
    }
  };

  /**
   * Log all collected performance metrics to console
   */
  logPerformanceMetrics(): void {
    if (this.metrics.length === 0) {
      console.log('[Performance Monitor] No metrics collected');
      return;
    }

    console.group('[Performance Monitor] Collected Metrics');
    
    // Group metrics by component
    const metricsByComponent = this.metrics.reduce((acc, metric) => {
      if (!acc[metric.componentId]) {
        acc[metric.componentId] = [];
      }
      acc[metric.componentId].push(metric);
      return acc;
    }, {} as Record<string, RenderMetrics[]>);

    // Log summary for each component
    Object.entries(metricsByComponent).forEach(([componentId, componentMetrics]) => {
      const mountMetrics = componentMetrics.filter(m => m.phase === 'mount');
      const updateMetrics = componentMetrics.filter(m => m.phase === 'update');
      
      const avgActualDuration = componentMetrics.reduce((sum, m) => sum + m.actualDuration, 0) / componentMetrics.length;
      
      console.group(`Component: ${componentId}`);
      console.log(`Total renders: ${componentMetrics.length}`);
      console.log(`Mounts: ${mountMetrics.length}, Updates: ${updateMetrics.length}`);
      console.log(`Average render time: ${avgActualDuration.toFixed(2)}ms`);
      console.table(componentMetrics);
      console.groupEnd();
    });

    console.groupEnd();
  }

  /**
   * Get all collected metrics
   */
  getMetrics(): RenderMetrics[] {
    return [...this.metrics];
  }

  /**
   * Clear all collected metrics
   */
  clearMetrics(): void {
    this.metrics = [];
    console.log('[Performance Monitor] Metrics cleared');
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Enable profiling in development mode by default
if (import.meta.env.DEV) {
  performanceMonitor.enableProfiling();
}
