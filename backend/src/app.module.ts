import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import {PrismaModule} from './prisma/prisma.module.js'
import {ConfigModule} from '@nestjs/config'

@Module({
  imports: [HealthModule, ConfigModule.forRoot({isGlobal: true}), PrismaModule],
})
export class AppModule {}
