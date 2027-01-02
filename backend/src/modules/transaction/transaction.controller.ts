import { Controller, Post, Body } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto.js';
import { TransactionService } from './services/create-transaction.service.js';
import {CurrentUser} from '../../common/decorators/current-user.decorator.js'

@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post()
  async create(@CurrentUser() userId: string, @Body() dto: CreateTransactionDto): Promise<void> {
    await this.transactionService.create(userId, dto);
  }
}

// 2d6a3b4c-ea20-4aa0-a30d-29bf4c958974
