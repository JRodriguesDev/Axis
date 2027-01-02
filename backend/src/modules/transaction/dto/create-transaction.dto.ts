import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Min,
  Max,
  MaxLength,
  MinLength,
} from 'class-validator';

import {
  PAYMENT_METHODS,
  TRANSACTION_CATEGORIES,
  TRANSACTION_TYPES,
} from '../../../common/constants/finance.constants.js';
import type {
  PaymentMethod,
  TransactionCategory,
  TransactionType,
} from '../../../common/types/finance.types.js';

export class CreateTransactionDto {
  @IsIn(TRANSACTION_TYPES)
  type!: TransactionType;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  title!: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim().replace(',', '.') : value))
  @IsString()
  @MinLength(1)
  @Matches(/^(?!0+(?:\.0+)?$)\d+(?:\.\d{1,2})?$/)
  amount!: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date!: string;

  @IsIn(TRANSACTION_CATEGORIES)
  category!: TransactionCategory;

  @IsIn(PAYMENT_METHODS)
  paymentMethod!: PaymentMethod;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(64)
  installments?: number;
}
