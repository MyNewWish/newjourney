import { describe, expect, it } from 'vitest';
import { checkReports, summarize, type Report } from './jobSearch';
import { reports as seed } from '../data/jobSearch';

const apps = (from: string, to: string, applied = 1, extra = {}) => ({
  channel: 'applications' as const, from, to, applied, hrScreens: 0, assessments: 0, devInterviews: 0, ctoInterviews: 0, offers: 0, rejections: 0, ...extra,
});

describe('checkReports', () => {
  it('accepts reports in date order with back-to-back periods', () => {
    const reports: Report[] = [
      { date: '2026-12-21', entries: [apps('2026-12-01', '2026-12-14')] },
      { date: '2026-12-28', entries: [apps('2026-12-15', '2026-12-28')] },
    ];
    expect(checkReports(reports)).toEqual([]);
  });

  it('rejects a report out of date order, an overlapping period, a period after the report and a bad count', () => {
    const reports: Report[] = [
      { date: '2026-12-21', entries: [apps('2026-12-01', '2026-12-14')] },
      { date: '2026-12-20', entries: [apps('2026-12-14', '2026-12-22', -1)] },
    ];
    const problems = checkReports(reports).join('\n');
    expect(problems).toContain('date order');
    expect(problems).toContain('overlaps');
    expect(problems).toContain('ends after the report date');
    expect(problems).toContain('applied must be a whole number');
  });

  it('rejects unknown fields, so a typo is not silently ignored', () => {
    expect(checkReports([{ date: '2026-12-21', entries: [apps('2026-12-01', '2026-12-14', 1, { offer: 1 })] }]).join()).toContain('unknown fields offer');
  });
});

describe('summarize', () => {
  it('adds up every report per channel', () => {
    const s = summarize([
      { date: '2026-12-21', entries: [apps('2026-12-01', '2026-12-07', 3, { rejections: 1, devInterviews: 1 }), { channel: 'inbound', from: '2026-12-01', to: '2026-12-21', messages: 2, hrScreens: 1, nextSteps: 0 }] },
      { date: '2026-12-28', entries: [apps('2026-12-08', '2026-12-28', 2, { ctoInterviews: 1 })] },
    ]);
    expect(s.applications.stages.map((x) => [x.label, x.count])).toEqual([['Applied', 5], ['HR screens', 0], ['Online assessments', 0], ['Interviews', 2], ['Offers', 0]]);
    expect([s.applications.rejections, s.applications.noRejection, s.interviews]).toEqual([1, 4, 2]);
    expect([s.applications.since, s.applications.until]).toEqual(['2026-12-01', '2026-12-28']);
    expect(s.inbound.stages.map((x) => x.count)).toEqual([2, 1, 0]);
  });
});

describe('seed log (regression)', () => {
  it('is valid and has the totals through Dec 21', () => {
    expect(checkReports(seed)).toEqual([]);
    const s = summarize(seed);
    expect(s.applications.stages.map((x) => x.count)).toEqual([43, 8, 1, 4, 0]);
    expect([s.applications.rejections, s.applications.noRejection]).toEqual([31, 12]);
    expect(s.inbound.stages.map((x) => x.count)).toEqual([5, 1, 0]);
  });
});
