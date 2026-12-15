import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../../prisma/generated/client';

const dataBaseUrl = process.env.DATABASE_URL ?? 
  'postgresql://placeholder:placeholder@localhost:5432/placeholder';

if (!dataBaseUrl) throw new Error('DATABASE_URL is not set');

const adapter = new PrismaPg({
  connectionString: dataBaseUrl,
});

export const prisma = new PrismaClient({ adapter });
