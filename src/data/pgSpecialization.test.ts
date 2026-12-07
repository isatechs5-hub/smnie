import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BBA_AFTER_12TH_STREAMS,
  CAMPUS_TRAINING_FACILITIES,
  CPM_FLAGSHIP,
  PG_AND_MANAGEMENT_PATHWAYS,
  SALARY_BENCHMARKS,
  filterPgPathways,
} from './pgSpecialization';

test('BBA_AFTER_12TH_STREAMS includes all 10 undergraduate management specializations', () => {
  assert.equal(BBA_AFTER_12TH_STREAMS.length, 10);
  const titles = BBA_AFTER_12TH_STREAMS.map((s) => s.title);
  assert.ok(titles.includes('BBA Marketing'));
  assert.ok(titles.includes('BBA Human Resource Management'));
  assert.ok(titles.includes('BBA Banking and Finance'));
  assert.ok(titles.includes('BBA Corporate Law'));
  assert.ok(titles.includes('BBA International Business'));
});

test('CAMPUS_TRAINING_FACILITIES includes student classroom and training hall visuals', () => {
  assert.equal(CAMPUS_TRAINING_FACILITIES.length, 3);
  assert.ok(CAMPUS_TRAINING_FACILITIES.some((f) => f.id === 'student-classroom'));
  assert.ok(CAMPUS_TRAINING_FACILITIES.some((f) => f.id === 'training-hall'));
});

test('SALARY_BENCHMARKS maintain monotonically increasing Early < Mid < Senior figures', () => {
  assert.equal(SALARY_BENCHMARKS.length, 3);
  for (const bench of SALARY_BENCHMARKS) {
    assert.ok(bench.earlyNumeric < bench.midNumeric, `${bench.id} early < mid`);
    assert.ok(bench.midNumeric < bench.seniorNumeric, `${bench.id} mid < senior`);
  }
});

test('filterPgPathways filters cleanly by category and search query', () => {
  assert.equal(CPM_FLAGSHIP.duration.includes('2 Years'), true);

  const pgOnly = filterPgPathways(PG_AND_MANAGEMENT_PATHWAYS, { category: 'pg' });
  assert.ok(pgOnly.length >= 4);
  assert.ok(pgOnly.every((p) => p.category === 'pg'));

  const supplyChain = filterPgPathways(PG_AND_MANAGEMENT_PATHWAYS, { query: 'supply chain' });
  assert.equal(supplyChain.length, 1);
  assert.equal(supplyChain[0].id, 'mba-supply-chain');

  const dsaDst = filterPgPathways(PG_AND_MANAGEMENT_PATHWAYS, {
    category: 'career',
    query: 'DSA',
  });
  assert.equal(dsaDst.length, 1);
  assert.equal(dsaDst[0].id, 'relationship-manager');
});
