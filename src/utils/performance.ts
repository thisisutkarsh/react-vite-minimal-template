export function initializePerformanceObserver() {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return
    try {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                // Hook to log or send metrics elsewhere
                // console.debug('[perf]', entry.entryType, entry.name, Math.round(entry.duration))
            }
    })
      observer.observe({ entryTypes: ['measure', 'paint', 'navigation'] })
  } catch { }
}


