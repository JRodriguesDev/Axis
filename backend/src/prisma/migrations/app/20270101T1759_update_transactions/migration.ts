#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/23551d86f7d1e01b651b1d0c8f21d8407887d70cd91201f980a0d3000a2c76b2/contract';
import startContract from '../../snapshots/23551d86f7d1e01b651b1d0c8f21d8407887d70cd91201f980a0d3000a2c76b2/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d47f96fdb902fa6f00443106dc4dc181b787f1f508faaf10b0a2b908caf05af6/contract';
import endContract from '../../snapshots/d47f96fdb902fa6f00443106dc4dc181b787f1f508faaf10b0a2b908caf05af6/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'transactions', column: 'InstallmentNumer' }),
      this.dropColumn({ schema: 'public', table: 'transactions', column: 'InstallmentTotal' }),
      this.addColumn({
        schema: 'public',
        table: 'transactions',
        column: col('installmentNumber', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'transactions',
        column: col('installmentTotal', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'transactions',
        column: 'category',
        type: 'text',
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'transactions',
        constraint: 'transactions_category_check_92989178',
        expression: sql`"category" IN ('INCOME', 'FOOD', 'BILLS', 'TRANSPORT', 'LEISURE', 'OTHER')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
