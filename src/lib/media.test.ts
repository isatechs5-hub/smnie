import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPUS_LEARNING_GALLERY,
  INDIAN_CAMPUS_MEDIA,
  NIEM_INSTITUTIONAL_GALLERY,
  selectCampusGallery,
} from './media';

test('NIEM_INSTITUTIONAL_GALLERY contains zero IGNOU photos or references', () => {
  assert.equal(NIEM_INSTITUTIONAL_GALLERY.length, 4);
  for (const item of NIEM_INSTITUTIONAL_GALLERY) {
    const combined = `${item.src} ${item.title} ${item.caption} ${item.alt}`.toLowerCase();
    assert.equal(combined.includes('ignou'), false, `Unexpected IGNOU reference in ${item.title}`);
    assert.equal(
      combined.includes('indira gandhi national open university'),
      false,
      `Unexpected IGNOU full name in ${item.title}`
    );
    assert.ok(item.src.startsWith('/assets/campus/'), `Expected Indian campus asset, got ${item.src}`);
  }
});

test('all newly generated INDIAN_CAMPUS_MEDIA assets exist on disk', () => {
  const paths = Object.values(INDIAN_CAMPUS_MEDIA);
  assert.equal(paths.length, 6);
  for (const webPath of paths) {
    const absPath = path.resolve(process.cwd(), 'public', webPath.replace(/^\/+/, ''));
    assert.equal(fs.existsSync(absPath), true, `Missing Indian campus asset on disk: ${absPath}`);
  }
});

test('CAMPUS_LEARNING_GALLERY covers campus, classroom, studying-level, and training-level scenes', () => {
  const levels = new Set(CAMPUS_LEARNING_GALLERY.map((item) => item.levelLabel));
  assert.ok(levels.has('College Campus'));
  assert.ok(levels.has('Classroom Level'));
  assert.ok(levels.has('Studying Level'));
  assert.ok(levels.has('Training Level'));

  const subset = selectCampusGallery(['student-classroom', 'study-room', 'technical-training']);
  assert.equal(subset.length, 3);
  assert.deepEqual(
    subset.map((i) => i.id),
    ['student-classroom', 'study-room', 'technical-training']
  );
});
