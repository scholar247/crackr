import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { cbseHubSitemapPaths, cbseSubjectPath, isIndexableChapter, isReservedSegment } from './cbse-hubs';

describe('cbse hub paths', () => {
  it('drops the class suffix from the subject slug', () => {
    assert.equal(cbseSubjectPath('cbse-class-10-board', 'science-class-10'), '/exams/cbse-class-10-board/science');
    assert.equal(cbseSubjectPath('cbse-class-12-board', 'physics', 'optics'), '/exams/cbse-class-12-board/physics/optics');
  });
  it('reserves section names', () => {
    for (const s of ['syllabus', 'mind-maps', 'practice', 'sample-papers', 'paper-pattern']) assert.equal(isReservedSegment(s), true);
    assert.equal(isReservedSegment('science'), false);
  });
});

describe('isIndexableChapter', () => {
  const none = { hasMindMap: false, questionCount: 0, articleCount: 0, topicCount: 0 };
  it('indexes chapters with their own content', () => {
    assert.equal(isIndexableChapter({ ...none, hasMindMap: true }), true);
    assert.equal(isIndexableChapter({ ...none, questionCount: 5 }), true);
    assert.equal(isIndexableChapter({ ...none, articleCount: 1 }), true);
    assert.equal(isIndexableChapter({ ...none, topicCount: 3 }), true);
  });
  it('keeps thin chapters out', () => {
    assert.equal(isIndexableChapter(none), false);
    assert.equal(isIndexableChapter({ ...none, topicCount: 2 }), false);
  });
});

describe('cbseHubSitemapPaths', () => {
  const ch = (id: string, topics = 0) => ({ id, slug: id, nodeType: 'CHAPTER', children: Array.from({ length: topics }, () => ({})) });
  const syllabus = [
    { slug: 'science-class-10', children: [ch('life-processes'), ch('electricity', 4), ch('magnetism')] },
    { slug: 'english-class-10', children: [] },
    { slug: 'syllabus', children: [ch('x', 5)] }, // would collide with a section
  ];
  it('lists subjects with chapters and only indexable chapters', () => {
    const paths = cbseHubSitemapPaths('cbse-class-10-board', syllabus, {
      mindMapChapterIds: new Set(['life-processes']),
      questionCounts: new Map(),
      articleCounts: new Map(),
    }).map((p) => p.path);
    assert.deepEqual(paths, ['/exams/cbse-class-10-board/science', '/exams/cbse-class-10-board/science/life-processes', '/exams/cbse-class-10-board/science/electricity']);
  });
});
