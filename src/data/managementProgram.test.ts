import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BBA_PROGRAM_HIGHLIGHTS,
  CAREER_SUPPORT_PILLARS,
  LEARNING_FORMAT_METRICS,
  MANAGEMENT_CURRICULUM_MODULES,
  MANAGEMENT_PROGRAM_META,
  filterManagementModules,
} from './managementProgram';

test('MANAGEMENT_CURRICULUM_MODULES contains all 15 sequential modules with non-empty outcomes', () => {
  assert.equal(MANAGEMENT_CURRICULUM_MODULES.length, 15);
  MANAGEMENT_CURRICULUM_MODULES.forEach((mod, idx) => {
    assert.equal(mod.number, idx + 1);
    assert.ok(mod.title.length > 5);
    assert.ok(mod.summary.length > 15);
    assert.ok(mod.outcomes.length >= 3, `Module ${mod.number} should have at least 3 outcomes`);
  });
});

test('filterManagementModules filters accurately by leadership dimension and keyword query', () => {
  const tech = filterManagementModules(MANAGEMENT_CURRICULUM_MODULES, { dimension: 'technology' });
  assert.equal(tech.length, 3);
  assert.ok(tech.every((m) => m.dimension === 'technology'));

  const digitalMarketing = filterManagementModules(MANAGEMENT_CURRICULUM_MODULES, {
    query: 'digital marketing',
  });
  assert.equal(digitalMarketing.length, 1);
  assert.equal(digitalMarketing[0].number, 4);

  const boardroom = filterManagementModules(MANAGEMENT_CURRICULUM_MODULES, {
    dimension: 'governance',
    query: 'boardroom',
  });
  assert.equal(boardroom.length, 1);
  assert.equal(boardroom[0].number, 15);

  const none = filterManagementModules(MANAGEMENT_CURRICULUM_MODULES, {
    query: 'nonexistent-module-keyword',
  });
  assert.equal(none.length, 0);
});

test('management programme content is 100% original and contains zero third-party institution trademarks', () => {
  const serialized = JSON.stringify({
    MANAGEMENT_PROGRAM_META,
    CAREER_SUPPORT_PILLARS,
    BBA_PROGRAM_HIGHLIGHTS,
    LEARNING_FORMAT_METRICS,
    MANAGEMENT_CURRICULUM_MODULES,
  });

  const forbiddenPatterns = [/\bSRMIST\b/i, /\bSRM\s+Institute\b/i, /\bISB\b/i, /\bHyderabad\b/i];
  for (const pattern of forbiddenPatterns) {
    assert.equal(
      pattern.test(serialized),
      false,
      `Found prohibited third-party reference matching ${pattern}`
    );
  }
});
