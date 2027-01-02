import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../lib/prisma/prisma.service.js';
import { CreateTransactionDto } from './dto/create-transaction.dto.js';

type CreateTransactionRecord = Omit<CreateTransactionDto, 'installments'> & {
  userId: string;
  installmentGroupId: string | null;
  installmentNumber: number | null;
  installmentTotal: number | null;
};

@Injectable()
export class TransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createMany(data: CreateTransactionRecord[]): Promise<void> {
    await this.prisma.client.orm.public.Transaction.createAll(data);
  }
}
