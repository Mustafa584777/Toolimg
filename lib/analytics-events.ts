declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (command: string, ...args: unknown[]) => void;
  }
}

export type ToolAnalyticsParams = Record<string, string | number | boolean>;

export function trackToolEvent(
  eventName: string,
  params?: ToolAnalyticsParams
): void {
  if (typeof window === 'undefined') return;

  const cleanParams: ToolAnalyticsParams = params ? { ...params } : {};

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, cleanParams);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(['event', eventName, cleanParams]);
    }
  } catch {
    // Ignore analytics errors so user workflows are never interrupted
  }

  try {
    if (typeof window.clarity === 'function') {
      window.clarity('event', eventName);
      if (typeof cleanParams.tool === 'string') {
        window.clarity('set', 'tool_mode', cleanParams.tool);
      }
    }
  } catch {
    // Ignore Clarity tracking errors
  }
}
