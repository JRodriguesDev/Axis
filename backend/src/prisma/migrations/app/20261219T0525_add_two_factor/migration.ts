#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/b00a6c26c06d34a2f9cdbec3e0d5cefafe1c26cfb3eed3b913f1ec1df6fa2722/contract.js';
import startContract from '../../snapshots/b00a6c26c06d34a2f9cdbec3e0d5cefafe1c26cfb3eed3b913f1ec1df6fa2722/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/b94a0fcc4f60ecd43198e71f60be185d657b3a28847fdd468d0d429db325fb60/contract.js';
import endContract from '../../snapshots/b94a0fcc4f60ecd43198e71f60be185d657b3a28847fdd468d0d429db325fb60/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'two-factors',
        columns: [
          col('backupCodes', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('failedVerificationCount', 'int4', {
            notNull: true,
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('lockedUntil', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('secret', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('verified', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'users',
        column: col('twoFactorEnabled', 'bool', { codecRef: { codecId: 'pg/bool@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'two-factors',
        constraint: 'two-factors_userId_key',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'two-factors',
        foreignKey: {
          name: 'two-factors_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
