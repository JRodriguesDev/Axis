import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { CreateTransactionDto } from '../dto/create-transaction.dto.js';
import { TransactionRepository } from '../transaction.repository.js';

@Injectable()
export class TransactionService {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  private addMonths(dateIso: string, monthsToAdd: number): string {
    const [year, month, day] = dateIso.split('-').map(Number);
    const base = new Date(Date.UTC(year, month - 1 + monthsToAdd, 1));
    const lastDayOfTargetMonth = new Date(
      Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)
    ).getUTCDate();

    const safeDay = Math.min(day, lastDayOfTargetMonth);
    const y = base.getUTCFullYear();
    const m = String(base.getUTCMonth() + 1).padStart(2, '0');
    const d = String(safeDay).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private splitAmount(amountStr: string, parts: number): string[] {
    const totalCents = Math.round(Number(amountStr) * 100);
    const baseCents = Math.floor(totalCents / parts);
    const remainder = totalCents - baseCents * parts;
    return Array.from({ length: parts }, (_, index) => {
      const cents = index === 0 ? baseCents + remainder : baseCents;
      return (cents / 100).toFixed(2);
    });
  }

  async create(userId: string, dto: CreateTransactionDto) {
    const totalInstallments =
      dto.type === 'EXPENSE' &&
      dto.paymentMethod === 'CREDIT_CARD' &&
      dto.installments &&
      dto.installments >= 2
        ? dto.installments
        : 1;

    const isInstallment = totalInstallments > 1;
    const installmentGroupId = isInstallment ? randomUUID() : null;
    const amounts = isInstallment
      ? this.splitAmount(dto.amount, totalInstallments)
      : [Number(dto.amount).toFixed(2)];

    const rows = amounts.map((amount, index) => ({
      userId,
      title: dto.title,
      amount,
      type: dto.type,
      category: dto.category,
      paymentMethod: dto.paymentMethod,
      date: this.addMonths(dto.date, index),
      installmentGroupId,
      installmentNumber: isInstallment ? index + 1 : null,
      installmentTotal: isInstallment ? totalInstallments : null,
    }));

    await this.transactionRepository.createMany(rows);
  }
}
