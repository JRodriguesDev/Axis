#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/23551d86f7d1e01b651b1d0c8f21d8407887d70cd91201f980a0d3000a2c76b2/contract.js';
import endContract from '../../snapshots/23551d86f7d1e01b651b1d0c8f21d8407887d70cd91201f980a0d3000a2c76b2/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b94a0fcc4f60ecd43198e71f60be185d657b3a28847fdd468d0d429db325fb60/contract.js';
import startContract from '../../snapshots/b94a0fcc4f60ecd43198e71f60be185d657b3a28847fdd468d0d429db325fb60/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'transactions',
        columns: [
          col('InstallmentNumer', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('InstallmentTotal', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('amount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('installmentGroupId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('paymentMethod', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'transactions_paymentMethod_check_247c086a',
            sql`"paymentMethod" IN ('PIX', 'CASH', 'DEBIT_CARD', 'CREDIT_CARD', 'BANK_TRANSFER')`,
          ),
          checkExpression('transactions_type_check_5d925dfc', sql`"type" IN ('INCOME', 'EXPENSE')`),
        ],
      }),
      this.createIndex({
        schema: 'public',
        table: 'transactions',
        index: 'transactions_installmentGroupId_idx_19707209',
        columns: ['installmentGroupId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'transactions',
        index: 'transactions_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'transactions',
        foreignKey: {
          name: 'transactions_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
