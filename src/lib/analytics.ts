import { track as vercelTrack } from '@vercel/analytics';

type AnalyticsEvent =
  | { name: 'file_upload_rejected'; props: { fileExt: string } }
  | { name: 'file_parsed'; props: { fileExt: string; rowCount: number; colCount: number } }
  | { name: 'file_parse_failed'; props: { fileExt: string } }
  | { name: 'file_analysis_empty'; props: { fileExt: string; colCount: number } }
  | { name: 'sample_data_loaded'; props: { source: 'hero' | 'query' | 'hr' } }
  | { name: 'chart_added'; props: { source: 'suggestion' | 'manual' | 'insight' | 'table' | 'kpi' | 'field' | 'slicer' | 'text' | 'pivot' | 'template' } }
  | { name: 'export_pdf'; props: { status: 'success' | 'failed'; chartCount: number; tableCount: number; insightCount: number } }
  | { name: 'export_png'; props: { status: 'success' | 'failed'; chartType: string } };

export function trackEvent<N extends AnalyticsEvent['name']>(
  name: N,
  props: Extract<AnalyticsEvent, { name: N }>['props']
): void {
  vercelTrack(name, props);
  // GA4 treats a `source` param as the traffic source, so it is sent as `trigger`.
  const { source, ...params } = props as Record<string, unknown>;
  (window as { gtag?: (...args: unknown[]) => void }).gtag?.(
    'event',
    name,
    source === undefined ? params : { ...params, trigger: source }
  );
}

export function getFileExt(filename: string): string {
  if (!filename.includes('.')) {
    return '';
  }
  const ext = filename.split('.').pop()?.toLowerCase();
  return ext ? `.${ext}` : '';
}
