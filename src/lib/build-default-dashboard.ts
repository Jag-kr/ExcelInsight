import type { ColumnMeta, ChartSuggestion } from '@/lib/data-analyzer';
import type { DashboardItem } from '@/components/DashboardGrid';
import { buildTemplate, templateIssue, templateRoles } from '@/lib/templates';
import { computeRepeatingColumns, computeNumericInsights, computeDataQuality, kpiCardId, kpiTitle, specTitle, type ChartSpec, type KpiSpec } from '@/lib/derive-dashboard-item';
import type { ChartType } from '@/lib/chart-themes';

/**
 * Seeds the dashboard the user lands on straight after an upload: the Sales
 * starter board when the columns fit it (else the first few suggested charts),
 * then stats / repeating-value / data-quality insight cards where the columns
 * support them.
 *
 * Lives here rather than in the page so the landing bundle doesn't have to
 * carry it — it pulls in data-analyzer's types and runs only post-upload.
 */
export function buildDefaultDashboard(
  newData: Record<string, any>[],
  cols: ColumnMeta[],
  charts: ChartSuggestion[],
  t: (key: any) => string
): { items: DashboardItem[] } {
  const items: DashboardItem[] = [];

  const numericCols = computeNumericInsights(cols);
  const { date, cats } = templateRoles(cols);

  if (templateIssue('sales', cols) === null && (date || cats.length)) {
    // The workspace banner above the board already names the file and counts its rows: no header card.
    items.push(...buildTemplate('sales', cols, newData, '', t).filter(i => i.displayAs !== 'text'));
  } else {
    /* Headline tiles lead the board. They are ordinary cards — the user can
       rename, resize, duplicate or delete any of them. */
    const kpiSpecs: KpiSpec[] = [
      { column: null, agg: 'count' },
      ...numericCols.slice(0, 3).map((c): KpiSpec => ({
        column: c.name,
        agg: c.stats!.isSummable ? 'sum' : 'average',
      })),
    ];
    kpiSpecs.forEach(spec => {
      items.push({
        id: kpiCardId(spec),
        title: kpiTitle(spec, t),
        type: 'bar', data: [], dataKeys: [], xKey: '',
        displayAs: 'kpi', kpiSpec: spec, size: 'xs',
      });
    });

    charts.slice(0, 6).forEach(c => {
      items.push({
        id: c.id,
        title: c.title,
        description: c.description,
        /* The suggestion's own type, not a rotation: data-analyzer already knows
           a distribution is bars and a breakdown is a donut, and rotating over
           that was drawing category counts as lines. */
        type: c.type,
        data: c.data,
        dataKeys: c.dataKeys,
        xKey: c.xKey,
        sourceKey: c.key,
        size: 'md',
      });
    });
  }

  if (numericCols.length > 0) {
    items.push({
      id: 'insight-stats-chart',
      title: t('columnStats'),
      description: '',
      type: 'bar', data: [], dataKeys: [], xKey: '',
      displayAs: 'insight', insightType: 'stats', insightContent: numericCols, size: 'lg',
    });
  }

  const repeating = computeRepeatingColumns(cols, newData);
  repeating.slice(0, 2).forEach(col => {
    items.push({
      id: `insight-repeat-chart-${col.name}`,
      title: `${col.name}${t('repeatingValuesSuffix')}`, description: '',
      type: 'bar', data: [], dataKeys: [], xKey: '',
      displayAs: 'insight', insightType: 'repeating', insightContent: col,
    });
  });

  const quality = computeDataQuality(cols);
  if (quality.length > 0) {
    items.push({
      id: 'insight-quality-chart', title: t('dataQuality'), description: '',
      type: 'bar', data: [], dataKeys: [], xKey: '',
      displayAs: 'insight', insightType: 'quality', insightContent: quality,
    });
  }

  return { items };
}

/** The board behind the HR template page's demo. Column names are those of public/sample-hr-data.csv. */
export function buildHrBoard(t: (key: any) => string): { items: DashboardItem[] } {
  const base = { data: [], dataKeys: [] };
  const headcount = { column: null, agg: 'count' } as const;
  const kpis: KpiSpec[] = [
    headcount,
    { column: 'salary', agg: 'average' },
    { column: 'tenure_years', agg: 'average' },
  ];
  const charts: [ChartType, Omit<ChartSpec, 'v' | 'measures'>, DashboardItem['size']?][] = [
    ['horizontalBar', { dimension: 'department', sort: 'value-desc' }],
    ['bar', { dimension: 'location', sort: 'value-desc' }],
    ['area', { dimension: 'hire_date', grain: 'quarter' }],
    ['bar', { dimension: 'exit_date', grain: 'quarter' }],
    ['bar', { dimension: 'department', series: 'status', stacked: true }],
    ['donut', { dimension: 'gender' }],
  ];
  return {
    items: [
      ...kpis.map((kpiSpec): DashboardItem => ({
        ...base, id: kpiCardId(kpiSpec), title: kpiTitle(kpiSpec, t), type: 'bar', xKey: '', displayAs: 'kpi', kpiSpec, size: 'sm',
      })),
      ...charts.map(([type, rest], n): DashboardItem => {
        const spec = { ...rest, measures: [headcount] };
        return { ...base, id: `hr:${n}`, title: specTitle(spec, t), type, spec: { v: 2, ...spec }, size: 'md' };
      }),
    ],
  };
}
