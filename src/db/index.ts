import { drizzle as drizzleProxy } from 'drizzle-orm/pg-proxy';
import { drizzle as drizzleNodePg } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';
import {
  NIEM_SCHEMA_DDL,
  cleanEnvValue,
  ensureHostzenSchema,
  hostzenProxyCallback,
  isHostzenConfigured,
} from './hostzen.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

export type DatabaseMode = 'database_url' | 'hostzen_http' | 'unconfigured';

export function isPostgresConnectionString(value: string | undefined): boolean {
  const cleaned = cleanEnvValue(value);
  return /^postgres(?:ql)?:\/\//i.test(cleaned);
}

export function getDatabaseMode(): DatabaseMode {
  if (isPostgresConnectionString(process.env.DATABASE_URL)) {
    return 'database_url';
  }
  if (isHostzenConfigured()) {
    return 'hostzen_http';
  }
  if (cleanEnvValue(process.env.SQL_HOST)) {
    return 'database_url';
  }
  return 'unconfigured';
}

function getOrCreatePostgresPool(): Pool {
  if (!global._postgresPool) {
    const connectionString = isPostgresConnectionString(process.env.DATABASE_URL)
      ? cleanEnvValue(process.env.DATABASE_URL)
      : undefined;
    const host = connectionString ? undefined : cleanEnvValue(process.env.SQL_HOST) || undefined;
    const isLocalOrSocket =
      (connectionString && /(?:localhost|127\.0\.0\.1)/i.test(connectionString)) ||
      (host && (/^(?:localhost|127\.0\.0\.1)$/i.test(host) || host.startsWith('/')));
    const hasExplicitSslDisable = Boolean(
      connectionString && /sslmode=disable/i.test(connectionString)
    );

    global._postgresPool = new Pool({
      connectionString,
      host,
      user: connectionString ? undefined : cleanEnvValue(process.env.SQL_USER) || undefined,
      password: connectionString ? undefined : cleanEnvValue(process.env.SQL_PASSWORD) || undefined,
      database: connectionString ? undefined : cleanEnvValue(process.env.SQL_DB_NAME) || undefined,
      ssl:
        !isLocalOrSocket && !hasExplicitSslDisable && (connectionString || host)
          ? { rejectUnauthorized: false }
          : undefined,
      max: 10,
      connectionTimeoutMillis: 15000,
    });

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }

  return global._postgresPool;
}

function createDatabase() {
  const mode = getDatabaseMode();
  if (mode === 'hostzen_http') {
    return drizzleProxy(hostzenProxyCallback, { schema });
  }
  return drizzleNodePg(getOrCreatePostgresPool(), { schema });
}

let directSchemaReady = false;
let directSchemaPromise: Promise<void> | null = null;

export async function ensureDatabaseSchema(): Promise<void> {
  const mode = getDatabaseMode();
  if (mode === 'hostzen_http') {
    await ensureHostzenSchema();
    return;
  }
  if (mode === 'unconfigured') {
    throw new Error(
      'Database is not configured. Set HOSTZEN_PROJECT_ID and HOSTZEN_API_KEY (or DATABASE_URL) in environment.'
    );
  }
  if (directSchemaReady) return;
  if (!directSchemaPromise) {
    directSchemaPromise = getOrCreatePostgresPool()
      .query(NIEM_SCHEMA_DDL)
      .then(() => {
        directSchemaReady = true;
      })
      .catch((err) => {
        directSchemaPromise = null;
        throw err;
      });
  }
  return directSchemaPromise;
}

export const db = createDatabase();
