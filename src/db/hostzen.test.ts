import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aliasTopLevelColumns,
  bindSqlParams,
  cleanEnvValue,
  escapePgLiteral,
  normalizeHostzenApiUrl,
  normalizeHostzenValue,
  resolveHostzenConfig,
} from './hostzen';

test('cleanEnvValue trims whitespace, strips wrapping quotes, and ignores placeholders', () => {
  assert.equal(cleanEnvValue('  "badb1265-b34a-4704-8d8e-bb9bb879338b"  '), 'badb1265-b34a-4704-8d8e-bb9bb879338b');
  assert.equal(cleanEnvValue("'https://hostzens.com/api'"), 'https://hostzens.com/api');
  assert.equal(cleanEnvValue('PASTE_YOUR_ACTIVE_HOSTZEN_CLI_API_KEY_HERE'), '');
  assert.equal(cleanEnvValue('YOUR_HOSTZEN_PROJECT_ID'), '');
  assert.equal(cleanEnvValue(undefined), '');
});

test('resolveHostzenConfig extracts UUID projectId from JWT and normalizes project subdomain URLs', () => {
  const payload = Buffer.from(
    JSON.stringify({ role: 'service_role', projectId: 'badb1265-b34a-4704-8d8e-bb9bb879338b' })
  ).toString('base64url');
  const fakeServiceJwt = `eyJhbGciOiJIUzI1NiJ9.${payload}.sig`;

  assert.equal(
    normalizeHostzenApiUrl('https://badb1265b34a47048d8e.hostzens.com'),
    'https://badb1265b34a47048d8e.hostzens.com/api'
  );
  assert.equal(normalizeHostzenApiUrl('https://hostzens.com/api/'), 'https://hostzens.com/api');

  const cfg = resolveHostzenConfig({
    HOSTZEN_API_URL: 'https://badb1265b34a47048d8e.hostzens.com',
    HOSTZEN_PROJECT_ID: 'https://badb1265b34a47048d8e.hostzens.com',
    HOSTZEN_API_KEY: fakeServiceJwt,
  });
  assert.equal(cfg.projectId, 'badb1265-b34a-4704-8d8e-bb9bb879338b');
  assert.equal(cfg.apiUrl, 'https://badb1265b34a47048d8e.hostzens.com/api');
  assert.equal(cfg.origin, 'https://badb1265b34a47048d8e.hostzens.com');
  assert.equal(cfg.serviceKey, fakeServiceJwt);
});

test('escapePgLiteral safely escapes strings, dates, booleans, nulls, and SQL injection payloads', () => {
  assert.equal(escapePgLiteral(null), 'NULL');
  assert.equal(escapePgLiteral(undefined), 'NULL');
  assert.equal(escapePgLiteral(true), 'TRUE');
  assert.equal(escapePgLiteral(false), 'FALSE');
  assert.equal(escapePgLiteral(42), '42');
  assert.equal(
    escapePgLiteral("O'Reilly'; DROP TABLE users; --"),
    "'O''Reilly''; DROP TABLE users; --'"
  );
  const dt = new Date('2026-11-19T05:30:00.000Z');
  assert.equal(escapePgLiteral(dt), "'2026-11-19T05:30:00.000Z'::timestamptz");
});

test('bindSqlParams binds $1..$10 outside string literals without corrupting quoted $1', () => {
  const sql = `select '$1', "col" from "users" where "email" = $1 and "id" = $10 and "flag" = $2`;
  const params = [
    "admin' OR '1'='1",
    true,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    99,
  ];
  const bound = bindSqlParams(sql, params);
  assert.equal(
    bound,
    `select '$1', "col" from "users" where "email" = 'admin'' OR ''1''=''1' and "id" = 99 and "flag" = TRUE`
  );
});

test('aliasTopLevelColumns eliminates duplicate column collisions across JOINs and RETURNING', () => {
  const joinSql =
    'select "courses"."id", "courses"."slug", "course_categories"."slug", "course_categories"."name" from "courses" inner join "course_categories" on "courses"."category_id" = "course_categories"."id"';
  const aliasedJoin = aliasTopLevelColumns(joinSql);
  assert.equal(aliasedJoin.colCount, 4);
  assert.ok(aliasedJoin.sql.includes('"courses"."slug" AS "__c1"'));
  assert.ok(aliasedJoin.sql.includes('"course_categories"."slug" AS "__c2"'));

  const returningSql =
    'insert into "users" ("email", "full_name") values (\'a@b.in\', \'A\') returning "id", "email"';
  const aliasedRet = aliasTopLevelColumns(returningSql);
  assert.equal(aliasedRet.colCount, 2);
  assert.ok(aliasedRet.sql.includes('returning "id" AS "__c0", "email" AS "__c1"'));
});

test('normalizeHostzenValue converts ISO-8601 Z timestamps to Drizzle-compatible PG wire timestamps', () => {
  assert.equal(
    normalizeHostzenValue('2026-11-19T05:32:14.123Z'),
    '2026-11-19 05:32:14.123'
  );
  assert.equal(normalizeHostzenValue('plain text'), 'plain text');
  assert.equal(normalizeHostzenValue(123), 123);
  assert.equal(normalizeHostzenValue(null), null);
});
