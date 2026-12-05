import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { askedInSentence, groupByChapter, pyqLabel, validPyqSource, yearCounts } from './pyq';

describe('pyqLabel', () => {
  it('names the exam, year and question number', () => {
    assert.equal(pyqLabel('GATE CSE', { year: 2025, questionNo: 34 }), 'GATE CSE 2025 · Q.34');
  });
  it('leaves out a missing question number', () => {
    assert.equal(pyqLabel('GATE CSE', { year: 2019 }), 'GATE CSE 2019');
  });
  it('names the paper only when asked to', () => {
    assert.equal(pyqLabel('GATE CSE', { year: 2025, questionNo: 12, paper: 'CS Set 2' }), 'GATE CSE 2025 · Q.12');
    assert.equal(pyqLabel('GATE CSE', { year: 2025, questionNo: 12, paper: 'CS Set 2' }, { namePaper: true }), 'GATE CSE 2025 (CS Set 2) · Q.12');
  });
});

describe('yearCounts', () => {
  it('counts per year, newest first', () => {
    assert.deepEqual(yearCounts([2021, 2025, 2023, 2025, 2021, 2025]), [
      { year: 2025, count: 3 },
      { year: 2023, count: 1 },
      { year: 2021, count: 2 },
    ]);
  });
  it('is empty for no questions', () => {
    assert.deepEqual(yearCounts([]), []);
  });
});

describe('askedInSentence', () => {
  const ys = (...years: number[]) => years.map((year) => ({ year, count: 1 }));
  it('handles one, several and many years', () => {
    assert.equal(askedInSentence([]), '');
    assert.equal(askedInSentence(ys(2025)), 'Asked in 2025');
    assert.equal(askedInSentence(ys(2025, 2023, 2021)), 'Asked in 2025, 2023 and 2021');
    assert.equal(askedInSentence(ys(2025, 2024, 2023, 2022, 2021, 2020)), 'Asked in 2025, 2024, 2023, 2022 and 2 more years');
    assert.equal(askedInSentence(ys(2025, 2024, 2023, 2022, 2021)), 'Asked in 2025, 2024, 2023, 2022 and 1 more year');
  });
});

describe('validPyqSource', () => {
  const now = new Date('2026-12-05');
  it('accepts real years and question numbers', () => {
    assert.equal(validPyqSource({ year: 2025, questionNo: 34 }, now), true);
    assert.equal(validPyqSource({ year: 1991 }, now), true);
    assert.equal(validPyqSource({ year: 2027 }, now), true);
  });
  it('rejects impossible ones', () => {
    assert.equal(validPyqSource({ year: 1979 }, now), false);
    assert.equal(validPyqSource({ year: 2028 }, now), false);
    assert.equal(validPyqSource({ year: 2025.5 }, now), false);
    assert.equal(validPyqSource({ year: 2025, questionNo: 0 }, now), false);
    assert.equal(validPyqSource({ year: 2025, questionNo: 501 }, now), false);
  });
});

describe('groupByChapter', () => {
  const chapters = [{ id: 'graphs' }, { id: 'sorting' }, { id: 'dp' }];
  it('groups in syllabus order with sorted question numbers', () => {
    const { groups, untagged } = groupByChapter(
      [
        { id: 1, questionNo: 30, nodeIds: ['algo', 'dp', 'dp-knapsack'] },
        { id: 2, questionNo: 12, nodeIds: ['algo', 'graphs'] },
        { id: 3, questionNo: 4, nodeIds: ['algo', 'dp'] },
        { id: 4, questionNo: null, nodeIds: ['graphs'] },
      ],
      chapters,
    );
    assert.deepEqual(
      groups.map((g) => [g.chapter.id, g.count, g.questionNos]),
      [
        ['graphs', 2, [12]],
        ['dp', 2, [4, 30]],
      ],
    );
    assert.equal(untagged, 0);
  });
  it('counts questions under no chapter', () => {
    const { groups, untagged } = groupByChapter(
      [
        { id: 1, questionNo: 1, nodeIds: [] },
        { id: 2, questionNo: 2, nodeIds: ['algo'] },
      ],
      chapters,
    );
    assert.equal(groups.length, 0);
    assert.equal(untagged, 2);
  });
  it('counts a question under two chapters in both', () => {
    const { groups } = groupByChapter([{ id: 1, questionNo: 9, nodeIds: ['graphs', 'dp'] }], chapters);
    assert.deepEqual(groups.map((g) => g.chapter.id), ['graphs', 'dp']);
  });
});
