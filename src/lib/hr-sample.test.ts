import { readFileSync } from 'node:fs';
import * as XLSX from 'xlsx';
import { describe, expect, it } from 'vitest';
import { analyzeColumns, readFirstSheet } from './data-analyzer';
import { buildHrBoard } from './build-default-dashboard';
import { seoPageMap } from '../content/seo-pages';

describe('HR sample demo', () => {
  it('parses with every column the HR board charts', () => {
    const { rows } = readFirstSheet(XLSX, new Uint8Array(readFileSync('public/sample-hr-data.csv')), true);
    const names = analyzeColumns(rows).map(c => c.name);
    const used = buildHrBoard(k => k).items.flatMap(i => {
      const spec = i.spec as { dimension?: string; series?: string } | undefined;
      return [spec?.dimension, spec?.series, i.kpiSpec?.column].filter(Boolean);
    });
    expect(names).toEqual(expect.arrayContaining(used));
    expect(rows).toHaveLength(180);
  });
});

// The landing pages quote these figures: fail if a sample file drifts from the copy.
describe('landing page worked examples', () => {
  const load = (f: string) => readFirstSheet(XLSX, new Uint8Array(readFileSync(f)), true).rows;

  it('matches the HR table', () => {
    const rows = load('public/sample-hr-data.csv');
    for (const [dept, people, left] of seoPageMap['hr-dashboard-template'].example!.table.rows) {
      const inDept = rows.filter(r => r.department === dept);
      expect([inDept.length, inDept.filter(r => r.status === 'Left').length]).toEqual([+people, +left]);
    }
  });

  it('matches the sales statistics', () => {
    const cols = analyzeColumns(load('public/sample-sales-data.csv'));
    for (const [name, , , mean, median, sd] of seoPageMap['free-excel-data-analysis-tool'].example!.table.rows) {
      const s = cols.find(c => c.name === name)!.stats!;
      const n = (v: string) => +v.replace(/,/g, '');
      expect(s.mean).toBeCloseTo(n(mean), 2);
      expect(s.median).toBeCloseTo(n(median), 2);
      expect(s.stdDev).toBeCloseTo(n(sd), 2);
    }
  });
});
