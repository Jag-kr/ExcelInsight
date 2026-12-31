import { readFileSync } from 'node:fs';
import * as XLSX from 'xlsx';
import { describe, expect, it } from 'vitest';
import { analyzeColumns, readFirstSheet } from './data-analyzer';
import { buildHrBoard } from './build-default-dashboard';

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
